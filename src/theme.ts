export const WIDTH = 1080;
export const HEIGHT = 1080;
export const FPS = 30;
export const TOTAL_FRAMES = 720; // 24 seconds

export const FONT_SERIF =
  '"Songti SC", "STSong", "Noto Serif SC", "Source Han Serif SC", "PingFang SC", Georgia, serif';

export const COLORS = {
  // Warm dark wooden desk
  woodDark: "#1a1007",
  woodMid: "#3c2612",
  woodLight: "#614021",

  // Book cloth cover & foil
  coverTeal: "#0c3a47",
  coverTealDark: "#07252e",
  coverGold: "#d9b45a",
  coverGoldSoft: "#b89342",

  // Paper tones
  paperCream: "#f3ebd8",
  paperWarm: "#e8ddc4",
  paperEdge: "#d4c6a8",
  paperInk: "#1d1712",

  // 5 bookmark / tab accent colors (echoing reference + Chinese mineral tones)
  tabGreen: "#23825c",
  tabAmber: "#df9b30",
  tabRed: "#cc3c2e",
  tabBlue: "#2d5f9c",
  tabPlum: "#7c4688",
};

export interface TabItem {
  id: string;
  label: string;
  color: string;
  icon: "mountain" | "wall" | "bridge" | "water" | "snow";
}

export const BOOK_TABS: TabItem[] = [
  { id: "guilin", label: "桂林山水", color: COLORS.tabGreen, icon: "mountain" },
  { id: "greatwall", label: "万里长城", color: COLORS.tabAmber, icon: "wall" },
  { id: "westlake", label: "西湖断桥", color: COLORS.tabRed, icon: "bridge" },
  { id: "jiangnan", label: "江南水乡", color: COLORS.tabBlue, icon: "water" },
  { id: "snowpeak", label: "雪域圣山", color: COLORS.tabPlum, icon: "snow" },
];

export interface SubtitleCue {
  start: number;
  end: number;
  text: string;
}

export const SUBTITLES: SubtitleCue[] = [
  { start: 8, end: 102, text: "翻开一卷立体山河" },
  { start: 112, end: 218, text: "山水之间，藏着千年东方画境" },
  { start: 230, end: 398, text: "四时流转，一步一景尽收眼底" },
  { start: 410, end: 578, text: "一折一叠，山河万物跃然纸上" },
  { start: 590, end: 712, text: "山河无恙，人间值得 · 大美中国" },
];

// Scene timeline frames
export const TIMELINE = {
  // Scene 1: Closed book on wooden desk (0 - 105)
  coverHoldEnd: 92,

  // Scene 2: Book opens + back wall diorama + waves + 5 front label cards (105 - 225)
  bookOpenStart: 95,
  tabsPopStart: 132,
  backdropRevealStart: 120,
  wavesPopStart: 162,

  // Scene 3: 4-panel accordion folding screen unfolds (225 - 405)
  screenPopStart: 225,
  screenArtStart: 270,

  // Scene 4: 5 foreground die-cut paper standees pop up sequentially (405 - 585)
  standeesStart: 405,

  // Scene 5: Finale pull-back + golden light sweep + seal stamp (585 - 720)
  finaleStart: 585,
  sealStampFrame: 615,
};
