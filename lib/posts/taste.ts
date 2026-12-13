export const taste = [
  {
    heading: "A book cover in the wrong place",
    paragraphs: [
      "One of the longer design decisions on this site was what should happen when you point at the name of a book. I liked the idea of a little folder opening and a book peeking out. I could already picture the shadow between the two pieces of paper. There was just one problem. I wanted you to be able to read the next title.",
      "Try moving your pointer down a reading list at the speed you normally skim one. If each row expands to show a cover, the title you were heading for moves before you reach it. If a cover floats across the column, the next title holds still but disappears. Both versions can look wonderful in a recording where the pointer stops politely in the middle of the first row.",
      "I ended up keeping the titles in place and letting a single cover rise beside the text. The folder went. The part I liked about the idea survived. You get that little moment of recognition when you see a book you know by sight.",
      "When I talk about taste in design engineering, this is the sort of decision I mean. I want to be able to explain what I was willing to give up, who benefits, and at what point in the interaction they feel it.",
    ],
  },
  {
    heading: "Where does your eye go next?",
    paragraphs: [
      "A useful way to critique a screen is to put a finger on the thing you just read. Then point to the thing you expect to read next. Look at everything between those two points. Each line, change in contrast or moving shape is a little invitation to stop.",
      "My first sketch of this portfolio had three columns with long rules between them. On paper the rules were a convenient way to say which things belonged together. In a browser they carried much more weight. They ran right up to the edges and seemed to connect with the footer. My eye kept tracing the perimeter of the middle column.",
      "I tried a lighter stroke. It helped, but I could still see a box. Shortening the rules at both ends did more. With a gap before the footer, the signature could belong to the whole page. A fine dash let the background show through. Now I can glance across the columns without feeling like I’ve changed documents.",
      "There’s a useful distinction hiding in this tiny edit. Contrast controls how loudly a line speaks. The two things its ends touch tell you what it means. Those are independent decisions, even if they live next to each other in a CSS file.",
    ],
  },
  {
    heading: "The second click is part of the design",
    paragraphs: [
      "There’s a particular rhythm to looking through somebody’s work. Open Projects. Try List. Go back to Grid because the covers tell you more than the names. Open a project. Come back for the other one. I want the interface to feel good at that slightly impatient pace.",
      "A slow dissolve can make the first switch lovely and the third switch feel broken. For a fraction of a second, two different sets of links occupy nearly the same place. If the outgoing set still accepts focus or a click, the result depends on which layer happened to win. Tweaking the easing curve won’t settle that question.",
      "On this site the outgoing panel becomes inert while it fades away. The list and grid share the same project links. Switching layouts changes how those links are arranged. Keeping their identity stable also saves the browser from trying to expand two copies of the same cover when you open a project.",
      "Here’s my favourite test for a transition. Start it, change your mind halfway through, and immediately do something else. Watch where the selection lands, where the keyboard focus goes, and whether the content jumps back to an old height. That’s the version of the animation a fast reader is going to see.",
    ],
  },
  {
    heading: "A little hierarchy inside a number",
    paragraphs: [
      "Take a music player narrow enough to sit in a sidebar. It has artwork, a track name, an artist, a play control and maybe room for a clock. Put the clock in a proportional face and watch the seconds tick past eleven. In some faces the two ones are narrow enough that the separator appears to breathe.",
      "There are several perfectly good fixes. I like starting with tabular figures on the time alone. If the font supports them, each digit gets the same advance width. The letters in the track name can keep their natural spacing. If the clock counts down, reserve room for the longest time and align the changing end to a fixed edge.",
      "Now step back and listen to the song. How often do you need to know the exact second? I’d spend the strongest contrast on the control you’re likely to reach for when a call comes in. I’d also check that a press on Pause leaves the track where you put it. A clock that sits perfectly still beside a player that loses your place is quite a funny outcome for a polish pass.",
    ],
  },
  {
    heading: "What a reference can teach you",
    paragraphs: [
      "I keep references for very ordinary things. How a link gives way to a longer title. How a caption sits against a photograph. Whether the previous paragraph is still visible after I follow a section link. A screenshot is good at preserving the first two. The third usually takes a screen recording and a second visit.",
      "To study a page I like, I try rebuilding a small part of it from memory with my own content. Then I put the two versions side by side. What I remember tends to be the conspicuous detail, like the stroke of a signature. What I miss tends to be the space that made it work, like the quiet stretch of paper above it.",
      "The most informative variation is often a deliberately awkward one. Give the same layout a two-line name, a title full of capital letters, a missing image and a narrow viewport. If all the charm disappears, I probably borrowed a composition that depended on a very specific set of words. I can either design for those limits explicitly or find a more forgiving way to get the feeling I liked.",
    ],
  },
  {
    heading: "Leave one decision open",
    paragraphs: [
      "I’m wary of turning observations like these into permanent rules. I can easily imagine a library where the covers deserve most of the screen. Think of an art director trying to remember a photography monograph with a small red car on a snowy road. A column of titles would be a frustrating place to start that search.",
      "For this reading list, I’d watch for a more modest signal. Does someone who came for one book notice another one they want to open? If the answer is yes, I’d be careful about adding anything that makes scanning harder. If people keep moving their cursor away to get the picture out of the way, I’d move the picture again.",
      "That’s why I like writing down the reason for an edit while I can still remember the rejected version. “Make the cover smaller” is a peculiar instruction to inherit. “Keep the next title readable while I’m looking at this one” gives the next person room to make a better decision. Most of the time that person is me, three weeks later.",
    ],
  },
];
