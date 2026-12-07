export const WIDTH = 1080;
export const HEIGHT = 1080;
export const FPS = 30;
export const TOTAL_FRAMES = 810; // 27 seconds (< 30s)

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
}

export const CLOSEUP_SHOTS: CloseupShot[] = [
  {
    index: 0,
    id: "guilin",
    start: 165,
    end: 270,
    scale: 1.62,
    tx: 250,
    ty: -68,
    tag: "胜景 01",
    title: "桂林山水",
    advantage: "喀斯特峰林倒影 · 漓江水墨画廊",
    color: COLORS.tabGreen,
    badgeLeft: 66,
    badgeTop: 60,
    standeePopFrame: 174,
  },
  {
    index: 1,
    id: "greatwall",
    start: 270,
    end: 375,
    scale: 1.62,
    tx: 120,
    ty: -56,
    tag: "胜景 02",
    title: "万里长城",
    advantage: "雄关盘踞山脊 · 千年华夏脊梁",
    color: COLORS.tabAmber,
    badgeLeft: 538,
    badgeTop: 60,
    standeePopFrame: 279,
  },
  {
    index: 2,
    id: "westlake",
    start: 375,
    end: 480,
    scale: 1.66,
    tx: 0,
    ty: -82,
    tag: "胜景 03",
    title: "西湖断桥",
    advantage: "烟柳画桥荷韵 · 淡妆浓抹诗境",
    color: COLORS.tabRed,
    badgeLeft: 300,
    badgeTop: 56,
    standeePopFrame: 384,
  },
  {
    index: 3,
    id: "jiangnan",
    start: 480,
    end: 585,
    scale: 1.62,
    tx: -145,
    ty: -64,
    tag: "胜景 04",
    title: "江南水乡",
    advantage: "粉墙黛瓦枕水 · 松鹤灵动入画",
    color: COLORS.tabBlue,
    badgeLeft: 66,
    badgeTop: 60,
    standeePopFrame: 489,
  },
  {
    index: 4,
    id: "snowpeak",
    start: 585,
    end: 690,
    scale: 1.62,
    tx: -255,
    ty: -72,
    tag: "胜景 05",
    title: "雪域圣山",
    advantage: "日照金山圣境 · 星海高原秘境",
    color: COLORS.tabPlum,
    badgeLeft: 538,
    badgeTop: 60,
    standeePopFrame: 594,
  },
];

export interface SubtitleCue {
  start: number;
  end: number;
  text: string;
}

export const SUBTITLES: SubtitleCue[] = [
  { start: 6, end: 76, text: "翻开一卷立体山河" },
  { start: 86, end: 160, text: "五重东方胜景，逐一近览" },
  { start: 170, end: 264, text: "桂林山水：喀斯特峰林叠翠，漓江如画" },
  { start: 275, end: 369, text: "万里长城：巨龙盘踞群山，尽显千年气魄" },
  { start: 380, end: 474, text: "西湖断桥：一桥飞架碧波，尽藏江南诗意" },
  { start: 485, end: 579, text: "江南水乡：白墙黛瓦枕水，白鹤翩跹入画" },
  { start: 590, end: 684, text: "雪域圣山：日照金山映星海，此生必赴秘境" },
  { start: 696, end: 804, text: "山河无恙，人间值得 · 大美中国" },
];

export const TIMELINE = {
  bookOpenStart: 78,
  backdropRevealStart: 92,
  wavesPopStart: 112,
  tabsPopStart: 108,
  screenPopStart: 118,
  screenArtStart: 132,
  finaleStart: 690,
  sealStampFrame: 722,
};
