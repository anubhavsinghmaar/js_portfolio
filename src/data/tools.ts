import type { Tool } from "./types";

// Blueprint §7 — the eleven tools. Articles are Jahanvi's copy, VERBATIM.
// Card-front `line` (≤60 chars) is derived from each article.
// The page intro is a DRAFT (her 50-word intro is pending).

export const toolsIntro =
  "AI sits inside my production pipeline, not in place of it. These are the eleven tools that actually earn their keep across scripting, post, and delivery — and exactly where each one stops.";

export const tools: Tool[] = [
  {
    name: "Claude and ChatGPT",
    line: "Script pressure-testing, not script writing",
    article:
      "I do not write scripts with these, I break them. Once a draft exists I ask for ten alternative openings, a tighter structure, or a flag on every flat line. On a recurring format like Xpert Sahab, where the voice has to hold across episodes, that pressure testing is useful. What it cannot tell me is what a dealer in a tier two town actually cares about.",
  },
  {
    name: "NotebookLM",
    line: "Dense client material into a searchable brief",
    article:
      "Cement and paint come with dense material: product decks, technical sheets, old campaign reports. I load them in and get a brief I can search while writing, with citations back to the source. Reading before a new IP has gone from days to hours, and because it answers from my documents, I am not scripting off something it invented.",
  },
  {
    name: "ElevenLabs",
    line: "Scratch voice tracks before the studio spend",
    article:
      "Before a voice artist is booked, the edit needs something to cut against. I generate a scratch track so the timeline is built at the right pace and the client can approve length before we spend on studio time. It is also how I test a Hindi and an English version against each other. The final voice is human, always.",
  },
  {
    name: "Adobe Premiere Pro",
    line: "Text-based podcast edit and speech rescue",
    article:
      "Text based editing changed podcast post for me. A two hour conversation becomes a transcript I cut like a document, so the rough assembly takes a fraction of the time. Enhance Speech has saved takes from location shoots where the room was working against us. It does not fix bad recording, but it has rescued usable audio.",
  },
  {
    name: "Descript",
    line: "Finding the clippable moments in long form",
    article:
      "On long form, the hard part is finding the eight moments in ninety minutes worth clipping. This lets me read a conversation instead of scrubbing through it, mark the moments, and hand the editor a list with timecodes. On a weekly property, that is the difference between a workable turnaround and a permanent backlog.",
  },
  {
    name: "Opus Clip",
    line: "First-pass clip candidates from long episodes",
    article:
      "A first pass, not a final one. It surfaces candidate clips from a long episode, roughly framed and captioned, and then I choose, recut and reopen them properly. About half of what it suggests is not worth publishing. The other half saves real hours when five reels are due on every episode.",
  },
  {
    name: "Submagic and Captions",
    line: "Burn-in captions, Hindi and English passes",
    article:
      "Most of our audience watches on mute, so captions are not an accessibility afterthought, they are the creative. These handle burn in captioning, styling and Hindi and English passes fast enough to go from cut to publish in one sitting. I proof every caption. Automated Hindi gets product names wrong too often to publish unchecked.",
  },
  {
    name: "Midjourney and Adobe Firefly",
    line: "Moodboards and storyboards for pitches",
    article:
      "Pitching a format is easier when the client can see it. I use image generation for moodboards, frame references and rough storyboards, so a conversation about tone happens against a visual instead of an adjective. It has shortened the approval loop on new IPs. Nothing generated reaches a final deliverable without the client knowing what it is.",
  },
  {
    name: "Runway and Google Veo",
    line: "Previs for camera moves and B-roll fillers",
    article:
      "Mostly previs. An animated reference of a camera move explains an idea to a crew faster than a paragraph in a deck. I have also used it for B roll fillers where a live shoot was not justified. It is not a substitute for a shoot day and I would not present it as one.",
  },
  {
    name: "Notion AI and Airtable",
    line: "Slate trackers with one-line status summaries",
    article:
      "Every recurring IP runs on a tracker: script stage, shoot date, edit stage, approval, publish. AI summaries on top mean a client or a team lead gets the status of a whole slate in one line instead of reading a sheet. Unglamorous, and probably the tool that saves me the most time in a week.",
  },
  {
    name: "Canva Magic Studio",
    line: "One key visual into eight sizes, fast",
    article:
      "One key visual usually needs to exist in eight sizes across four platforms. This is the fastest route there, and it keeps versioning out of the time that should go into design.",
  },
];
