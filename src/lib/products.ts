export type Category = "gaming" | "creative" | "office";

export type Product = {
  id: string;
  name: string;
  tagline: string;
  category: Category;
  price: number;
  compareAt?: number;
  specs: { label: string; value: string }[];
  colorway: [string, string]; // gradient pair used to render the device art
  badge?: string;
  rating: number;
  reviews: number;
};

export const categoryLabels: Record<Category, string> = {
  gaming: "Gaming",
  creative: "Creative Design",
  office: "Office & Everyday",
};

export const products: Product[] = [
  {
    id: "nx-viper-x2",
    name: "VIPER X2",
    tagline: "27K DPI wireless strike mouse",
    category: "gaming",
    price: 129,
    compareAt: 159,
    specs: [
      { label: "Sensor", value: "27,000 DPI" },
      { label: "Weight", value: "58 g" },
      { label: "Battery", value: "95 hrs" },
      { label: "Switches", value: "Optical, 80M clicks" },
    ],
    colorway: ["#33e0ff", "#0ea5e9"],
    badge: "New",
    rating: 4.8,
    reviews: 2140,
  },
  {
    id: "nx-forge-k1",
    name: "FORGE K1",
    tagline: "Hot-swap mechanical keyboard",
    category: "gaming",
    price: 189,
    specs: [
      { label: "Layout", value: "75%, hot-swap" },
      { label: "Switches", value: "Tactile, 45g" },
      { label: "Frame", value: "CNC aluminum" },
      { label: "Connect", value: "2.4GHz / BT / USB-C" },
    ],
    colorway: ["#7c6cff", "#33e0ff"],
    rating: 4.9,
    reviews: 1876,
  },
  {
    id: "nx-aegis-h9",
    name: "AEGIS H9",
    tagline: "Spatial audio pro headset",
    category: "gaming",
    price: 149,
    compareAt: 179,
    specs: [
      { label: "Drivers", value: "50mm graphene" },
      { label: "Audio", value: "360° spatial" },
      { label: "Mic", value: "AI noise gate" },
      { label: "Battery", value: "38 hrs" },
    ],
    colorway: ["#33e0ff", "#7c6cff"],
    badge: "Best seller",
    rating: 4.7,
    reviews: 3320,
  },
  {
    id: "nx-halo-pad",
    name: "HALO PAD",
    tagline: "Tri-zone wireless charging deck",
    category: "office",
    price: 79,
    specs: [
      { label: "Zones", value: "3, simultaneous" },
      { label: "Output", value: "15W max" },
      { label: "Surface", value: "Woven silicate" },
      { label: "Ports", value: "USB-C passthrough" },
    ],
    colorway: ["#aab1c4", "#33e0ff"],
    rating: 4.5,
    reviews: 612,
  },
  {
    id: "nx-canvas-t7",
    name: "CANVAS T7",
    tagline: "16-inch pressure pen display",
    category: "creative",
    price: 599,
    compareAt: 699,
    specs: [
      { label: "Pressure", value: "16,384 levels" },
      { label: "Color", value: "140% sRGB" },
      { label: "Latency", value: "< 2ms" },
      { label: "Tilt", value: "±60°" },
    ],
    colorway: ["#7c6cff", "#0ea5e9"],
    badge: "Pro",
    rating: 4.9,
    reviews: 940,
  },
  {
    id: "nx-orbit-cam",
    name: "ORBIT CAM",
    tagline: "4K studio streaming camera",
    category: "creative",
    price: 219,
    specs: [
      { label: "Resolution", value: "4K / 60fps" },
      { label: "Lens", value: "f/1.8, autofocus" },
      { label: "Framing", value: "AI auto-track" },
      { label: "Mount", value: "Magnetic quick-release" },
    ],
    colorway: ["#33e0ff", "#191c28"],
    rating: 4.6,
    reviews: 754,
  },
  {
    id: "nx-drift-m3",
    name: "DRIFT M3",
    tagline: "Silent everyday productivity mouse",
    category: "office",
    price: 49,
    specs: [
      { label: "Sensor", value: "4,000 DPI" },
      { label: "Sound", value: "< 35 dB clicks" },
      { label: "Battery", value: "6 months" },
      { label: "Connect", value: "Multi-device, 3x" },
    ],
    colorway: ["#aab1c4", "#7c6cff"],
    rating: 4.4,
    reviews: 1203,
  },
  {
    id: "nx-slate-k4",
    name: "SLATE K4",
    tagline: "Low-profile whisper keyboard",
    category: "office",
    price: 89,
    compareAt: 109,
    specs: [
      { label: "Profile", value: "Low, 18mm" },
      { label: "Switches", value: "Membrane-soft" },
      { label: "Battery", value: "3 months" },
      { label: "Connect", value: "Multi-device, 3x" },
    ],
    colorway: ["#33e0ff", "#aab1c4"],
    rating: 4.3,
    reviews: 488,
  },
];

export function getProduct(id: string) {
  return products.find((p) => p.id === id);
}
