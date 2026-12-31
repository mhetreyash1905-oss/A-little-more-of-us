export interface ChapterMeta {
  index: number;
  path: string;
  title: string;
  shortLabel: string;
  nextLabel?: string;
}

export const CHAPTERS: ChapterMeta[] = [
  {
    index: 1,
    path: "/",
    title: "A little something for you",
    shortLabel: "Opening",
    nextLabel: "Open this little letter",
  },
  {
    index: 2,
    path: "/year",
    title: "A year that wasn't easy",
    shortLabel: "This year",
    nextLabel: "Things I remember",
  },
  {
    index: 3,
    path: "/memories",
    title: "The little things I remember",
    shortLabel: "Scrapbook",
    nextLabel: "Things left unsaid",
  },
  {
    index: 4,
    path: "/unsaid",
    title: "Things I never said properly",
    shortLabel: "A letter",
    nextLabel: "Owning my part",
  },
  {
    index: 5,
    path: "/accountability",
    title: "I'm not perfect, but I want to do better",
    shortLabel: "Doing better",
    nextLabel: "What if 2027?",
  },
  {
    index: 6,
    path: "/2027",
    title: "What if 2027 is different?",
    shortLabel: "2027",
    nextLabel: "One last page",
  },
  {
    index: 7,
    path: "/chance",
    title: "One more chance?",
    shortLabel: "For you",
  },
];

export interface MemoryPlaceholder {
  id: string;
  filename: string;
  /** Flip to true after dropping the real photo into public/images/memories/<filename> */
  hasPhoto?: boolean;
  caption: string;
  sublabel: string;
  aspect: "portrait" | "landscape" | "square";
  rotation: number;
  tapePosition: "top" | "left" | "right";
  sticker?: string;
}

export const MEMORIES: MemoryPlaceholder[] = [
  {
    id: "hug-comfort",
    filename: "hug-comfort.jpg",
    hasPhoto: true,
    caption: "Where everything felt calm again",
    sublabel: "Still my safest kind of quiet",
    aspect: "portrait",
    rotation: -2.2,
    tapePosition: "top",
    sticker: "Us",
  },
  {
    id: "favorite-smile",
    filename: "favorite-smile.jpg",
    hasPhoto: true,
    caption: "That look & laugh, bhondu",
    sublabel: "The exact smile that still flips my whole mood",
    aspect: "portrait",
    rotation: 2.0,
    tapePosition: "right",
    sticker: "Favorite",
  },
  {
    id: "dance-studio",
    filename: "dance-studio-mirror.jpg",
    hasPhoto: true,
    caption: "Dance studio mirror breaks",
    sublabel: "All the rehearsal chaos before we ever stepped onstage",
    aspect: "portrait",
    rotation: -1.6,
    tapePosition: "left",
    sticker: "Rehearsal",
  },
  {
    id: "traditional-close",
    filename: "traditional-night-close.jpg",
    hasPhoto: true,
    caption: "My favourite kind of close",
    sublabel: "A whole crowd around us, still felt like just us two",
    aspect: "portrait",
    rotation: 1.9,
    tapePosition: "top",
  },
  {
    id: "night-salute",
    filename: "night-salute.jpg",
    hasPhoto: true,
    caption: "Goofy little team at night",
    sublabel: "Never taking ourselves too seriously together",
    aspect: "portrait",
    rotation: -2.4,
    tapePosition: "right",
  },
  {
    id: "traditional-smile",
    filename: "traditional-night-smile.jpg",
    hasPhoto: true,
    caption: "Dressed up & smiling big",
    sublabel: "One of those nights I wish I could replay slowly",
    aspect: "portrait",
    rotation: 2.3,
    tapePosition: "left",
  },
  {
    id: "holding-hands",
    filename: "holding-hands-daylight.jpg",
    hasPhoto: true,
    caption: "Holding hands, nowhere to rush",
    sublabel: "Just sitting close, breezy sky, easy smiles",
    aspect: "portrait",
    rotation: -1.2,
    tapePosition: "top",
    sticker: "Always",
  },
];

export const MUSIC_VIDEO = {
  id: "fhnpQOSgRU0",
  url: "https://www.youtube.com/watch?v=fhnpQOSgRU0",
  embedUrl: "https://www.youtube-nocookie.com/embed/fhnpQOSgRU0?rel=0",
  title: "Our romantic music video skit",
  note: "Both of us as the main leads — still one of the coolest memories we ever made together.",
};
