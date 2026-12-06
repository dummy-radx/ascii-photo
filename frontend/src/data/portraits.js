export const DEFAULT_PORTRAIT_SETTINGS = {
  eyes: [
    { x: 0.40, y: 0.36, w: 0.07, h: 0.04 },
    { x: 0.56, y: 0.36, w: 0.07, h: 0.04 },
  ],
  face: { x: 0.48, y: 0.45, w: 0.16, h: 0.28 },
  wind: { x: 1, y: -0.2 },
  body: [],
  hand: [],
  fingers: [],
};

const FLOWER_SETTINGS = {
  eyes: [],
  face: { x: 0.5, y: 0.5, w: 0.35, h: 0.35 },
  wind: { x: 0.4, y: -0.15 },
  body: [],
  hand: [],
  fingers: [],
};

const MESSAGE_SETTINGS = {
  eyes: [],
  face: { x: 0.5, y: 0.5, w: 0.5, h: 0.5 },
  wind: { x: 0, y: 0 },
  body: [],
  hand: [],
  fingers: [],
};

export const PORTRAITS = [
  { id: "1", num: "01", title: "Sunshine", src: "/images/image-1.jpg" },
  { id: "2", num: "02", title: "Cutu", src: "/images/image-2.jpg" },
  { id: "3", num: "03", title: "Bubu", src: "/images/image-3.jpg" },
  { id: "4", num: "04", title: "Princess", src: "/images/image-4.jpg" },
  { id: "5", num: "05", title: "Puchu", src: "/images/image-5.jpg" },
  { id: "6", num: "06", title: "Home", src: "/images/image-6.jpeg" },
  { id: "7", num: "07", title: "Magic", src: "/images/image-7.jpeg" },
  { id: "8", num: "08", title: "Warmth", src: "/images/image-8.jpeg" },
  { id: "9", num: "09", title: "Golden", src: "/images/image-9.jpeg" },
  { id: "10", num: "10", title: "Dream", src: "/images/image-10.jpeg" },
  { id: "11", num: "11", title: "Forever", src: "/images/image-11.jpg" },
  { id: "12", num: "12", title: "Cuddles", src: "/images/teddies-chocolates.jpg", settings: FLOWER_SETTINGS },
  { id: "13", num: "13", title: "Rose", src: "/images/image-12.jpg", settings: FLOWER_SETTINGS },
  { id: "14", num: "14", title: "Peonies", src: "/images/image-13.jpg", settings: FLOWER_SETTINGS },
  { id: "15", num: "15", title: "Blossom", src: "/images/image-14.jpg", settings: FLOWER_SETTINGS },
  { id: "16", num: "16", title: "Sunflowers", src: "/images/image-15.jpg", settings: FLOWER_SETTINGS },
  { id: "17", num: "17", title: "Lilies", src: "/images/image-16.jpg", settings: FLOWER_SETTINGS },
  { id: "18", num: "18", title: "Daisies", src: "/images/image-17.jpg", settings: FLOWER_SETTINGS },
  { id: "19", num: "19", title: "Bouquet", src: "/images/image-18.jpg", settings: FLOWER_SETTINGS },
  { id: "20", num: "20", title: "Always", src: "/images/image-19.svg", settings: MESSAGE_SETTINGS },
];
