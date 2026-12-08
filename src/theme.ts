export const WIDTH = 1080;
export const HEIGHT = 1080;
export const FPS = 60;
export const DURATION_SECONDS = 27; // < 30s
export const TOTAL_FRAMES = DURATION_SECONDS * FPS; // 1620 frames @ 60fps

export const sec = (seconds: number): number => Math.round(seconds * FPS);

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

  // 5 bookmark / tab accent colors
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

export interface CloseupShot {
  index: number;
  id: string;
  start: number;
  end: number;
  /** Camera target transform applied to stage (centered at 540, 540) */
  scale: number;
  tx: number;
  ty: number;
  /** Highlight badge info */
  tag: string;
  title: string;
  advantage: string;
  color: string;
  /** Screen-space badge position (kept comfortably inside 1080x1080 safe area) */
  badgeLeft: number;
  badgeTop: number;
  /** Frame when this item's foreground standee pops up */
  standeePopFrame: number;
  /** Relative path under public/ for the real scenic video clip */
  videoSrc: string;
}

export const CLOSEUP_SHOTS: CloseupShot[] = [
  {
    index: 0,
    id: "guilin",
    start: sec(5.5),
    end: sec(9.0),
    scale: 1.62,
    tx: 250,
    ty: -68,
    tag: "胜景 01",
    title: "桂林山水",
    advantage: "喀斯特峰林倒影 · 漓江水墨画廊",
    color: COLORS.tabGreen,
    badgeLeft: 66,
    badgeTop: 60,
    standeePopFrame: sec(5.8),
    videoSrc: "video/guilin.mp4",
  },
  {
    index: 1,
    id: "greatwall",
    start: sec(9.0),
    end: sec(12.5),
    scale: 1.62,
    tx: 120,
    ty: -56,
    tag: "胜景 02",
    title: "万里长城",
    advantage: "雄关盘踞山脊 · 千年华夏脊梁",
    color: COLORS.tabAmber,
    badgeLeft: 538,
    badgeTop: 60,
    standeePopFrame: sec(9.3),
    videoSrc: "video/greatwall.mp4",
  },
  {
    index: 2,
    id: "westlake",
    start: sec(12.5),
    end: sec(16.0),
    scale: 1.66,
    tx: 0,
    ty: -82,
    tag: "胜景 03",
    title: "西湖断桥",
    advantage: "烟柳画桥荷韵 · 淡妆浓抹诗境",
    color: COLORS.tabRed,
    badgeLeft: 300,
    badgeTop: 56,
    standeePopFrame: sec(12.8),
    videoSrc: "video/westlake.mp4",
  },
  {
    index: 3,
    id: "jiangnan",
    start: sec(16.0),
    end: sec(19.5),
    scale: 1.62,
    tx: -145,
    ty: -64,
    tag: "胜景 04",
    title: "江南水乡",
    advantage: "粉墙黛瓦枕水 · 松鹤灵动入画",
    color: COLORS.tabBlue,
    badgeLeft: 66,
    badgeTop: 60,
    standeePopFrame: sec(16.3),
    videoSrc: "video/jiangnan.mp4",
  },
  {
    index: 4,
    id: "snowpeak",
    start: sec(19.5),
    end: sec(23.0),
    scale: 1.62,
    tx: -255,
    ty: -72,
    tag: "胜景 05",
    title: "雪域圣山",
    advantage: "日照金山圣境 · 星海高原秘境",
    color: COLORS.tabPlum,
    badgeLeft: 538,
    badgeTop: 60,
    standeePopFrame: sec(19.8),
    videoSrc: "video/snowpeak.mp4",
  },
];

export interface SubtitleCue {
  start: number;
  end: number;
  text: string;
}

export const SUBTITLES: SubtitleCue[] = [
  { start: sec(0.2), end: sec(2.5), text: "翻开一卷立体山河" },
  { start: sec(2.8), end: sec(5.3), text: "五重东方胜景，逐一近览" },
  { start: sec(5.65), end: sec(8.8), text: "桂林山水：喀斯特峰林叠翠，漓江如画" },
  { start: sec(9.15), end: sec(12.3), text: "万里长城：巨龙盘踞群山，尽显千年气魄" },
  { start: sec(12.65), end: sec(15.8), text: "西湖断桥：一桥飞架碧波，尽藏江南诗意" },
  { start: sec(16.15), end: sec(19.3), text: "江南水乡：白墙黛瓦枕水，白鹤翩跹入画" },
  { start: sec(19.65), end: sec(22.8), text: "雪域圣山：日照金山映星海，此生必赴秘境" },
  { start: sec(23.2), end: sec(26.8), text: "山河无恙，人间值得 · 大美中国" },
];

export const TIMELINE = {
  bookOpenStart: sec(2.6),
  backdropRevealStart: sec(3.05),
  wavesPopStart: sec(3.7),
  tabsPopStart: sec(3.6),
  screenPopStart: sec(3.9),
  screenArtStart: sec(4.35),
  finaleStart: sec(23.0),
  sealStampFrame: sec(24.0),
};
