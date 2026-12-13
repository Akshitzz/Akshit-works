export const nextjs = [
  {
    heading: "Open the page twice",
    paragraphs: [
      "There are two ways I expect someone to arrive at this article. They might follow a link I sent them on a phone, or they might click through from the list of posts on my site. The second trip can feel instant while the first one is still showing a blank rectangle where the illustration ought to be.",
      "The difference is useful. On a direct visit the browser has to discover the document, styles, fonts and any important images. A visit from inside a Next.js app can reuse a layout, JavaScript and data that a link prefetched while the reader was deciding what to open. If I only test by clicking around after a few minutes of development, I’m giving myself a very generous head start.",
      "For a performance pass I pick a route and write down the first thing a person came to do. On this page it’s reading the opening paragraph. On a project page it might be following the live link. Those are different finish lines. I want to see the words become readable and the link respond, even if the rest of the page is still getting ready.",
    ],
  },
  {
    heading: "Read the trace from right to left",
    paragraphs: [
      "I use a production build, open a fresh browser context and record a load in the Performance panel. Then I find the frame where the important content appeared and work backwards. Did the document take a long time to arrive? Was the image URL only discovered after a script ran? Did the resource finish early and sit around waiting for the main thread?",
      "Take an illustrative trace where the first byte arrives at 300 ms, a hero request starts at 1,200 ms, the image finishes at 1,500 ms and the browser paints it at 1,900 ms. There’s a 900 ms gap before the request even starts. Cutting the download time in half saves at most 150 ms on that part of the path. I’d start by finding out who knew the image URL and when.",
      "I’d also click a control during that recording. An article can paint quickly and still have a frustrating first interaction. Look at the gap before the event handler starts, the time spent in the handler and the work needed to present the next frame. Moving a costly calculation out of the handler might do very little if the click was queued behind an unrelated script for most of the wait.",
      "For a repeatable comparison I keep the viewport, device settings, network profile and cache state fixed. I save several runs and keep the middle result alongside the slow ones. A local trace is good at explaining a mechanism. To find out how many people experience it, I need measurements from actual visits.",
    ],
  },
  {
    heading: "What crosses the client boundary?",
    paragraphs: [
      "The text of this post has no reason to run in a browser as a JavaScript module. The copy-link button needs access to the clipboard. The reading indicator needs scroll position. It’s tempting to put “use client” at the top of the article so that all three concerns can live in one component.",
      "That directive changes the cost of the imports beneath it. If the client component imports a registry that contains every article, suddenly someone opening a single post can be paying to download and parse the whole collection. The mistake is easy to miss in the editor. The import line is shorter than this sentence.",
      "Here, the server looks up the post, renders its paragraphs and gives the reading control an array of headings. The blog filters need a small catalogue of titles, topics, summaries and reading times. That catalogue lives separately from the article bodies. I can add a few thousand words to an essay without adding those paragraphs to the filter’s JavaScript imports.",
      "There’s still data on the wire. Rendered content travels in the initial HTML and React Server Component payload, and props passed to client components need to be serializable. I inspect both the scripts and the route response. Moving a large object out of a client import and passing the entire object straight back as props can produce a very disappointing result.",
    ],
    source: { label: "Next.js on Server and Client Components", href: "https://nextjs.org/docs/app/getting-started/server-and-client-components" },
  },
  {
    heading: "The invisible waterfall",
    paragraphs: [
      "Imagine adding a live repository summary to a case study. The study and the repository can both be looked up by the project slug. If the first request takes 180 ms and the second takes 420 ms, awaiting them in sequence spends roughly 600 ms before either result reaches the reader. Starting them together brings the combined wait closer to 420 ms, assuming the services have capacity.",
      "But why should the first paragraph wait for the repository? I’d start both reads and put the slower, optional result behind a Suspense boundary. In the sketch below, the repository helper returns a promise and RepoStats awaits that promise in an async Server Component. The shell can become available once the study is ready. For a production integration I’d give the optional request a timeout and an explicit unavailable state as well.",
      "I’d use a different arrangement if the study determined which private repository the visitor could see. Authorization would be a real dependency. Parallelizing those reads blindly would start work before we knew it was appropriate. A useful dependency diagram has a reason written on each arrow.",
    ],
    code: `async function CaseStudy({ slug }: { slug: string }) {
  const study = getStudy(slug);
  const stats = getPublicStats(slug);
  const { title, intro } = await study;

  return (
    <article>
      <h1>{title}</h1>
      <p>{intro}</p>
      <Suspense fallback={<p>Loading activity…</p>}>
        <RepoStats stats={stats} />
      </Suspense>
    </article>
  );
}`,
    source: { label: "Streaming and parallel data fetching in Next.js", href: "https://nextjs.org/docs/app/getting-started/fetching-data" },
  },
  {
    heading: "Decide how old an answer can be",
    paragraphs: [
      "The posts here live in source control. I know their slugs when I build the site, so I can enumerate them with generateStaticParams. Publishing an edit means shipping a new version. That’s a pretty convenient freshness policy for a personal essay.",
      "A repository star count has a different contract. I’d be comfortable showing a slightly old count, especially if the alternative was making every reader wait on a third party. For an app with Cache Components enabled, the example below puts an explicit lifetime on a public lookup. The slug is an input to the cache key. The function should return a small, serializable value.",
      "Before choosing a lifetime I’d ask what happens immediately after the owner makes a change. Can they tolerate the old value while a background refresh runs? Is there a reliable event we can use to invalidate the entry? A cached public counter and a signed-in visitor’s account page deserve very different answers. I also test the first request after expiry. A warm cache can conceal a slow origin for most of a development session.",
    ],
    code: `import { cacheLife } from "next/cache";

async function getPublicStats(slug: string) {
  "use cache";
  cacheLife("hours");
  return readPublicRepository(slug);
}`,
    source: { label: "Next.js caching with Cache Components", href: "https://nextjs.org/docs/app/getting-started/caching" },
  },
  {
    heading: "Spend the image budget deliberately",
    paragraphs: [
      "The black hole on my homepage and the small book covers in the sidebar have very different jobs. One is part of the opening composition. The others might never be seen. I’d check the largest contentful paint element at a phone width and a desktop width before deciding which image deserves early bandwidth. On a narrow screen even the order of the columns can change that answer.",
      "For a responsive photo, compare the CSS width, device pixel ratio and the actual resource the browser selected. A 360-pixel slot on a 2× display calls for roughly 720 physical pixels. A sizes declaration that describes the slot as the full desktop viewport can make the browser choose a much larger candidate. The Network panel and the image’s currentSrc settle the question quickly.",
      "I still set dimensions or reserve an aspect ratio so that text keeps its place as images arrive. A small shift can be particularly expensive here. Imagine reaching for the live project link just as a cover above it grows to its final height. That’s the sort of performance issue someone will describe as “I clicked the wrong thing.”",
    ],
    source: { label: "Choosing sizes and loading behavior with next/image", href: "https://nextjs.org/docs/app/api-reference/components/image" },
  },
  {
    heading: "Check what got slower",
    paragraphs: [
      "One last pass is about the cost of making the happy path quick. Prefetching a couple of short project pages can make a cover expansion feel beautifully continuous. Apply the same policy to a long catalogue and a reader might transfer dozens of pages they never visit. I open the list, scroll without clicking, and check the requests that happened while I was doing nothing more than reading titles.",
      "Then I go back to the original direct visit, repeat the navigation from the list, and try the first click while the device is busy. I keep a note of the change, the resource or task I expected to shrink, and what actually moved in the trace. If the script got smaller but the important frame arrived at the same time, I’ve learned something about which part of the page was holding up that frame.",
      "For this blog the best outcome is wonderfully ordinary. Someone opens a link, reads the first paragraph, and decides whether to keep going. I’d like the writing to be the only thing they’re waiting to make up their mind about.",
    ],
  },
];
