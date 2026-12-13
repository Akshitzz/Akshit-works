export const databases = [
  {
    heading: "One payment, two deadlines",
    paragraphs: [
      "Imagine a student who has paid a course fee but still sees a Pay button. She refreshes the page. In another tab, a finance team is working out which campuses took the most money in March. Both screens are waiting on the same fact. One of them needs to find a particular payment. The other could read a hundred million payments and return twenty numbers.",
      "This is where the storage chapter of Martin Kleppmann’s Designing Data-Intensive Applications clicked for me. I used to put a database in a box on a diagram and write “add an index” beside the busiest arrow. I now try to draw the bytes that each question would force the machine to visit. Sometimes it makes sense to keep the same fact in two places, arranged in almost opposite ways.",
      "I’ll use a fictional admissions system and round numbers throughout. The numbers are there to make the arithmetic easy to check. They say nothing about the traffic or data of a particular university.",
    ],
    source: { label: "Designing Data-Intensive Applications, first edition, chapter 3", href: "https://dataintensive.net/" },
  },
  {
    heading: "What exactly are we counting?",
    paragraphs: [
      "Before we choose a storage engine, we need to agree about the word “took.” Suppose a student pays ₹5,000 on March 31 and gets ₹1,000 back on April 2. If the question is about cash movements, March gets ₹5,000 and April gets a negative ₹1,000. If the question is how much of the March cohort’s fees we ultimately retained, March might eventually show ₹4,000. A nightly rebuild won’t reconcile those answers. They measure different things.",
      "For this example, one row records one settled movement. Store the amount as a signed integer in paise, keep all payments in INR, and give every movement its own immutable ID. A refund is a new negative movement tied to the original payment. Keep the campus at settlement on the row as well. A transfer next term should have no effect on where the cash was collected last month.",
      "Here’s the report I want to run. The example uses UTC calendar boundaries and a half-open interval. The instant at the start of April belongs to exactly one month. For a campus closing its books on Indian local time I’d translate those local midnights to instants first and use those as the boundaries.",
    ],
    code: `SELECT campus_id, SUM(amount_paise) AS net_paise
FROM movements
WHERE settled_at >= TIMESTAMPTZ '2026-03-01 00:00:00+00'
  AND settled_at <  TIMESTAMPTZ '2026-04-01 00:00:00+00'
GROUP BY campus_id;`,
  },
  {
    heading: "The transaction path",
    paragraphs: [
      "Online transaction processing, or OLTP, handles small operations that have to agree even when they overlap. A payment provider can retry a callback after our database commits but before it receives the acknowledgement. Two application workers can receive the same event. An application-level check followed by a separate insert leaves a gap in which both workers can decide the event is new.",
      "I’d put a unique constraint on the provider and its movement ID, require both values, and insert the movement in the same transaction as any change to the invoice balance. Only a successful new insert gets to change the balance. A retry with a conflicting amount deserves investigation. Locking or a conditional update on the invoice also matters when two genuinely different movements hit it at once.",
      "The student’s refresh should read the committed invoice state from a source that can see the write. A replica that’s half a second behind can return an old balance very quickly. On this path I care about correctness, the slowest few requests in a busy minute, and how much time those requests spend waiting on the same invoice.",
      "A row store fits the read nicely. Once we locate the invoice, its balance, currency, due date and status tend to live close together. The database can fetch a useful screenful of information from a small number of pages.",
    ],
  },
  {
    heading: "Buying a faster lookup",
    paragraphs: [
      "Take a different screen, the last twenty movements for one student. Without a useful access path we might read a big fraction of the table to find a handful of rows, then sort them. A B-tree index can keep entries for a student together and in the order in which the screen wants them. A movement ID breaks ties when timestamps match.",
      "The tree stores separators in its upper levels. A lookup follows those separators down to a leaf and then walks neighbouring entries until it has enough visible results. Keeping the upper levels hot makes the path short in practice. A lookup still has to pay for cold leaf pages, and fetching the rest of each row can mean scattered reads of the main table.",
      "In PostgreSQL we could include the amount in the index. The query below then has all the values it needs in the index itself. PostgreSQL still needs to establish whether each row is visible to this transaction. If the heap page is marked all-visible, the visibility map can save a trip. Recently updated pages are exactly where I’d check the actual heap fetch count before claiming a win.",
    ],
    code: `CREATE INDEX movements_by_student
ON movements (student_id, settled_at DESC, id DESC)
INCLUDE (amount_paise);

SELECT id, settled_at, amount_paise
FROM movements
WHERE student_id = 42
ORDER BY settled_at DESC, id DESC
LIMIT 20;`,
    source: { label: "PostgreSQL on index-only scans and visibility", href: "https://www.postgresql.org/docs/current/indexes-index-only-scans.html" },
  },
  {
    heading: "Who pays for the extra copy?",
    paragraphs: [
      "The amount alone is eight bytes. At 100 million entries that’s 800 MB of values, before counting the keys, row references, page headers, alignment or free space. That’s a payload estimate in decimal units. To price the real index I’d measure its size after realistic inserts and churn. Every additional index also competes with the working set for cache space.",
      "The more interesting bill arrives over time. Inserts change extra pages and generate log traffic. Page splits can make individual writes expensive. A backup gets bigger. A replica has more work to replay. An index built for a report that runs every Friday can collect that toll on every payment all week.",
      "Chapter 3 also gives a useful comparison with log-structured merge trees. An LSM engine can buffer changes in memory and flush sorted runs to disk. A read may have to consult several runs. Bloom filters help rule out runs for absent keys, and compaction merges and rewrites data in the background. While old and new files coexist that merge needs spare disk space.",
      "So even within a single workload there are three separate quantities to track. How many bytes did one logical write cause us to write? How much data did a lookup examine? How much disk did we need at the peak of maintenance? A choice that improves the first number can make the other two awkward at precisely the time a burst of payments arrives.",
    ],
  },
  {
    heading: "Why the monthly total is different",
    paragraphs: [
      "Online analytical processing, or OLAP, asks a question across many records. Consider a table containing a year of payments. Suppose March accounts for 8 million of the 100 million rows. A time index can find the start of March cheaply. If we then follow millions of pointers to rows spread across most of the pages in the table, we might end up reading nearly every page anyway, in an inconvenient order.",
      "That explains a query plan that once looked absurd to me. The database has an index on the filter column and chooses a sequential scan. The fraction of qualifying rows matters, as does the correlation between the indexed order and the physical order. A table loaded roughly by settlement time is a much nicer case for a range scan. Backfills and late adjustments can weaken that correlation.",
      "A covering index ordered by settlement time with campus and amount included is a legitimate middle option. It’s a narrower copy of just the data the report needs. I’d try it before operating a separate warehouse for a single query. It gets less appealing as people ask to group the same facts by course, payment method, scholarship and ten more dimensions.",
    ],
  },
  {
    heading: "Twenty-four gigabytes on paper",
    paragraphs: [
      "Suppose the average logical row is 240 bytes wide. A full pass over 100 million such rows represents 24 GB of row payload. Our report touches an eight-byte timestamp, a four-byte campus ID and an eight-byte amount. That’s 20 bytes per row, or 2 GB across the same population. Put those fields in separate contiguous columns and a reader can skip the receipt text, references and every other unused field.",
      "Now arrange the data by settlement time in groups. If the minimum and maximum timestamps of a group fall entirely outside March, a reader with those statistics can skip it. In the ideal case, reading only the three columns for 8 million March rows brings us to 160 MB. Boundary groups, null markers, file metadata and the details of the encoding will change the physical number.",
      "At an assumed 1 GB per second, the payloads alone correspond to 24 seconds, 2 seconds and 0.16 seconds of transfer. This is a way to check the scale of an idea. It leaves out caching, decompression, parallelism, network latency and the CPU time to aggregate the results. I’d be very suspicious of a claim that the query itself became 150 times faster based on that division.",
      "Parquet gives these ideas a concrete shape. A file contains row groups. Within a group each column has a chunk, subdivided into pages. A reader can use metadata to decide which chunks to request. Sorting by time helps our monthly query. Sorting by campus might help an entirely different query while leaving every group with dates spanning the whole year.",
    ],
    source: { label: "The Apache Parquet file layout", href: "https://parquet.apache.org/docs/file-format/" },
  },
  {
    heading: "Spending CPU to save time",
    paragraphs: [
      "Imagine the campus column has only twenty distinct values. A dictionary can represent them with small codes. A run of five thousand identical codes could be described by the code and its run length. If the incoming data alternates campuses on every row, those runs evaporate. A compression ratio measured on a neatly sorted sample can be wildly optimistic.",
      "Compression spends CPU cycles to save space, and the smaller representation can also save time. More values fit in the processor’s cache. Many analytical engines work in batches, applying a comparison to a vector of timestamps, collecting the qualifying positions and summing the corresponding amounts. Some operations can work directly with dictionary codes. Reading a page of long strings for every payment would give the processor a lot more work.",
      "There’s a limit. If the needed columns already fit in memory and a core spends most of its time decoding values, a lighter encoding can win even though its files are larger. I’d look at bytes read and CPU time side by side. A graph of file sizes can’t answer that question on its own.",
    ],
  },
  {
    heading: "The cheapest scan might be yesterday’s",
    paragraphs: [
      "For a dashboard that shows the same totals all day, store one row per campus per business day. With twenty campuses, a 31-day month needs at most 620 such rows. Monthly net revenue is a sum of daily sums. The catch becomes visible when somebody asks for unique paying students. A student who paid on Monday and Tuesday contributes once to each daily distinct count. Adding those counts would count her twice.",
      "A materialized view can make the first version easy to operate. You need to decide when to refresh it and how much work a refresh will repeat. Once you move to incremental updates, give the derived table a clear recovery procedure. If a late payment for Tuesday arrives on Friday, rebuild the affected Tuesday total from authoritative rows or apply a deduplicated delta. Replaying a batch twice should give the same answer.",
      "I’d show finance the time through which the source has been processed and document how late settlements are handled. A job that finished at noon might have consumed a feed that stopped at nine. Showing the completion time alone would give the dashboard an impressive and misleading air of freshness.",
    ],
    source: { label: "PostgreSQL on materialized views and refreshes", href: "https://www.postgresql.org/docs/current/rules-materializedviews.html" },
  },
  {
    heading: "The experiment I’d run first",
    paragraphs: [
      "I’d replay a representative checkout workload on a test copy, including a busy campus, retries and a batch of old corrections. First capture the 99th percentile of payment latency without the report. Then run the report concurrently and repeat with the candidate index. Compare plans, actual rows, buffer hits and reads, CPU, log volume and index size. Run a cold pass and a warm pass and label them separately.",
      "If the report meets its deadline but checkout suffers under contention, a read replica might buy enough isolation. It will still inherit the same physical layout and can lag behind writes. If analysts need unpredictable slices across years of history, a columnar copy starts to earn its maintenance cost. I’d validate it by reconciling totals per campus and day against the source, including the March payment and its April refund.",
      "The question I come back to is who can afford to wait. A student at checkout needs an authoritative answer now. Finance may be happy to wait for a scheduled refresh if the cutoff is visible and the numbers reconcile. Once those deadlines are explicit, it gets much easier to say which extra bytes are worth keeping, how often to update them, and which copy to throw away when it stops helping.",
    ],
  },
];
