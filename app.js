/* Chinphone — premium phone store + repair queue (static, localStorage) */
(() => {
  "use strict";

  /* ---------------- utils ---------------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (v) =>
    String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const baht = (n) => "฿" + Number(n).toLocaleString("th-TH");
  const pad = (n, len = 2) => String(n).padStart(len, "0");
  const isoDate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const today = () => isoDate(new Date());
  const thDate = (iso) =>
    new Date(iso + "T00:00:00").toLocaleDateString("th-TH", {
      weekday: "long", day: "numeric", month: "long", year: "numeric",
    });
  const thDateTime = (iso) =>
    new Date(iso).toLocaleString("th-TH", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

  const K = {
    cart: "pc2_cart",
    bookings: "pc2_bookings",
    orders: "pc2_orders",
    stock: "pc2_stock",
    seeded: "pc2_seeded",
    admin: "pc2_admin",
    prices: "pc2_prices",
    issues: "pc2_issues",
    used: "pc2_used",
    usedSeed: "pc2_usedseed",
  };

  const load = (k, fb) => {
    try { const raw = localStorage.getItem(k); return raw ? JSON.parse(raw) : fb; }
    catch { return fb; }
  };
  const save = (k, v) => {
    try { localStorage.setItem(k, JSON.stringify(v)); return true; }
    catch { toast("บันทึกไม่สำเร็จ (พื้นที่เก็บเต็ม)"); return false; }
  };

  /* ---------------- data: new phones ---------------- */
  const PHONES = [
    { id: "ip17pm", brand: "Apple", name: "iPhone 17 Pro Max", storage: "256GB", price: 46900, oldPrice: 49900,
      screen: '6.9" Super Retina XDR 120Hz', chip: "A19 Pro", camera: "48MP + 48MP + 48MP", battery: "4,700 mAh",
      colors: [{ n: "Cosmic Orange", h: "#c2643a" }, { n: "Deep Blue", h: "#2f4b6e" }, { n: "Silver", h: "#d7d9dd" }],
      stock: 10, badge: "ใหม่", hot: true, pop: 100 },
    { id: "ip17", brand: "Apple", name: "iPhone 17", storage: "256GB", price: 31900, oldPrice: null,
      screen: '6.3" Super Retina XDR 120Hz', chip: "A19", camera: "48MP + 12MP", battery: "3,700 mAh",
      colors: [{ n: "Lavender", h: "#b8a9d0" }, { n: "Mist Blue", h: "#9fc0d4" }, { n: "Black", h: "#2c2d31" }],
      stock: 14, badge: null, hot: true, pop: 96 },
    { id: "ip17air", brand: "Apple", name: "iPhone 17 Air", storage: "256GB", price: 38900, oldPrice: null,
      screen: '6.6" Super Retina XDR', chip: "A19", camera: "48MP", battery: "3,200 mAh",
      colors: [{ n: "Sky Blue", h: "#a8c6d8" }, { n: "Light Gold", h: "#dcc9a4" }, { n: "Space Black", h: "#26272b" }],
      stock: 7, badge: "บางพิเศษ", hot: false, pop: 91 },
    { id: "s26u", brand: "Samsung", name: "Galaxy S26 Ultra", storage: "512GB", price: 44900, oldPrice: 47900,
      screen: '6.9" Dynamic AMOLED 2X', chip: "Snapdragon 8 Elite", camera: "200MP + 50MP + 50MP", battery: "5,200 mAh",
      colors: [{ n: "Titanium Black", h: "#313338" }, { n: "Titanium White", h: "#dedcd6" }, { n: "Titanium Violet", h: "#7a6d8c" }],
      stock: 9, badge: "ขายดี", hot: true, pop: 98 },
    { id: "s26p", brand: "Samsung", name: "Galaxy S26+", storage: "256GB", price: 34900, oldPrice: null,
      screen: '6.7" Dynamic AMOLED 2X', chip: "Snapdragon 8 Elite", camera: "50MP + 12MP + 10MP", battery: "4,900 mAh",
      colors: [{ n: "Navy", h: "#2c3a52" }, { n: "Silver", h: "#cfd2d6" }, { n: "Mint", h: "#9ec3b4" }],
      stock: 11, badge: null, hot: false, pop: 88 },
    { id: "zfold7", brand: "Samsung", name: "Galaxy Z Fold7", storage: "512GB", price: 62900, oldPrice: 67900,
      screen: '8.0" Foldable AMOLED', chip: "Snapdragon 8 Elite", camera: "200MP + 12MP + 10MP", battery: "4,400 mAh",
      colors: [{ n: "Blue Shadow", h: "#4a5a74" }, { n: "Silver Shadow", h: "#c9ccd2" }, { n: "Jet Black", h: "#232428" }],
      stock: 4, badge: "เรือธง", hot: true, pop: 84 },
    { id: "findx10p", brand: "OPPO", name: "Find X10 Pro", storage: "512GB", price: 39900, oldPrice: 42900,
      screen: '6.8" LTPO AMOLED', chip: "Dimensity 9500", camera: "50MP Hasselblad x3", battery: "5,600 mAh",
      colors: [{ n: "Obsidian", h: "#2a2b30" }, { n: "Sand Gold", h: "#cbb28a" }, { n: "Glacier Blue", h: "#8fb2c9" }],
      stock: 6, badge: "กล้อง Hasselblad", hot: false, pop: 80 },
    { id: "reno15p", brand: "OPPO", name: "Reno15 Pro", storage: "256GB", price: 22900, oldPrice: 24900,
      screen: '6.7" AMOLED 120Hz', chip: "Dimensity 8450", camera: "50MP + 50MP + 8MP", battery: "5,200 mAh",
      colors: [{ n: "Aurora Purple", h: "#9a86c4" }, { n: "Stellar Black", h: "#2b2c31" }, { n: "Pearl White", h: "#e6e3dc" }],
      stock: 13, badge: null, hot: false, pop: 74 },
    { id: "x300p", brand: "vivo", name: "X300 Pro", storage: "512GB", price: 37900, oldPrice: null,
      screen: '6.8" LTPO AMOLED', chip: "Dimensity 9500", camera: "50MP Zeiss + 200MP", battery: "6,000 mAh",
      colors: [{ n: "Titanium Gray", h: "#77787c" }, { n: "Dune Gold", h: "#c7ab84" }, { n: "Deep Blue", h: "#33496b" }],
      stock: 5, badge: "กล้อง Zeiss", hot: true, pop: 82 },
    { id: "v80", brand: "vivo", name: "V80", storage: "256GB", price: 16900, oldPrice: 18900,
      screen: '6.7" AMOLED', chip: "Snapdragon 7 Gen 4", camera: "50MP + 8MP", battery: "6,000 mAh",
      colors: [{ n: "Moonlight White", h: "#e8e5de" }, { n: "Nebula Purple", h: "#9b8fc0" }, { n: "Black", h: "#2a2b2f" }],
      stock: 16, badge: "คุ้มค่า", hot: false, pop: 70 },
    { id: "mi16u", brand: "Xiaomi", name: "Xiaomi 16 Ultra", storage: "512GB", price: 36900, oldPrice: 39900,
      screen: '6.8" LTPO AMOLED', chip: "Snapdragon 8 Elite", camera: "50MP Leica x4", battery: "6,100 mAh",
      colors: [{ n: "Black", h: "#24252a" }, { n: "White", h: "#e9e6df" }, { n: "Sage Green", h: "#7f9a84" }],
      stock: 8, badge: "Leica", hot: true, pop: 86 },
    { id: "mi16", brand: "Xiaomi", name: "Xiaomi 16", storage: "256GB", price: 24900, oldPrice: null,
      screen: '6.36" AMOLED 120Hz', chip: "Snapdragon 8 Elite", camera: "50MP Leica x3", battery: "5,300 mAh",
      colors: [{ n: "Midnight", h: "#282a30" }, { n: "Lunar Silver", h: "#cfd1d5" }, { n: "Rose", h: "#d9b3b6" }],
      stock: 12, badge: null, hot: false, pop: 78 },
    { id: "rn17p", brand: "Redmi", name: "Redmi Note 17 Pro+", storage: "256GB", price: 11900, oldPrice: 12900,
      screen: '6.83" AMOLED 120Hz', chip: "Snapdragon 7s Gen 4", camera: "200MP + 8MP", battery: "5,500 mAh",
      colors: [{ n: "Midnight Black", h: "#26272c" }, { n: "Glacier Blue", h: "#8fb4cc" }, { n: "Frost White", h: "#e7e4dd" }],
      stock: 20, badge: "คุ้มค่า", hot: false, pop: 76 },
    { id: "k80u", brand: "Redmi", name: "Redmi K80 Ultra", storage: "512GB", price: 18900, oldPrice: null,
      screen: '6.83" AMOLED 144Hz', chip: "Dimensity 9400+", camera: "50MP + 8MP", battery: "6,200 mAh",
      colors: [{ n: "Black", h: "#232429" }, { n: "Silver", h: "#ccced2" }, { n: "Blue", h: "#4d6f96" }],
      stock: 9, badge: "แรงเกินราคา", hot: false, pop: 72 },
    { id: "pocof7u", brand: "POCO", name: "POCO F7 Ultra", storage: "512GB", price: 19900, oldPrice: 21900,
      screen: '6.67" AMOLED 120Hz', chip: "Snapdragon 8 Elite", camera: "50MP + 50MP", battery: "5,300 mAh",
      colors: [{ n: "Black", h: "#242529" }, { n: "Yellow", h: "#d8b13c" }, { n: "White", h: "#e8e5de" }],
      stock: 10, badge: "เกมมิ่ง", hot: false, pop: 69 },
    { id: "pocox8p", brand: "POCO", name: "POCO X8 Pro", storage: "256GB", price: 12900, oldPrice: 13900,
      screen: '6.67" AMOLED 120Hz', chip: "Dimensity 8400", camera: "50MP + 8MP", battery: "5,500 mAh",
      colors: [{ n: "Graphite", h: "#33353a" }, { n: "Ice Blue", h: "#a9c5d8" }, { n: "Sand", h: "#cdb79b" }],
      stock: 15, badge: null, hot: false, pop: 64 },
    { id: "mate80p", brand: "HUAWEI", name: "Mate 80 Pro", storage: "512GB", price: 42900, oldPrice: null,
      screen: '6.8" LTPO OLED', chip: "Kirin 9030", camera: "50MP XMAGE x3", battery: "5,600 mAh",
      colors: [{ n: "Black", h: "#26272b" }, { n: "Silver", h: "#d2d3d6" }, { n: "Green", h: "#5f7d6c" }],
      stock: 5, badge: "XMAGE", hot: false, pop: 66 },
    { id: "pura80u", brand: "HUAWEI", name: "Pura 80 Ultra", storage: "512GB", price: 45900, oldPrice: 48900,
      screen: '6.8" LTPO OLED', chip: "Kirin 9020", camera: "50MP + 40MP + 50MP", battery: "5,200 mAh",
      colors: [{ n: "Ceramic White", h: "#e9e6df" }, { n: "Obsidian Black", h: "#232428" }, { n: "Gold", h: "#c9ad7d" }],
      stock: 3, badge: "กล้องระดับโปร", hot: true, pop: 73 },
    { id: "gt30p", brand: "Infinix", name: "Infinix GT 30 Pro", storage: "256GB", price: 9990, oldPrice: 10990,
      screen: '6.78" AMOLED 144Hz', chip: "Dimensity 8350", camera: "108MP + 8MP", battery: "5,500 mAh",
      colors: [{ n: "Cyber Black", h: "#25262b" }, { n: "Blade White", h: "#e6e3dc" }, { n: "Mecha Blue", h: "#4b6f96" }],
      stock: 18, badge: "เกมมิ่งคุ้ม", hot: false, pop: 60 },
    { id: "note50p", brand: "Infinix", name: "Infinix Note 50 Pro", storage: "256GB", price: 7990, oldPrice: null,
      screen: '6.78" AMOLED 120Hz', chip: "Helio G100", camera: "108MP + 2MP", battery: "5,200 mAh",
      colors: [{ n: "Titanium Gray", h: "#7b7c80" }, { n: "Enchanted Purple", h: "#9385b8" }, { n: "Black", h: "#28292d" }],
      stock: 22, badge: null, hot: false, pop: 56 },
    { id: "rm11sp", brand: "RedMagic", name: "RedMagic 11S Pro", storage: "512GB", price: 27900, oldPrice: 29900,
      screen: '6.85" AMOLED 165Hz', chip: "Snapdragon 8 Elite", camera: "50MP + 50MP", battery: "7,000 mAh",
      colors: [{ n: "Dark Knight", h: "#26272c" }, { n: "Silver", h: "#d0d1d4" }, { n: "Transparent", h: "#8e9299" }],
      stock: 6, badge: "เกมมิ่งระดับโปร", hot: true, pop: 68 },
    { id: "honorx9", brand: "HONOR", name: "HONOR X9c", storage: "256GB", price: 9990, oldPrice: 10990,
      screen: '6.78" AMOLED 120Hz', chip: "Snapdragon 6 Gen 3", camera: "108MP + 5MP", battery: "6,600 mAh",
      colors: [{ n: "Titanium Purple", h: "#8d7fae" }, { n: "Jade Green", h: "#7c9a8a" }, { n: "Black", h: "#2a2b2f" }],
      stock: 14, badge: "แบตอึด", hot: false, pop: 58 },
    { id: "pixel10p", brand: "Google", name: "Pixel 10 Pro", storage: "256GB", price: 33900, oldPrice: null,
      screen: '6.8" LTPO OLED', chip: "Tensor G5", camera: "50MP + 48MP + 48MP", battery: "5,000 mAh",
      colors: [{ n: "Obsidian", h: "#24252a" }, { n: "Porcelain", h: "#e8e4dc" }, { n: "Jade", h: "#8fa79a" }],
      stock: 7, badge: null, hot: false, pop: 62 },
  ];

  const SERVICES = [
    { icon: "▣", name: "เปลี่ยนจอแสดงผล", desc: "จอแตก จอเบิร์น ทัชไม่ตอบสนอง", price: "1,500 – 6,900", time: "45–90 นาที" },
    { icon: "▮", name: "เปลี่ยนแบตเตอรี่", desc: "แบตเสื่อม หมดไว เครื่องดับเอง", price: "690 – 2,900", time: "30–60 นาที" },
    { icon: "⚡", name: "ซ่อมพอร์ตชาร์จ", desc: "ชาร์จไม่เข้า ชาร์จช้า สายหลวม", price: "590 – 1,800", time: "45–90 นาที" },
    { icon: "◉", name: "ซ่อมกล้อง", desc: "กล้องเบลอ ฝ้า ภาพสั่น ใช้ไม่ได้", price: "890 – 3,500", time: "1–2 ชั่วโมง" },
    { icon: "◈", name: "ซ่อมลำโพง / ไมค์", desc: "เสียงไม่ชัด คุยแล้วอีกฝ่ายไม่ได้ยิน", price: "590 – 1,500", time: "45–90 นาที" },
    { icon: "↺", name: "ซอฟต์แวร์ / ปลดล็อก", desc: "เครื่องค้าง รีสตาร์ทวน ติดรหัส", price: "500 – 1,200", time: "1–3 ชั่วโมง" },
  ];

  const DEFAULT_ISSUES = [
    { id: "screen", label: "จอแตก / จอเสีย / ทัชไม่ทำงาน", min: 1500, max: 6900 },
    { id: "battery", label: "แบตเสื่อม / หมดไว / เครื่องดับเอง", min: 690, max: 2900 },
    { id: "charge", label: "ชาร์จไม่เข้า / พอร์ตชาร์จเสีย", min: 590, max: 1800 },
    { id: "camera", label: "กล้องเสีย / ภาพเบลอ / ฝ้ากล้อง", min: 890, max: 3500 },
    { id: "speaker", label: "ลำโพง / ไมค์ / สายสนทนาเสีย", min: 590, max: 1500 },
    { id: "software", label: "เครื่องค้าง / รีสตาร์ทวน / ติดรหัส", min: 500, max: 1200 },
    { id: "water", label: "ตกน้ำ / มีน้ำเข้าเครื่อง", min: 900, max: 4500 },
    { id: "other", label: "อื่น ๆ (ให้ช่างตรวจก่อน)", min: 0, max: 0 },
  ];

  const STATUS = ["รอรับเครื่อง", "กำลังซ่อม", "เสร็จแล้ว", "ยกเลิก"];
  const SLOTS = ["10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"];
  const SLOT_CAP = 3;
  const ADMIN_PIN = "1234";
  const MAX_DISCOUNT = 70; // percent — used phone price cannot drop more than 70% of reference price

  /* ---------------- state ---------------- */
  let cart = load(K.cart, {});
  let bookings = load(K.bookings, []);
  let orders = load(K.orders, []);
  let stockMap = load(K.stock, {});
  let priceMap = load(K.prices, {});
  let issues = load(K.issues, null) || DEFAULT_ISSUES.map((i) => ({ ...i }));
  let used = load(K.used, []);
  let filterBrand = "all";
  let usedBrand = "all";
  let searchTerm = "";
  let usedTerm = "";
  let sortBy = "popular";
  let detailQty = 1;
  let detailColor = 0;
  let detailSlide = 0;
  let lastTicket = "";
  let adminTab = "queue";
  let pendingUsedImage = "";

  const findPhone = (id) => PHONES.find((p) => p.id === id);
  const findUsed = (id) => used.find((u) => u.id === id);
  const priceOf = (id) => {
    const p = findPhone(id);
    if (!p) return 0;
    return Object.prototype.hasOwnProperty.call(priceMap, id) ? Number(priceMap[id]) : p.price;
  };
  const oldPriceOf = (id) => {
    const p = findPhone(id);
    if (!p) return null;
    const k = id + ":old";
    return Object.prototype.hasOwnProperty.call(priceMap, k) ? Number(priceMap[k]) : p.oldPrice;
  };
  const stockOf = (p) => (Object.prototype.hasOwnProperty.call(stockMap, p.id) ? stockMap[p.id] : p.stock);
  const setStock = (id, value) => { stockMap[id] = Math.max(0, value); save(K.stock, stockMap); };

  /* ---------------- colour + inline SVG ---------------- */
  function shade(hex, f) {
    const n = parseInt(hex.slice(1), 16);
    const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
    const r = clamp(((n >> 16) & 255) * f);
    const g = clamp(((n >> 8) & 255) * f);
    const b = clamp((n & 255) * f);
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }

  const NAMED_COLORS = {
    black: "#26272b", midnight: "#2c3038", gray: "#77787c", grey: "#77787c", silver: "#d2d4d8",
    white: "#e9e6df", gold: "#c9ad7d", blue: "#3f5f86", green: "#5f7d6c", red: "#a8433f",
    purple: "#8d7fae", pink: "#d9b3b6", orange: "#c2643a", titanium: "#8e8b86", natural: "#9c9487",
  };
  function colorHex(name) {
    const s = String(name || "").toLowerCase();
    for (const k of Object.keys(NAMED_COLORS)) if (s.includes(k)) return NAMED_COLORS[k];
    let h = 0;
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 360;
    return `hsl(${h} 18% 52%)`;
  }

  const VIEWS = [
    { key: "front", label: "ด้านหน้า" },
    { key: "back", label: "ด้านหลัง" },
    { key: "side", label: "ด้านข้าง" },
  ];

  let svgSeq = 0;
  /* Inline SVG element (not a data URI) so images render even in in-app browsers */
  function phoneSVG(p, ci = 0, view = 0, size = "lg") {
    const col = p.colors[ci] || p.colors[0];
    const c1 = col.h, c2 = shade(c1, 0.55), c3 = shade(c1, 1.25);
    const uid = "ph" + ++svgSeq;
    const defs =
      `<defs>` +
      `<linearGradient id="${uid}s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>` +
      `<linearGradient id="${uid}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a8f9c"/><stop offset="1" stop-color="#14161c"/></linearGradient>` +
      `<linearGradient id="${uid}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c3}"/><stop offset="1" stop-color="${c1}"/></linearGradient>` +
      `</defs>`;
    let body;
    if (view === 1) {
      body =
        `<rect x="26" y="8" width="148" height="324" rx="30" fill="url(#${uid}b)"/>` +
        `<rect x="34" y="16" width="132" height="308" rx="24" fill="url(#${uid}g)"/>` +
        `<rect x="46" y="34" width="80" height="80" rx="22" fill="#0a0b10" opacity="0.5"/>` +
        `<circle cx="68" cy="56" r="13" fill="#101319" stroke="#8f95a3" stroke-width="2"/>` +
        `<circle cx="101" cy="56" r="11" fill="#101319" stroke="#8f95a3" stroke-width="2"/>` +
        `<circle cx="68" cy="89" r="11" fill="#101319" stroke="#8f95a3" stroke-width="2"/>` +
        `<circle cx="101" cy="90" r="6" fill="#f0d79a" opacity="0.95"/>` +
        `<rect x="46" y="150" width="108" height="120" rx="16" fill="#ffffff" opacity="0.05"/>`;
    } else if (view === 2) {
      body =
        `<rect x="64" y="8" width="72" height="324" rx="26" fill="url(#${uid}b)"/>` +
        `<rect x="72" y="16" width="56" height="308" rx="20" fill="url(#${uid}s)"/>` +
        `<rect x="64" y="72" width="7" height="26" rx="3.5" fill="#4a4f5c"/>` +
        `<rect x="64" y="112" width="7" height="42" rx="3.5" fill="#4a4f5c"/>` +
        `<rect x="64" y="168" width="7" height="42" rx="3.5" fill="#4a4f5c"/>` +
        `<rect x="129" y="104" width="7" height="58" rx="3.5" fill="#4a4f5c"/>` +
        `<rect x="80" y="272" width="40" height="6" rx="3" fill="#ffffff" opacity="0.16"/>`;
    } else {
      body =
        `<rect x="26" y="8" width="148" height="324" rx="30" fill="url(#${uid}b)"/>` +
        `<rect x="34" y="16" width="132" height="308" rx="24" fill="url(#${uid}s)"/>` +
        `<circle cx="100" cy="150" r="48" fill="#ffffff" opacity="0.07"/>` +
        `<rect x="80" y="22" width="40" height="9" rx="5" fill="#0a0b10" opacity="0.8"/>` +
        `<rect x="40" y="240" width="120" height="80" rx="18" fill="#ffffff" opacity="0.05"/>`;
    }
    return `<svg class="phone-svg ${size}" viewBox="0 0 200 340" role="img" aria-label="${esc(p.name)} ${esc(col.n)} ${VIEWS[view].label}">${defs}${body}</svg>`;
  }

  function usedSVG(u, size = "card") {
    const fake = { name: u.name, colors: [{ n: u.color || "Graphite", h: colorHex(u.color) }] };
    return phoneSVG(fake, 0, 0, size);
  }
  const usedThumb = (u, size = "card") =>
    u.images && u.images[0]
      ? `<img class="used-img ${size}" src="${esc(u.images[0])}" alt="${esc(u.name)}" loading="lazy" />`
      : usedSVG(u, size);

  /* cart keys: "productId#colorIndex" for new, "u:<id>" for used */
  const cartKey = (id, ci = 0) => `${id}#${ci}`;
  const parseKey = (key) => {
    const [id, ci] = String(key).split("#");
    return { id, ci: Number(ci || 0) };
  };
  const isUsedKey = (key) => String(key).startsWith("u:");

  function lineOf(key) {
    if (isUsedKey(key)) {
      const u = findUsed(key.slice(2));
      if (!u) return null;
      return { key, kind: "used", name: u.name, sub: `มือสอง เกรด ${u.grade} • ${u.storage || ""}`, color: u.color, price: u.price, img: usedThumb(u, "thumb"), max: 1 };
    }
    const { id, ci } = parseKey(key);
    const p = findPhone(id);
    if (!p) return null;
    const color = p.colors[ci] || p.colors[0];
    return { key, kind: "new", name: p.name, sub: `${p.storage} • สี${color.n}`, color: color.n, price: priceOf(id), img: phoneSVG(p, ci, 0, "thumb"), max: stockOf(p) };
  }

  /* ---------------- toast ---------------- */
  let toastTimer;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  /* ---------------- seed demo ---------------- */
  function seedUsed() {
    if (load(K.usedSeed, false)) return;
    const items = [
      { id: "u-ip15pm", brand: "Apple", name: "iPhone 15 Pro Max", storage: "256GB", color: "Natural Titanium", grade: "A",
        battery: 92, price: 29900, oldPrice: 42900, defects: ["รอยขนแมวบางที่ขอบเครื่อง"], history: "ใช้งาน 8 เดือน เปลี่ยนแบตศูนย์ 1 ครั้ง", images: [] },
      { id: "u-s24u", brand: "Samsung", name: "Galaxy S24 Ultra", storage: "512GB", color: "Titanium Gray", grade: "B",
        battery: 88, price: 25900, oldPrice: 39900, defects: ["รอยเล็กที่มุมขวาล่าง", "ฝาหลังมีรอยขีด"], history: "ใช้งาน 1 ปี ไม่เคยซ่อม", images: [] },
      { id: "u-ip13", brand: "Apple", name: "iPhone 13", storage: "128GB", color: "Blue", grade: "B",
        battery: 84, price: 12900, oldPrice: 18900, defects: ["จอมีรอยขนแมวเล็กน้อย"], history: "ใช้งาน 2 ปี แบตเดิม", images: [] },
      { id: "u-xiaomi14", brand: "Xiaomi", name: "Xiaomi 14", storage: "256GB", color: "Black", grade: "A",
        battery: 95, price: 15900, oldPrice: 24900, defects: [], history: "ใช้งาน 6 เดือน ประกันเหลือ 6 เดือน", images: [] },
      { id: "u-findx7", brand: "OPPO", name: "Find X7", storage: "256GB", color: "Green", grade: "C",
        battery: 79, price: 11900, oldPrice: 22900, defects: ["กรอบเครื่องมีรอยบุบเล็ก", "จอมีรอยลึกที่มุมซ้าย"], history: "ใช้งาน 1 ปี 6 เดือน เปลี่ยนจอมาแล้ว", images: [] },
      { id: "u-pixel8p", brand: "Google", name: "Pixel 8 Pro", storage: "128GB", color: "Obsidian", grade: "A",
        battery: 90, price: 17900, oldPrice: 27900, defects: ["ไม่มีตำหนิที่มองเห็น"], history: "ใช้งาน 10 เดือน กล่องครบ", images: [] },
    ].map((u) => ({ ...u, sold: false, createdAt: Date.now() }));
    used = items;
    save(K.used, used);
    save(K.usedSeed, true);
  }

  function seed() {
    seedUsed();
    if (load(K.seeded, false)) return;
    const d = today();
    const demo = [
      ["คุณสมหญิง", "0812345678", "iPhone 13", "screen", "10:00", 2],
      ["คุณกิตติ", "0898765432", "Galaxy S24 Ultra", "battery", "11:00", 1],
      ["คุณปรีชา", "0861112222", "iPhone 15 Pro", "camera", "13:00", 1],
      ["คุณมาลี", "0823334444", "Xiaomi 14", "charge", "14:00", 0],
      ["คุณธนกร", "0845556666", "OPPO Reno 8", "speaker", "16:00", 0],
    ];
    bookings = demo.map(([name, phone, model, issueId, slot, status], i) => {
      const issue = issues.find((x) => x.id === issueId) || issues[0];
      return {
        id: "demo-" + i,
        ticket: `RP-${d.replace(/-/g, "").slice(2)}-${pad(1000 + i * 137, 4)}`,
        queueNo: `A-${pad(i + 1, 3)}`,
        name, phone, model,
        issue: issueId, note: "",
        priceMin: issue.min, priceMax: issue.max,
        date: d, slot, status, demo: true,
        createdAt: Date.now() - (5 - i) * 3600000,
      };
    });
    orders = [{
      code: "ORD-10000001",
      name: "คุณอรุณี",
      phone: "0812223333",
      address: "ตัวอย่างที่อยู่ กรุงเทพฯ",
      items: [{ id: "ip13", name: "iPhone 13", color: "Blue", qty: 1, price: 18900, kind: "new" }],
      total: 18900,
      createdAt: new Date(Date.now() - 86400000).toISOString(),
    }];
    save(K.bookings, bookings);
    save(K.orders, orders);
    save(K.seeded, true);
  }

  /* ---------------- router ---------------- */
  const PAGES = ["home", "shop", "used", "product", "useddetail", "cart", "checkout", "booking", "track", "contact", "issue", "admin"];

  function route() {
    const raw = (location.hash || "#home").replace("#", "");
    const [page, param] = raw.split("/");
    const view = PAGES.includes(page) ? page : "home";

    PAGES.forEach((p) => {
      const el = $("#view-" + p);
      if (el) el.hidden = p !== view;
    });

    $$("#nav a").forEach((a) => {
      const target = a.getAttribute("href").replace("#", "");
      const active = target === view || (target === "shop" && view === "product") || (target === "used" && view === "useddetail");
      a.classList.toggle("active", active);
    });

    if (view === "home") renderHome();
    if (view === "shop") { renderBrands(); renderShop(); }
    if (view === "used") { renderUsedChips(); renderUsed(); }
    if (view === "product") renderDetail(param);
    if (view === "useddetail") renderUsedDetail(param);
    if (view === "cart") renderCart();
    if (view === "checkout") renderCheckout();
    if (view === "booking") resetBooking();
    if (view === "track") renderTrack();
    if (view === "admin") renderAdmin();

    window.scrollTo(0, 0);
  }

  /* ---------------- cards ---------------- */
  function card(p) {
    const st = stockOf(p);
    const price = priceOf(p.id);
    const oldPrice = oldPriceOf(p.id);
    return `<article class="product">
      <div class="product-media">
        ${p.badge ? `<span class="tag ${p.hot ? "hot" : ""}">${esc(p.badge)}</span>` : ""}
        <a href="#product/${p.id}" aria-label="ดู ${esc(p.name)}">${phoneSVG(p, 0, 0, "card")}</a>
      </div>
      <div class="product-body">
        <span class="product-brand">${esc(p.brand)}</span>
        <h3 class="product-name"><a href="#product/${p.id}">${esc(p.name)}</a></h3>
        <p class="product-spec">${esc(p.storage)} • ${esc(p.screen)}</p>
        <div class="card-colors">${p.colors.map((c) => `<span style="background:${c.h}" title="${esc(c.n)}"></span>`).join("")}<em>${p.colors.length} สี</em></div>
        ${st <= 5 && st > 0 ? `<span class="stock-low">เหลือ ${st} เครื่อง</span>` : ""}
        ${st === 0 ? `<span class="stock-low out">สินค้าหมด</span>` : ""}
        <div class="price-row"><strong>${baht(price)}</strong>${oldPrice ? `<s>${baht(oldPrice)}</s>` : ""}</div>
        <button class="btn btn-gold btn-sm" type="button" data-add="${p.id}" ${st === 0 ? "disabled" : ""}>
          ${st === 0 ? "สินค้าหมด" : "เพิ่มลงตะกร้า"}
        </button>
      </div>
    </article>`;
  }

  const discountPct = (u) => {
    if (!u.oldPrice || u.oldPrice <= u.price) return 0;
    return Math.round(((u.oldPrice - u.price) / u.oldPrice) * 100);
  };

  function usedCard(u) {
    const pct = discountPct(u);
    return `<article class="product used-card">
      <div class="product-media">
        <span class="grade grade-${esc(u.grade)}">เกรด ${esc(u.grade)}</span>
        ${pct ? `<span class="tag hot">ลด ${pct}%</span>` : ""}
        <a href="#useddetail/${esc(u.id)}" aria-label="ดู ${esc(u.name)}">${usedThumb(u, "card")}</a>
      </div>
      <div class="product-body">
        <span class="product-brand">${esc(u.brand)} • มือสอง</span>
        <h3 class="product-name"><a href="#useddetail/${esc(u.id)}">${esc(u.name)}</a></h3>
        <p class="product-spec">${esc(u.storage || "-")} • สี${esc(u.color || "-")} • แบต ${esc(u.battery || "-")}%</p>
        <p class="defect-line">${u.defects && u.defects.length ? "ตำหนิ: " + esc(u.defects.join(", ")) : "สภาพสวย ไม่มีตำหนิเด่น"}</p>
        <div class="price-row"><strong>${baht(u.price)}</strong>${u.oldPrice ? `<s>${baht(u.oldPrice)}</s>` : ""}</div>
        <a class="btn btn-ghost btn-sm" href="#useddetail/${esc(u.id)}">ดูรายละเอียด</a>
      </div>
    </article>`;
  }

  function renderHome() {
    $("#featuredGrid").innerHTML = PHONES.slice(0, 4).map(card).join("");
    $("#homeUsedGrid").innerHTML = used.filter((u) => !u.sold).slice(0, 4).map(usedCard).join("") ||
      `<p class="empty">ยังไม่มีเครื่องมือสอง</p>`;
    $("#serviceGrid").innerHTML = SERVICES.map(
      (s) => `<article class="service">
        <span class="service-icon" aria-hidden="true">${s.icon}</span>
        <h3>${s.name}</h3><p>${s.desc}</p>
        <div class="service-meta"><span class="service-price">${s.price} ฿</span><span class="service-time">${s.time}</span></div>
      </article>`
    ).join("");
    const hero = $("#heroPhone");
    if (hero) hero.innerHTML = phoneSVG(PHONES[0], 0, 0, "hero");
  }

  function renderBrands() {
    const brands = ["all", ...new Set(PHONES.map((p) => p.brand))];
    $("#brandChips").innerHTML = brands
      .map((b) => `<button class="chip ${b === filterBrand ? "active" : ""}" type="button" data-brand="${esc(b)}">${b === "all" ? "ทั้งหมด" : esc(b)}</button>`)
      .join("");
  }

  function renderUsedChips() {
    const brands = ["all", ...new Set(used.filter((u) => !u.sold).map((u) => u.brand))];
    $("#usedChips").innerHTML = brands
      .map((b) => `<button class="chip ${b === usedBrand ? "active" : ""}" type="button" data-ubrand="${esc(b)}">${b === "all" ? "ทั้งหมด" : esc(b)}</button>`)
      .join("");
  }

  function renderShop() {
    let list = PHONES.filter((p) => {
      const okBrand = filterBrand === "all" || p.brand === filterBrand;
      const q = searchTerm.trim().toLowerCase();
      return okBrand && (!q || (p.name + " " + p.brand).toLowerCase().includes(q));
    });
    if (sortBy === "low") list = list.slice().sort((a, b) => priceOf(a.id) - priceOf(b.id));
    else if (sortBy === "high") list = list.slice().sort((a, b) => priceOf(b.id) - priceOf(a.id));
    else list = list.slice().sort((a, b) => b.pop - a.pop);
    $("#productGrid").innerHTML = list.map(card).join("");
    $("#shopEmpty").hidden = list.length > 0;
  }

  function renderUsed() {
    const q = usedTerm.trim().toLowerCase();
    const list = used
      .filter((u) => !u.sold)
      .filter((u) => usedBrand === "all" || u.brand === usedBrand)
      .filter((u) => !q || (u.name + " " + u.brand).toLowerCase().includes(q))
      .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    $("#usedGrid").innerHTML = list.map(usedCard).join("");
    $("#usedEmpty").hidden = list.length > 0;
  }

  /* ---------------- product detail ---------------- */
  const stockBadge = (st) =>
    st === 0
      ? `<span class="stock-badge out">สินค้าหมด</span>`
      : st <= 3
        ? `<span class="stock-badge low">เหลือน้อย ${st} เครื่อง</span>`
        : `<span class="stock-badge ok">มีสินค้า ${st} เครื่อง</span>`;

  const skuOf = (p, ci) => `SKU: ${p.id.toUpperCase()}-${String(ci + 1).padStart(2, "0")}`;

  function gallerySlides(p, ci) {
    return VIEWS.map(
      (v, i) => `<div class="gallery-slide">${phoneSVG(p, ci, i, "lg")}</div>`
    ).join("");
  }

  function galleryDots(active = 0) {
    return VIEWS.map(
      (v, i) => `<button type="button" class="dot ${i === active ? "active" : ""}" data-slide="${i}" aria-label="${v.label}"></button>`
    ).join("");
  }

  function renderDetail(id) {
    const p = findPhone(id);
    const box = $("#productDetail");
    if (!p) {
      box.innerHTML = `<div class="empty">ไม่พบสินค้า <a class="link" href="#shop">กลับไปหน้าร้าน</a></div>`;
      return;
    }
    detailQty = 1;
    detailColor = 0;
    detailSlide = 0;
    const st = stockOf(p);
    const price = priceOf(p.id);
    const oldPrice = oldPriceOf(p.id);
    box.innerHTML = `
      <p class="breadcrumb"><a href="#home">หน้าแรก</a> / <a href="#shop">มือหนึ่ง</a> / ${esc(p.name)}</p>
      <div class="detail">
        <div class="detail-media">
          <div class="gallery" id="gallery">
            <div class="gallery-viewport">
              <div class="gallery-track" id="galleryTrack">${gallerySlides(p, 0)}</div>
              <button class="gallery-nav prev" type="button" data-gallery="prev" aria-label="รูปก่อนหน้า">‹</button>
              <button class="gallery-nav next" type="button" data-gallery="next" aria-label="รูปถัดไป">›</button>
            </div>
            <div class="gallery-dots" id="galleryDots">${galleryDots(0)}</div>
          </div>
        </div>
        <div>
          <span class="product-brand">${esc(p.brand)}</span>
          <h1>${esc(p.name)} <span class="h1-sub">${esc(p.storage)}</span></h1>
          <div class="detail-meta"><span>แบรนด์: ${esc(p.brand)}</span><span id="detailSku">${skuOf(p, 0)}</span></div>
          <div class="rating"><span class="stars">★★★★★</span> 4.9 • ${st > 0 ? "พร้อมส่ง" : "สินค้าหมด"}</div>
          <div class="detail-price"><strong>${baht(price)}</strong>${oldPrice ? `<s>${baht(oldPrice)}</s>` : ""}</div>

          <div class="color-pick">
            <p class="color-head">เลือกสี: <strong id="colorName">${esc(p.colors[0].n)}</strong></p>
            <div class="swatches" role="radiogroup" aria-label="เลือกสีเครื่อง">
              ${p.colors.map((c, i) =>
                `<button type="button" class="swatch ${i === 0 ? "selected" : ""}" data-color="${i}" role="radio" aria-checked="${i === 0}" aria-label="${esc(c.n)}" title="${esc(c.n)}"><span class="sw-dot" style="background:${c.h}"></span><span class="sw-name">${esc(c.n)}</span></button>`
              ).join("")}
            </div>
          </div>

          <div class="stock-line">${stockBadge(st)}<span class="sku-note">ราคารวม VAT • ประกันศูนย์ไทย 1 ปี</span></div>

          <table class="spec-table">
            <tr><th>หน้าจอ</th><td>${esc(p.screen)}</td></tr>
            <tr><th>ชิปเซ็ต</th><td>${esc(p.chip)}</td></tr>
            <tr><th>กล้องหลัง</th><td>${esc(p.camera)}</td></tr>
            <tr><th>แบตเตอรี่</th><td>${esc(p.battery)}</td></tr>
            <tr><th>ความจุ</th><td>${esc(p.storage)}</td></tr>
          </table>
          <div class="buy-row">
            <div class="qty-box">
              <button type="button" data-qty="-1" aria-label="ลดจำนวน">−</button>
              <span id="detailQty">1</span>
              <button type="button" data-qty="1" aria-label="เพิ่มจำนวน">+</button>
            </div>
            <button class="btn btn-gold" type="button" data-add-detail="${p.id}" ${st === 0 ? "disabled" : ""}>หยิบใส่ตะกร้า</button>
            <button class="btn btn-navy" type="button" data-buy-now="${p.id}" ${st === 0 ? "disabled" : ""}>ซื้อสินค้า</button>
          </div>
          <p class="repair-note"><a class="link" href="#booking">เครื่องมีปัญหา? จองคิวซ่อมฟรี →</a></p>
          <ul class="trust">
            <li>ประกันศูนย์ไทย 1 ปี</li>
            <li>ผ่อน 0% นาน 10 เดือน (ตัวอย่าง)</li>
            <li>ส่งฟรีทั่วประเทศ</li>
            <li>เปลี่ยนเครื่องใหม่ได้ภายใน 7 วันหากพบปัญหา</li>
          </ul>
        </div>
      </div>
      <div class="buy-bar">
        <button class="btn btn-ghost" type="button" data-add-detail="${p.id}" ${st === 0 ? "disabled" : ""}>หยิบใส่ตะกร้า</button>
        <button class="btn btn-gold" type="button" data-buy-now="${p.id}" ${st === 0 ? "disabled" : ""}>ซื้อสินค้า</button>
      </div>`;
  }

  function renderUsedDetail(id) {
    const box = $("#usedDetail");
    const u = findUsed(id);
    if (!u) {
      box.innerHTML = `<div class="empty">ไม่พบเครื่องมือสอง <a class="link" href="#used">กลับไปหน้ามือสอง</a></div>`;
      return;
    }
    const pct = discountPct(u);
    box.innerHTML = `
      <p class="breadcrumb"><a href="#home">หน้าแรก</a> / <a href="#used">มือสอง</a> / ${esc(u.name)}</p>
      <div class="detail">
        <div class="detail-media">
          <div class="used-hero">${usedThumb(u, "lg")}</div>
          ${u.images && u.images.length > 1 ? `<div class="used-gallery">${u.images.map((src, i) => `<img src="${esc(src)}" alt="รูปที่ ${i + 1}" />`).join("")}</div>` : ""}
        </div>
        <div>
          <span class="product-brand">${esc(u.brand)} • CERTIFIED PRE-OWNED</span>
          <h1>${esc(u.name)} <span class="h1-sub">${esc(u.storage || "")}</span></h1>
          <div class="detail-meta">
            <span>เกรด ${esc(u.grade)}</span>
            <span>สี ${esc(u.color || "-")}</span>
            <span>แบต ${esc(u.battery || "-")}%</span>
          </div>
          <div class="detail-price"><strong>${baht(u.price)}</strong>${u.oldPrice ? `<s>${baht(u.oldPrice)}</s>` : ""}${pct ? `<span class="save-pill">ประหยัด ${pct}%</span>` : ""}</div>
          <div class="stock-line">${u.sold ? `<span class="stock-badge out">ขายแล้ว</span>` : `<span class="stock-badge ok">พร้อมขาย 1 เครื่อง</span>`}<span class="sku-note">รับประกัน 30 วัน • ตรวจสภาพ 32 จุด</span></div>

          <div class="used-panel">
            <h4>ตำหนิ / สภาพเครื่อง</h4>
            ${u.defects && u.defects.length ? `<ul class="defect-list">${u.defects.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>` : `<p class="ok-line">ไม่มีตำหนิที่มองเห็นได้</p>`}
            <h4>ประวัติการใช้งาน</h4>
            <p>${esc(u.history || "ไม่ระบุ")}</p>
          </div>

          <div class="buy-row">
            <button class="btn btn-gold" type="button" data-add-used="${esc(u.id)}" ${u.sold ? "disabled" : ""}>${u.sold ? "ขายแล้ว" : "หยิบใส่ตะกร้า"}</button>
            <a class="btn btn-ghost" href="tel:0987512399">สอบถามเพิ่มเติม</a>
          </div>
          <ul class="trust">
            <li>ตรวจสภาพและทดสอบทุกฟังก์ชันก่อนส่งมอบ</li>
            <li>แจ้งตำหนิตรงตามจริงทุกจุด</li>
            <li>รับประกัน 30 วัน (ไม่รวมตกหล่น/น้ำเข้า)</li>
          </ul>
        </div>
      </div>`;
  }

  function changeDetailQty(delta) {
    const p = findPhone((location.hash.split("/")[1] || "").trim());
    const max = p ? stockOf(p) : 1;
    detailQty = Math.min(Math.max(1, detailQty + delta), Math.max(1, max));
    const el = $("#detailQty");
    if (el) el.textContent = detailQty;
  }

  function setSlide(i) {
    const total = VIEWS.length;
    detailSlide = ((i % total) + total) % total;
    const track = $("#galleryTrack");
    if (track) track.style.transform = `translateX(-${detailSlide * 100}%)`;
    $$("#galleryDots .dot").forEach((d, idx) => d.classList.toggle("active", idx === detailSlide));
  }

  function pickColor(i) {
    const p = findPhone((location.hash.split("/")[1] || "").trim());
    if (!p || !p.colors[i]) return;
    detailColor = i;
    detailSlide = 0;
    const track = $("#galleryTrack");
    if (track) {
      track.innerHTML = gallerySlides(p, i);
      track.style.transform = "translateX(0)";
    }
    const dots = $("#galleryDots");
    if (dots) dots.innerHTML = galleryDots(0);
    const label = $(".color-head strong");
    if (label) label.textContent = p.colors[i].n;
    const sku = $("#detailSku");
    if (sku) sku.textContent = skuOf(p, i);
    $$("#productDetail .swatch").forEach((b, idx) => {
      b.classList.toggle("selected", idx === i);
      b.setAttribute("aria-checked", String(idx === i));
    });
  }

  function buyNow(id) {
    if (!addToCart(id, detailQty, detailColor)) return;
    location.hash = "#checkout";
  }

  /* ---------------- cart ---------------- */
  const cartCount = () => Object.values(cart).reduce((a, b) => a + b, 0);
  const cartTotal = () =>
    Object.entries(cart).reduce((sum, [key, q]) => {
      const l = lineOf(key);
      return sum + (l ? l.price * q : 0);
    }, 0);

  function syncCartBadge() {
    $("#cartCount").textContent = cartCount();
  }

  function addToCart(id, qty = 1, ci = 0) {
    const p = findPhone(id);
    if (!p) return false;
    const st = stockOf(p);
    const key = cartKey(id, ci);
    const inCart = cart[key] || 0;
    if (inCart + qty > st) {
      toast(st === 0 ? "สินค้าหมด" : `เหลือสินค้า ${st} เครื่อง`);
      return false;
    }
    cart[key] = inCart + qty;
    save(K.cart, cart);
    syncCartBadge();
    const color = p.colors[ci] || p.colors[0];
    toast(`เพิ่มลงตะกร้าแล้ว • ${p.name} • ${color.n}`);
    return true;
  }

  function addUsedToCart(id) {
    const u = findUsed(id);
    if (!u || u.sold) return toast("เครื่องนี้ขายแล้ว");
    const key = "u:" + id;
    cart[key] = 1;
    save(K.cart, cart);
    syncCartBadge();
    toast(`เพิ่มลงตะกร้าแล้ว • ${u.name} • มือสอง`);
  }

  function setQty(key, qty) {
    const l = lineOf(key);
    if (!l) return;
    if (qty <= 0) delete cart[key];
    else cart[key] = Math.min(qty, Math.max(1, l.max));
    save(K.cart, cart);
    syncCartBadge();
    renderCart();
  }

  function renderCart() {
    const box = $("#cartList");
    const entries = Object.entries(cart).filter(([key]) => lineOf(key));
    if (!entries.length) {
      box.innerHTML = `<div class="cart-empty"><p>ยังไม่มีสินค้าในตะกร้า</p><a class="btn btn-gold" href="#shop">เลือกซื้อมือถือ</a></div>`;
    } else {
      box.innerHTML = entries
        .map(([key, qty]) => {
          const l = lineOf(key);
          return `<div class="cart-row">
            <div class="cart-thumb">${l.img}</div>
            <div class="cart-mid">
              <h4>${esc(l.name)}</h4>
              <span class="meta">${esc(l.sub)} • ${baht(l.price)} / เครื่อง</span>
              <div class="qty-box">
                <button type="button" data-cart-dec="${esc(key)}" aria-label="ลดจำนวน">−</button>
                <span>${qty}</span>
                <button type="button" data-cart-inc="${esc(key)}" aria-label="เพิ่มจำนวน">+</button>
              </div>
            </div>
            <span class="line-total">${baht(l.price * qty)}</span>
            <button class="del" type="button" data-cart-del="${esc(key)}">ลบ</button>
          </div>`;
        })
        .join("");
    }
    const total = cartTotal();
    $("#sumSubtotal").textContent = baht(total);
    $("#sumTotal").textContent = baht(total);
    syncCartBadge();
  }

  /* ---------------- checkout ---------------- */
  function renderCheckout() {
    const entries = Object.entries(cart).filter(([key]) => lineOf(key));
    if (!entries.length) {
      $("#checkoutLayout").hidden = true;
      $("#orderSuccess").hidden = false;
      $("#orderSuccess").innerHTML = `<p class="big">◈</p><h2>ยังไม่มีสินค้าให้ชำระเงิน</h2>
        <p class="muted">เลือกมือถือที่ต้องการก่อนดำเนินการต่อ</p>
        <a class="btn btn-gold" href="#shop">เลือกซื้อมือถือ</a>`;
      return;
    }
    $("#checkoutLayout").hidden = false;
    $("#orderSuccess").hidden = true;
    $("#checkoutItems").innerHTML = entries
      .map(([key, q]) => {
        const l = lineOf(key);
        return `<div class="co-item"><span>${esc(l.name)} • ${esc(l.sub)} × ${q}</span><strong>${baht(l.price * q)}</strong></div>`;
      })
      .join("");
    $("#checkoutTotal").textContent = baht(cartTotal());
  }

  function submitCheckout(e) {
    e.preventDefault();
    const name = $("#coName").value.trim();
    const phone = $("#coPhone").value.trim();
    const address = $("#coAddr").value.trim();
    const note = $("#coNote").value.trim();
    const agree = $("#coAgree").checked;
    const err = $("#coError");
    const fail = (msg) => { err.textContent = msg; err.hidden = false; };

    if (name.length < 2) return fail("กรุณากรอกชื่อ-นามสกุลให้ครบถ้วน");
    if (!/^0\d{8,9}$/.test(phone)) return fail("เบอร์โทรไม่ถูกต้อง ต้องเป็น 9–10 หลักและเริ่มต้นด้วย 0");
    if (address.length < 10) return fail("กรุณากรอกที่อยู่จัดส่งให้ครบถ้วน");
    if (!agree) return fail("กรุณายอมรับเงื่อนไขก่อนยืนยันคำสั่งซื้อ");
    if (!Object.keys(cart).length) return fail("ตะกร้าว่าง ไม่สามารถสั่งซื้อได้");

    err.hidden = true;
    const items = Object.entries(cart).map(([key, q]) => {
      const l = lineOf(key);
      return { id: key, name: l.name, color: l.color, qty: q, price: l.price, kind: l.kind };
    });
    const order = {
      code: "ORD-" + Date.now().toString().slice(-8),
      name, phone, address, note, items,
      total: cartTotal(),
      createdAt: new Date().toISOString(),
    };
    Object.entries(cart).forEach(([key, q]) => {
      if (isUsedKey(key)) {
        const u = findUsed(key.slice(2));
        if (u) u.sold = true;
      } else {
        const { id } = parseKey(key);
        const p = findPhone(id);
        if (p) setStock(id, stockOf(p) - q);
      }
    });
    save(K.used, used);
    orders.push(order);
    save(K.orders, orders);
    cart = {};
    save(K.cart, cart);
    syncCartBadge();

    $("#checkoutForm").reset();
    $("#checkoutLayout").hidden = true;
    const box = $("#orderSuccess");
    box.hidden = false;
    box.innerHTML = `
      <p class="big">✓</p>
      <h2>สั่งซื้อสำเร็จ</h2>
      <p class="muted">เลขที่คำสั่งซื้อ</p>
      <p class="code">${esc(order.code)}</p>
      <div class="rows">
        <div><span>ผู้รับ</span><strong>${esc(name)} • ${esc(phone)}</strong></div>
        <div><span>ที่อยู่</span><strong class="right">${esc(address)}</strong></div>
        <div><span>รายการ</span><strong>${items.reduce((a, b) => a + b.qty, 0)} ชิ้น</strong></div>
        <div><span>ยอดชำระ</span><strong>${baht(order.total)}</strong></div>
        <div><span>สถานะ</span><strong>รอดำเนินการจัดส่ง</strong></div>
      </div>
      <p class="note">เดโม: ไม่มีการตัดเงินหรือจัดส่งจริง ข้อมูลคำสั่งซื้อถูกเก็บในเบราว์เซอร์นี้</p>
      <div class="success-actions">
        <a class="btn btn-gold" href="#shop">ซื้อสินค้าต่อ</a>
        <a class="btn btn-ghost" href="#admin">ดูในหน้าแอดมิน</a>
      </div>`;
    renderHome();
    renderShop();
    renderUsedChips();
    renderUsed();
    window.scrollTo(0, 0);
  }

  /* ---------------- booking ---------------- */
  function fillIssueSelect() {
    $("#bkIssue").innerHTML = issues.map((i) => `<option value="${esc(i.id)}">${esc(i.label)}</option>`).join("");
    $("#adminStatus").innerHTML =
      `<option value="all">ทุกสถานะ</option>` + STATUS.map((s, i) => `<option value="${i}">${s}</option>`).join("");
  }

  const issueOf = (id) => issues.find((i) => i.id === id);
  const priceLabel = (issue) =>
    issue && issue.max > 0 ? `${baht(issue.min)} – ${baht(issue.max)}` : "ให้ช่างตรวจและแจ้งราคา";

  function updateEstimate() {
    const issue = issueOf($("#bkIssue").value);
    $("#bkEstimate").textContent = priceLabel(issue);
    $("#cfIssue").textContent = issue ? issue.label.split(" / ")[0] : "-";
    $("#cfPrice").textContent = priceLabel(issue);
  }

  function bookedAt(date, slot) {
    return bookings.filter((b) => b.date === date && b.slot === slot && b.status !== 3).length;
  }

  function fillSlots() {
    const date = $("#bkDate").value || today();
    const sel = $("#bkSlot");
    const prev = sel.value;
    sel.innerHTML = SLOTS.map((s) => {
      const left = SLOT_CAP - bookedAt(date, s);
      return `<option value="${s}" ${left <= 0 ? "disabled" : ""}>${s} – ${pad(+s.split(":")[0] + 1)}:00 น. ${
        left <= 0 ? "(เต็ม)" : `(เหลือ ${left} คิว)`
      }</option>`;
    }).join("");
    if (prev && bookedAt(date, prev) < SLOT_CAP) sel.value = prev;
  }

  function showStep(n) {
    $$(".step-panel").forEach((p) => (p.hidden = Number(p.dataset.step) !== n));
    $$("#wizardSteps li").forEach((li, i) => {
      li.classList.toggle("active", i === n - 1);
      li.classList.toggle("done", i < n - 1);
    });
  }

  function bookingNext() {
    const model = $("#bkModel").value.trim();
    if (model.length < 2) return showErr("bkError1", "กรุณาระบุรุ่นเครื่อง เช่น iPhone 17");
    $("#bkError1").hidden = true;
    updateEstimate();
    fillSlots();
    showStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function showErr(id, msg) {
    const el = $("#" + id);
    el.textContent = msg;
    el.hidden = false;
  }

  function submitBooking(e) {
    e.preventDefault();
    const model = $("#bkModel").value.trim();
    const issue = issueOf($("#bkIssue").value);
    const note = $("#bkNote").value.trim();
    const date = $("#bkDate").value;
    const slot = $("#bkSlot").value;
    const name = $("#bkName").value.trim();
    const phone = $("#bkPhone").value.trim();
    const agree = $("#bkAgree").checked;

    if (!date) return showErr("bkError2", "กรุณาเลือกวันที่นำเครื่องมา");
    if (date < today()) return showErr("bkError2", "ไม่สามารถจองวันในอดีตได้ กรุณาเลือกตั้งแต่วันนี้");
    if (!slot) return showErr("bkError2", "กรุณาเลือกช่วงเวลา");
    if (bookedAt(date, slot) >= SLOT_CAP) return showErr("bkError2", "ช่วงเวลานี้เต็มแล้ว กรุณาเลือกช่วงเวลาอื่น");
    if (name.length < 2) return showErr("bkError2", "กรุณากรอกชื่อ-นามสกุล");
    if (!/^0\d{8,9}$/.test(phone)) return showErr("bkError2", "เบอร์โทรไม่ถูกต้อง ต้องเป็น 9–10 หลักและเริ่มต้นด้วย 0");
    if (!agree) return showErr("bkError2", "กรุณายอมรับราคาประเมินก่อนจองคิว");
    $("#bkError2").hidden = true;

    const sameDay = bookings.filter((b) => b.date === date).length;
    const booking = {
      id: "bk-" + Date.now(),
      ticket: `RP-${date.replace(/-/g, "").slice(2)}-${pad(Math.floor(1000 + Math.random() * 8999), 4)}`,
      queueNo: `A-${pad(sameDay + 1, 3)}`,
      name, phone, model,
      issue: issue ? issue.id : "other",
      note,
      priceMin: issue ? issue.min : 0,
      priceMax: issue ? issue.max : 0,
      date, slot, status: 0, demo: false,
      createdAt: Date.now(),
    };
    bookings.push(booking);
    save(K.bookings, bookings);
    lastTicket = booking.ticket;

    $("#bookingForm").reset();
    $("#bookingWrap").hidden = true;
    const box = $("#bookingSuccess");
    box.hidden = false;
    box.innerHTML = `
      <p class="big">◇</p>
      <h2>จองคิวสำเร็จ</h2>
      <p class="muted">หมายเลขคิวของคุณ</p>
      <p class="code">${esc(booking.queueNo)}</p>
      <div class="rows">
        <div><span>รหัสติดตามงาน</span><strong>${esc(booking.ticket)}</strong></div>
        <div><span>นัดหมาย</span><strong>${thDate(date)} เวลา ${esc(slot)} น.</strong></div>
        <div><span>เครื่อง / อาการ</span><strong>${esc(model)} • ${esc(issue ? issue.label.split(" / ")[0] : "-")}</strong></div>
        <div><span>ราคาประเมิน</span><strong>${priceLabel(issue)}</strong></div>
        <div><span>ผู้ติดต่อ</span><strong>${esc(name)} • ${esc(phone)}</strong></div>
      </div>
      <p class="note">กรุณานำรหัสคิวนี้มาแสดงที่เคาน์เตอร์ก่อนเวลานัด 10 นาที</p>
      <div class="success-actions">
        <button class="btn btn-gold" type="button" id="goTrack">ติดตามสถานะคิว</button>
        <button class="btn btn-ghost" type="button" id="bookAgain">จองคิวอีกครั้ง</button>
      </div>`;
    window.scrollTo(0, 0);
  }

  function resetBooking() {
    $("#bookingSuccess").hidden = true;
    $("#bookingWrap").hidden = false;
    $("#bookingForm").reset();
    showStep(1);
    $("#bkDate").value = today();
    fillSlots();
    updateEstimate();
  }

  /* ---------------- track ---------------- */
  let trackQuery = "";

  function findBooking(q) {
    const norm = q.replace(/[\s-]/g, "").toLowerCase();
    return bookings
      .filter((b) => b.ticket.replace(/-/g, "").toLowerCase() === norm || b.phone === q.trim())
      .sort((a, b) => b.createdAt - a.createdAt)[0];
  }

  function renderTrack() {
    const box = $("#trackResult");
    const empty = $("#trackEmpty");
    if (!trackQuery) { box.hidden = true; empty.hidden = true; return; }
    const b = findBooking(trackQuery);
    if (!b) { box.hidden = true; empty.hidden = false; return; }
    empty.hidden = true;
    box.hidden = false;
    const issue = issueOf(b.issue);
    const cancelled = b.status === 3;
    box.innerHTML = `<div class="track-card">
      <div class="track-head">
        <div>
          <h3>คิว ${esc(b.queueNo)} • ${esc(b.model)}</h3>
          <p class="track-meta">รหัส ${esc(b.ticket)} • นัด ${thDate(b.date)} เวลา ${esc(b.slot)} น.</p>
        </div>
        <span class="pill-status st-${b.status}">${STATUS[b.status]}</span>
      </div>
      ${cancelled ? `<p class="cancelled-note">คิวนี้ถูกยกเลิกแล้ว หากต้องการซ่อมใหม่ กรุณาจองคิวใหม่หรือโทร 098-751-2399</p>` : ""}
      <div class="timeline">
        ${STATUS.slice(0, 3).map((s, i) => {
          const cls = i < b.status ? "done" : i === b.status ? "now" : "";
          return `<div class="tl-step ${cls}">${s}</div>`;
        }).join("")}
      </div>
      <div class="track-info">
        <div><span>อาการที่แจ้ง</span><strong>${esc(issue ? issue.label.split(" / ")[0] : "-")}</strong></div>
        <div><span>ราคาประเมิน</span><strong>${priceLabel(issue)}</strong></div>
        <div><span>ผู้ติดต่อ</span><strong>${esc(b.name)} • ${esc(b.phone)}</strong></div>
      </div>
    </div>`;
  }

  /* ---------------- admin ---------------- */
  const isAdmin = () => sessionStorage.getItem(K.admin) === "1";

  function renderAdmin() {
    const gate = $("#adminGate");
    const panel = $("#adminPanel");
    if (!isAdmin()) {
      gate.hidden = false;
      panel.hidden = true;
      return;
    }
    gate.hidden = true;
    panel.hidden = false;

    $$("#adminTabs [data-atab]").forEach((b) => b.classList.toggle("active", b.dataset.atab === adminTab));
    $$("[data-apane]").forEach((p) => (p.hidden = p.dataset.apane !== adminTab));

    const d = today();
    const todays = bookings.filter((b) => b.date === d);
    $("#adminStats").innerHTML = `
      <div class="stat"><span>คิววันนี้</span><strong>${todays.length}</strong></div>
      <div class="stat gold"><span>รอรับเครื่อง</span><strong>${todays.filter((b) => b.status === 0).length}</strong></div>
      <div class="stat"><span>กำลังซ่อม</span><strong>${todays.filter((b) => b.status === 1).length}</strong></div>
      <div class="stat green"><span>เสร็จแล้ว</span><strong>${todays.filter((b) => b.status === 2).length}</strong></div>`;

    if (!$("#adminDate").value) $("#adminDate").value = d;
    const fDate = $("#adminDate").value;
    const fStatus = $("#adminStatus").value;

    const rows = bookings
      .filter((b) => (!fDate || b.date === fDate) && (fStatus === "all" || String(b.status) === fStatus))
      .sort((a, b) => (a.date + a.slot).localeCompare(b.date + b.slot));

    $("#adminEmpty").hidden = rows.length > 0;
    $("#adminQueue").innerHTML = rows.map((b) => {
      const issue = issueOf(b.issue);
      return `<tr>
        <td class="qno">${esc(b.queueNo)}</td>
        <td>${esc(b.name)}<br /><span class="small muted">${esc(b.phone)}</span></td>
        <td>${esc(b.model)}<br /><span class="small muted">${esc(issue ? issue.label.split(" / ")[0] : "-")}</span></td>
        <td>${esc(b.slot)} น.<br /><span class="small muted">${thDate(b.date)}</span></td>
        <td>${b.priceMax > 0 ? baht(b.priceMin) + "–" + baht(b.priceMax) : "รอประเมิน"}</td>
        <td><span class="pill-status st-${b.status}">${STATUS[b.status]}</span></td>
        <td><div class="status-btns">
          ${STATUS.map((s, i) => `<button type="button" class="${b.status === i ? "on" : ""}" data-status="${esc(b.id)}:${i}">${s}</button>`).join("")}
        </div></td>
      </tr>`;
    }).join("");

    $("#adminOrdersEmpty").hidden = orders.length > 0;
    $("#adminOrders").innerHTML = orders.slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).map((o) => `<tr>
      <td class="qno">${esc(o.code)}</td>
      <td>${esc(o.name)}<br /><span class="small muted">${esc(o.phone)}</span></td>
      <td>${o.items.map((it) => esc(it.name) + (it.color ? " • " + esc(it.color) : "") + " × " + it.qty).join("<br />")}</td>
      <td>${baht(o.total)}</td>
      <td>${thDateTime(o.createdAt)}</td>
    </tr>`).join("");

    renderAdminProducts();
    renderAdminIssues();
    renderAdminUsed();
  }

  function renderAdminProducts() {
    $("#adminProducts").innerHTML = PHONES.map((p) => `<tr>
      <td>${esc(p.name)}</td>
      <td>${esc(p.brand)}</td>
      <td><input class="cell-input" type="number" min="0" step="100" value="${priceOf(p.id)}" data-price="${esc(p.id)}" aria-label="ราคา ${esc(p.name)}" /></td>
      <td><input class="cell-input" type="number" min="0" step="100" value="${oldPriceOf(p.id) || ""}" data-oldprice="${esc(p.id)}" aria-label="ราคาเดิม ${esc(p.name)}" /></td>
      <td><input class="cell-input" type="number" min="0" step="1" value="${stockOf(p)}" data-stock="${esc(p.id)}" aria-label="สต็อก ${esc(p.name)}" /></td>
    </tr>`).join("");
  }

  function renderAdminIssues() {
    $("#adminIssues").innerHTML = issues.map((i) => `<tr>
      <td>${esc(i.label)}</td>
      <td><input class="cell-input" type="number" min="0" step="10" value="${i.min}" data-issue-min="${esc(i.id)}" aria-label="ราคาต่ำสุด ${esc(i.label)}" /></td>
      <td><input class="cell-input" type="number" min="0" step="10" value="${i.max}" data-issue-max="${esc(i.id)}" aria-label="ราคาสูงสุด ${esc(i.label)}" /></td>
      <td><button class="link-btn" type="button" data-issue-del="${esc(i.id)}">ลบ</button></td>
    </tr>`).join("");
  }

  function renderAdminUsed() {
    $("#adminUsedEmpty").hidden = used.length > 0;
    $("#adminUsed").innerHTML = used.map((u) => `<tr>
      <td>${esc(u.name)}<br /><span class="small muted">${esc(u.storage || "")} • ${esc(u.color || "")}</span></td>
      <td>เกรด ${esc(u.grade)}</td>
      <td>${baht(u.price)}${u.oldPrice ? `<br /><span class="small muted"><s>${baht(u.oldPrice)}</s></span>` : ""}</td>
      <td>${u.sold ? `<span class="pill-status st-3">ขายแล้ว</span>` : `<span class="pill-status st-2">พร้อมขาย</span>`}</td>
      <td class="row-actions">
        <button class="btn btn-ghost btn-sm" type="button" data-used-edit="${esc(u.id)}">แก้ไข</button>
        <button class="link-btn" type="button" data-used-sold="${esc(u.id)}">${u.sold ? "คืนสถานะพร้อมขาย" : "ทำเครื่องหมายขายแล้ว"}</button>
        <button class="link-btn" type="button" data-used-del="${esc(u.id)}">ลบ</button>
      </td>
    </tr>`).join("");
  }

  function savePrices() {
    $$("[data-price]").forEach((el) => {
      const v = Math.max(0, Number(el.value) || 0);
      priceMap[el.dataset.price] = v;
    });
    $$("[data-oldprice]").forEach((el) => {
      const id = el.dataset.oldprice;
      const v = Number(el.value);
      if (v > 0) priceMap[id + ":old"] = v;
      else delete priceMap[id + ":old"];
    });
    $$("[data-stock]").forEach((el) => {
      stockMap[el.dataset.stock] = Math.max(0, Math.floor(Number(el.value) || 0));
    });
    save(K.prices, priceMap);
    save(K.stock, stockMap);
    renderShop();
    renderHome();
    toast("บันทึกราคาและสต็อกแล้ว");
  }

  function saveIssues() {
    $$("[data-issue-min]").forEach((el) => {
      const i = issueOf(el.dataset.issueMin);
      if (i) i.min = Math.max(0, Number(el.value) || 0);
    });
    $$("[data-issue-max]").forEach((el) => {
      const i = issueOf(el.dataset.issueMax);
      if (i) i.max = Math.max(0, Number(el.value) || 0);
    });
    save(K.issues, issues);
    fillIssueSelect();
    updateEstimate();
    renderAdminIssues();
    toast("บันทึกราคาซ่อมแล้ว");
  }

  function adminLogin() {
    if ($("#adminPin").value === ADMIN_PIN) {
      sessionStorage.setItem(K.admin, "1");
      $("#adminError").hidden = true;
      $("#adminPin").value = "";
      renderAdmin();
      toast("เข้าสู่โหมดแอดมินแล้ว");
    } else {
      $("#adminError").textContent = "รหัสผ่านไม่ถูกต้อง (เดโม: 1234)";
      $("#adminError").hidden = false;
    }
  }

  function setBookingStatus(id, status) {
    const b = bookings.find((x) => x.id === id);
    if (!b) return;
    b.status = status;
    save(K.bookings, bookings);
    renderAdmin();
    toast(`อัปเดตคิว ${b.queueNo} เป็น "${STATUS[status]}"`);
  }

  /* ---------------- used form ---------------- */
  function resetUsedForm() {
    $("#usedForm").reset();
    $("#uId").value = "";
    pendingUsedImage = "";
    $("#uPreviewWrap").hidden = true;
    $("#uPreview").removeAttribute("src");
    $("#uError").hidden = true;
    $("#uSubmit").textContent = "บันทึกเครื่องมือสอง";
  }

  function fillUsedForm(id) {
    const u = findUsed(id);
    if (!u) return;
    $("#uId").value = u.id;
    $("#uName").value = u.name;
    $("#uBrand").value = u.brand;
    $("#uStorage").value = u.storage || "";
    $("#uColor").value = u.color || "";
    $("#uGrade").value = u.grade;
    $("#uBattery").value = u.battery || "";
    $("#uPrice").value = u.price;
    $("#uOldPrice").value = u.oldPrice || "";
    $("#uDefects").value = (u.defects || []).join(", ");
    $("#uHistory").value = u.history || "";
    pendingUsedImage = (u.images && u.images[0]) || "";
    if (pendingUsedImage) {
      $("#uPreview").src = pendingUsedImage;
      $("#uPreviewWrap").hidden = false;
    } else {
      $("#uPreviewWrap").hidden = true;
    }
    $("#uSubmit").textContent = "อัปเดตเครื่องมือสอง";
    $("#uError").hidden = true;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function submitUsed(e) {
    e.preventDefault();
    const name = $("#uName").value.trim();
    const brand = $("#uBrand").value.trim();
    const price = Number($("#uPrice").value);
    const oldPrice = Number($("#uOldPrice").value) || 0;
    const err = $("#uError");
    const fail = (m) => { err.textContent = m; err.hidden = false; };
    if (name.length < 2) return fail("กรุณากรอกรุ่นเครื่อง");
    if (brand.length < 2) return fail("กรุณากรอกแบรนด์");
    if (!(price > 0)) return fail("กรุณากรอกราคาขายให้ถูกต้อง");
    if (oldPrice && oldPrice < price) return fail("ราคาปกติต้องไม่ต่ำกว่าราคาขาย");
    if (oldPrice && ((oldPrice - price) / oldPrice) * 100 > MAX_DISCOUNT) return fail(`ส่วนลดต้องไม่เกิน ${MAX_DISCOUNT}% ของราคาปกติ`);
    err.hidden = true;

    const id = $("#uId").value || "u-" + Date.now();
    const data = {
      id, name, brand,
      storage: $("#uStorage").value.trim(),
      color: $("#uColor").value.trim(),
      grade: $("#uGrade").value,
      battery: Number($("#uBattery").value) || 0,
      price, oldPrice: oldPrice || null,
      defects: $("#uDefects").value.split(",").map((s) => s.trim()).filter(Boolean).slice(0, 12),
      history: $("#uHistory").value.trim().slice(0, 400),
      images: pendingUsedImage ? [pendingUsedImage] : [],
      sold: false,
      createdAt: Date.now(),
    };
    const idx = used.findIndex((u) => u.id === id);
    if (idx > -1) {
      data.sold = used[idx].sold;
      data.createdAt = used[idx].createdAt;
      used[idx] = data;
    } else {
      used.unshift(data);
    }
    if (!save(K.used, used)) return fail("บันทึกไม่สำเร็จ พื้นที่เก็บเต็ม — ลองใช้รูปเล็กลง");
    resetUsedForm();
    renderAdminUsed();
    renderUsed();
    renderHome();
    toast(idx > -1 ? "อัปเดตเครื่องมือสองแล้ว" : "เพิ่มเครื่องมือสองแล้ว");
  }

  /* ---------------- events ---------------- */
  function bind() {
    window.addEventListener("hashchange", route);

    document.addEventListener("click", (e) => {
      const add = e.target.closest("[data-add]");
      if (add) return addToCart(add.dataset.add, 1);

      const addUsed = e.target.closest("[data-add-used]");
      if (addUsed) return addUsedToCart(addUsed.dataset.addUsed);

      const addDetail = e.target.closest("[data-add-detail]");
      if (addDetail) return addToCart(addDetail.dataset.addDetail, detailQty, detailColor);

      const swatch = e.target.closest("[data-color]");
      if (swatch) return pickColor(Number(swatch.dataset.color));

      const buy = e.target.closest("[data-buy-now]");
      if (buy) return buyNow(buy.dataset.buyNow);

      const gNav = e.target.closest("[data-gallery]");
      if (gNav) return setSlide(detailSlide + (gNav.dataset.gallery === "next" ? 1 : -1));

      const gDot = e.target.closest("#galleryDots [data-slide]");
      if (gDot) return setSlide(Number(gDot.dataset.slide));

      const qtyBtn = e.target.closest("[data-qty]");
      if (qtyBtn) return changeDetailQty(Number(qtyBtn.dataset.qty));

      const brand = e.target.closest("[data-brand]");
      if (brand) {
        filterBrand = brand.dataset.brand;
        renderBrands();
        renderShop();
        return;
      }

      const ubrand = e.target.closest("[data-ubrand]");
      if (ubrand) {
        usedBrand = ubrand.dataset.ubrand;
        renderUsedChips();
        renderUsed();
        return;
      }

      const inc = e.target.closest("[data-cart-inc]");
      if (inc) return setQty(inc.dataset.cartInc, (cart[inc.dataset.cartInc] || 0) + 1);

      const dec = e.target.closest("[data-cart-dec]");
      if (dec) return setQty(dec.dataset.cartDec, (cart[dec.dataset.cartDec] || 0) - 1);

      const del = e.target.closest("[data-cart-del]");
      if (del) return setQty(del.dataset.cartDel, 0);

      const st = e.target.closest("[data-status]");
      if (st) {
        const [id, status] = st.dataset.status.split(":");
        return setBookingStatus(id, Number(status));
      }

      const atab = e.target.closest("[data-atab]");
      if (atab) {
        adminTab = atab.dataset.atab;
        renderAdmin();
        return;
      }

      const issueDel = e.target.closest("[data-issue-del]");
      if (issueDel) {
        issues = issues.filter((i) => i.id !== issueDel.dataset.issueDel);
        save(K.issues, issues);
        fillIssueSelect();
        updateEstimate();
        renderAdminIssues();
        toast("ลบรายการซ่อมแล้ว");
        return;
      }

      const usedEdit = e.target.closest("[data-used-edit]");
      if (usedEdit) return fillUsedForm(usedEdit.dataset.usedEdit);

      const usedSold = e.target.closest("[data-used-sold]");
      if (usedSold) {
        const u = findUsed(usedSold.dataset.usedSold);
        if (!u) return;
        u.sold = !u.sold;
        save(K.used, used);
        renderAdminUsed();
        renderUsedChips();
        renderUsed();
        renderHome();
        toast(u.sold ? `${u.name} — ทำเครื่องหมายขายแล้ว` : `${u.name} — กลับมาพร้อมขาย`);
        return;
      }

      const usedDel = e.target.closest("[data-used-del]");
      if (usedDel) {
        if (!confirm("ลบเครื่องมือสองรายการนี้?")) return;
        used = used.filter((u) => u.id !== usedDel.dataset.usedDel);
        save(K.used, used);
        renderAdminUsed();
        renderUsedChips();
        renderUsed();
        renderHome();
        toast("ลบเครื่องมือสองแล้ว");
        return;
      }

      const goTrack = e.target.closest("#goTrack");
      if (goTrack) {
        trackQuery = lastTicket;
        $("#trackInput").value = lastTicket;
        location.hash = "#track";
        renderTrack();
        return;
      }
      const again = e.target.closest("#bookAgain");
      if (again) return resetBooking();
    });

    document.addEventListener("change", (e) => {
      if (e.target.matches("[data-issue-min],[data-issue-max]")) saveIssues();
    });

    document.addEventListener("keydown", (e) => {
      const group = e.target.closest(".swatches");
      if (!group) return;
      const dir = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key];
      if (!dir) return;
      const btns = $$("#productDetail .swatch");
      const cur = btns.indexOf(e.target);
      if (cur < 0 || !btns.length) return;
      e.preventDefault();
      const next = (cur + dir + btns.length) % btns.length;
      pickColor(next);
      btns[next].focus();
    });

    let galleryTouchX = null;
    document.addEventListener("touchstart", (e) => {
      if (e.target.closest("#gallery")) galleryTouchX = e.touches[0].clientX;
    }, { passive: true });
    document.addEventListener("touchend", (e) => {
      if (galleryTouchX === null) return;
      const dx = (e.changedTouches[0] ? e.changedTouches[0].clientX : galleryTouchX) - galleryTouchX;
      galleryTouchX = null;
      if (Math.abs(dx) < 40) return;
      setSlide(detailSlide + (dx < 0 ? 1 : -1));
    }, { passive: true });

    $("#searchInput").addEventListener("input", (e) => { searchTerm = e.target.value; renderShop(); });
    $("#sortSelect").addEventListener("change", (e) => { sortBy = e.target.value; renderShop(); });
    $("#usedSearch").addEventListener("input", (e) => { usedTerm = e.target.value; renderUsed(); });

    $("#checkoutForm").addEventListener("submit", submitCheckout);

    $("#bkIssue").addEventListener("change", updateEstimate);
    $("#bkDate").addEventListener("change", fillSlots);
    $("#bkNext").addEventListener("click", bookingNext);
    $("#bkBack").addEventListener("click", () => showStep(1));
    $("#bookingForm").addEventListener("submit", submitBooking);

    $("#trackForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const v = $("#trackInput").value.trim();
      if (!v) return toast("กรุณากรอกรหัสตั๋วหรือเบอร์โทร");
      trackQuery = v;
      renderTrack();
    });

    $("#adminLogin").addEventListener("click", adminLogin);
    $("#adminPin").addEventListener("keydown", (e) => { if (e.key === "Enter") adminLogin(); });
    $("#adminLogout").addEventListener("click", () => {
      sessionStorage.removeItem(K.admin);
      renderAdmin();
      toast("ออกจากโหมดแอดมินแล้ว");
    });
    $("#adminDate").addEventListener("change", renderAdmin);
    $("#adminStatus").addEventListener("change", renderAdmin);

    $("#saveAllPrices").addEventListener("click", savePrices);

    $("#addIssueForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const label = $("#newIssueLabel").value.trim();
      const min = Math.max(0, Number($("#newIssueMin").value) || 0);
      const max = Math.max(0, Number($("#newIssueMax").value) || 0);
      const err = $("#issueError");
      if (label.length < 3) { err.textContent = "กรุณากรอกชื่ออาการอย่างน้อย 3 ตัวอักษร"; err.hidden = false; return; }
      if (max < min) { err.textContent = "ราคาสูงสุดต้องไม่ต่ำกว่าราคาต่ำสุด"; err.hidden = false; return; }
      err.hidden = true;
      issues.push({ id: "x" + Date.now(), label, min, max });
      save(K.issues, issues);
      fillIssueSelect();
      updateEstimate();
      renderAdminIssues();
      e.target.reset();
      toast("เพิ่มอาการซ่อมแล้ว");
    });

    $("#usedForm").addEventListener("submit", submitUsed);
    $("#uReset").addEventListener("click", resetUsedForm);
    $("#uImage").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      if (!/^image\//.test(file.type)) { e.target.value = ""; return toast("เลือกไฟล์รูปภาพเท่านั้น"); }
      if (file.size > 8 * 1024 * 1024) { e.target.value = ""; return toast("รูปใหญ่เกิน 8MB กรุณาใช้รูปเล็กลง"); }
      const reader = new FileReader();
      reader.onload = () => {
        const raw = String(reader.result || "");
        const show = (src) => {
          pendingUsedImage = src;
          $("#uPreview").src = src;
          $("#uPreviewWrap").hidden = false;
        };
        const img = new Image();
        img.onload = () => {
          try {
            const max = 900;
            const scale = Math.min(1, max / Math.max(img.width, img.height));
            const w = Math.max(1, Math.round(img.width * scale));
            const h = Math.max(1, Math.round(img.height * scale));
            const cv = document.createElement("canvas");
            cv.width = w; cv.height = h;
            const ctx = cv.getContext("2d");
            ctx.fillStyle = "#0f1016";
            ctx.fillRect(0, 0, w, h);
            ctx.drawImage(img, 0, 0, w, h);
            show(cv.toDataURL("image/jpeg", 0.82));
          } catch {
            show(raw);
          }
        };
        img.onerror = () => show(raw);
        img.src = raw;
      };
      reader.readAsDataURL(file);
    });

    $("#resetDemo").addEventListener("click", () => {
      if (!confirm("ล้างข้อมูลตัวอย่างทั้งหมด (ตะกร้า คิว คำสั่งซื้อ สต็อก ราคา งานซ่อม และมือสอง)?")) return;
      [K.cart, K.bookings, K.orders, K.stock, K.seeded, K.prices, K.issues, K.used, K.usedSeed].forEach((k) => localStorage.removeItem(k));
      cart = {}; bookings = []; orders = []; stockMap = {}; priceMap = {}; used = [];
      issues = DEFAULT_ISSUES.map((i) => ({ ...i }));
      seed();
      fillIssueSelect();
      syncCartBadge();
      renderHome(); renderShop(); renderUsed(); renderUsedChips(); renderAdmin();
      toast("ล้างข้อมูลตัวอย่างแล้ว");
    });
  }

  /* ---------------- init ---------------- */
  function init() {
    seed();
    fillIssueSelect();
    $("#bkDate").value = today();
    $("#bkDate").min = today();
    fillSlots();
    updateEstimate();
    showStep(1);

    renderHome();
    renderBrands();
    renderShop();
    renderUsedChips();
    renderUsed();
    syncCartBadge();
    renderCart();

    const t = new URLSearchParams(location.search).get("t");
    if (t) {
      trackQuery = t;
      $("#trackInput").value = t;
      if (location.hash !== "#track") location.hash = "#track";
    }

    bind();
    route();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
(function () {
  "use strict";
  var DATA = window.I18N_DATA || { phrases: {}, templates: {}, sub: {}, dates: {} };
  var LANGS = ["th", "en", "zh", "zhTW", "ja", "fr", "ru", "vi", "ko", "de"];
  var ATTRS = ["placeholder", "aria-label", "title", "alt"];
  var THAI = /[\u0E00-\u0E7F]/;

  function norm(s) { return String(s).replace(/\s+/g, " ").trim(); }

  var lang = "th";
  try {
    var savedLang = localStorage.getItem("pc2_lang") || localStorage.getItem("lang") || "th";
    if (LANGS.indexOf(savedLang) > -1) lang = savedLang;
  } catch (e) { /* storage unavailable */ }

  var textSrc = new WeakMap();
  var textOut = new WeakMap();
  var attrState = new WeakMap();
  var titleSrc = document.title;

  function lookup(t) {
    var d = DATA.phrases[lang];
    if (d && d[t] !== undefined) return d[t];
    var tp = DATA.templates[lang];
    if (!tp) return null;
    var nums = t.match(/\d[\d,]*/g);
    if (!nums) return null;
    var i = 0;
    var key = t.replace(/\d[\d,]*/g, function () { return "{" + (++i) + "}"; });
    if (tp[key] === undefined) return null;
    return tp[key].replace(/\{(\d+)\}/g, function (m, g) {
      var idx = parseInt(g, 10) - 1;
      return nums[idx] !== undefined ? nums[idx] : m;
    });
  }

  function trDate(t) {
    var D = DATA.dates && DATA.dates[lang];
    if (!D) return null;
    var m = t.match(/^\u0E27\u0E31\u0E19(.+?)\u0E17\u0E35\u0E48 (\d{1,2}) (.+?) (\d{4})(?: \u0E40\u0E27\u0E25\u0E32 (\d{1,2}:\d{2}) \u0E19\.)?$/);
    if (m && D.weekdays[m[1]] && D.monthsFull[m[3]]) {
      var y = parseInt(m[4], 10) - 543;
      var mi = Object.keys(D.monthsFull).indexOf(m[3]);
      var hm = (m[5] || "").split(":");
      var dt = new Date(Date.UTC(y, mi, parseInt(m[2], 10), hm[0] ? +hm[0] : 9, hm[1] ? +hm[1] : 0));
      var out = new Intl.DateTimeFormat(D.locale || "en-US", {
        weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC"
      }).format(dt);
      if (m[5]) out += " \u00B7 " + m[5];
      return out;
    }
    m = t.match(/^(\d{1,2}) ([^\s]+) (\d{1,2}:\d{2})$/);
    if (m && D.monthsShort[m[2]]) {
      var mi2 = Object.keys(D.monthsShort).indexOf(m[2]);
      var dt2 = new Date(Date.UTC(2026, mi2, parseInt(m[1], 10)));
      return new Intl.DateTimeFormat(D.locale || "en-US", {
        day: "numeric", month: "short", timeZone: "UTC"
      }).format(dt2) + ", " + m[3];
    }
    m = t.match(/^(\d{1,2}:\d{2}) \u0E19\.$/);
    if (m) return m[1];
    return null;
  }

  function prefix(t) {
    var S = DATA.sub || {};
    var mb = t.match(/^\u0E41\u0E1A\u0E23\u0E19\u0E14\u0E4C\s*[:\uFF1A]\s*(.+)$/);
    if (mb && S.brand && S.brand[lang]) return S.brand[lang] + ": " + mb[1].trim();
    var rules = [
      [/^\u0E2A\u0E35\s*(.+)$/, "color"],
      [/^\u0E41\u0E1A\u0E15\s*(.+)$/, "battery"],
      [/^\u0E40\u0E01\u0E23\u0E14\s*(.+)$/, "grade"],
      [/^\u0E23\u0E32\u0E04\u0E32\u0E40\u0E14\u0E34\u0E21\s*(.+)$/, "oldPrice"],
      [/^\u0E23\u0E32\u0E04\u0E32\s*(.+)$/, "price"],
      [/^\u0E2A\u0E15\u0E4A\u0E2D\u0E01\s*(.+)$/, "stock"],
      [/^\u0E14\u0E39\s+(.+)$/, "view"],
      [/^คิว\s+(.+)$/, "queue"],
      [/^รหัส\s+(.+)$/, "ticket"],
      [/^นัด\s+(.+)$/, "appointment"],
      [/^เวลา\s+(.+)$/, "time"],
      [/^\u0E23\u0E32\u0E04\u0E32\u0E15\u0E48\u0E33\u0E2A\u0E38\u0E14\s+(.+)$/, "minPrice"],
      [/^\u0E23\u0E32\u0E04\u0E32\u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14\s+(.+)$/, "maxPrice"]
    ];
    for (var i = 0; i < rules.length; i++) {
      var m = t.match(rules[i][0]);
      if (m) {
        var rest = m[1].trim();
        var w = S[rules[i][1]] && S[rules[i][1]][lang];
        if (!w) continue;
        if (THAI.test(rest)) {
          var rr = core(rest, false);
          if (rr != null) rest = rr;
          else continue;
        }
        return w + " " + rest;
      }
    }
    return null;
  }

  function suffix(t) {
    var S = DATA.sub || {};
    var m = t.match(/^(.*?)\s*\/\s*(?:\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07|\u0E04\u0E31\u0E19)$/);
    if (!m) return null;
    var unit = S.perUnit && S.perUnit[lang];
    if (!unit) return null;
    var left = m[1].trim();
    var lr = THAI.test(left) ? core(left, false) : null;
    return (lr != null ? lr : left) + " / " + unit;
  }

  function seg(t) {
    if (t.indexOf("\u2022") < 0) return null;
    var changed = false;
    var parts = t.split(/(\s*\u2022\s*)/);
    var out = parts.map(function (p) {
      if (/^\s*\u2022\s*$/.test(p)) return p;
      var q = p.trim();
      if (!q) return p;
      var r = THAI.test(q) ? core(q, false) : null;
      if (r != null) { changed = true; return r; }
      return p;
    }).join("");
    return changed ? out : null;
  }

  function core(t, allowSeg) {
    if (!t) return null;
    if (/^\u0E41\u0E1A\u0E23\u0E19\u0E14\u0E4C\s*[:\uFF1A]/.test(t)) {
      var b = prefix(t);
      if (b != null) return b;
    }
    var r = trDate(t);
    if (r != null) return r;
    if (allowSeg && t.indexOf("\u2022") > -1) {
      r = seg(t);
      if (r != null) return r;
    }
    r = lookup(t);
    if (r != null) return r;
    if (!allowSeg && t.indexOf("\u2022") > -1) {
      r = seg(t);
      if (r != null) return r;
    }
    r = prefix(t);
    if (r != null) return r;
    r = suffix(t);
    if (r != null) return r;
    return null;
  }

  function tr(t) {
    if (lang === "th" || !t) return t;
    var s = norm(t);
    if (!s || !THAI.test(s)) return t;
    var r = core(s, true);
    return r != null ? r : t;
  }

  function skipped(el) {
    if (!el || !el.closest) return true;
    if (el.closest("#langSelect")) return true;
    return /^(SCRIPT|STYLE|NOSCRIPT)$/.test(el.tagName);
  }

  function doText(node, force) {
    var p = node.parentElement;
    if (skipped(p)) return;
    var cur = node.nodeValue;
    var src = textSrc.get(node);
    if (src === undefined) {
      src = cur;
      textSrc.set(node, src);
    } else if (!force && cur !== src && cur !== textOut.get(node)) {
      src = cur;
      textSrc.set(node, src);
    }
    var o = tr(src);
    if (o !== src) {
      var lead = (src.match(/^\s*/) || [""])[0];
      var trail = (src.match(/\s*$/) || [""])[0];
      o = lead + o.replace(/^\s+|\s+$/g, "") + trail;
    }
    textOut.set(node, o);
    if (cur !== o) node.nodeValue = o;
  }

  function doEl(el, force) {
    if (!el || el.nodeType !== 1) return;
    if (el.id !== "langSelect" && skipped(el)) return;
    var st = attrState.get(el);
    if (!st) { st = {}; attrState.set(el, st); }
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i];
      if (!el.hasAttribute(a)) continue;
      var cur = el.getAttribute(a);
      var rec = st[a];
      if (!rec) { rec = st[a] = { src: cur, out: cur }; }
      else if (force || (cur !== rec.src && cur !== rec.out)) { rec.src = cur; }
      var o = tr(rec.src);
      rec.out = o;
      if (cur !== o) el.setAttribute(a, o);
    }
  }

  function walk(root, force) {
    if (!root) return;
    if (root.nodeType === 3) { doText(root, force); return; }
    if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
    if (root.nodeType === 1) doEl(root, force);
    var tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = tw.nextNode())) doText(n, force);
    if (root.querySelectorAll) {
      var els = root.querySelectorAll("[placeholder],[aria-label],[title],[alt]");
      for (var i = 0; i < els.length; i++) doEl(els[i], force);
    }
  }

  function apply(l) {
    lang = LANGS.indexOf(l) > -1 ? l : "th";
    document.documentElement.lang = lang === "zhTW" ? "zh-Hant" : lang === "zh" ? "zh-Hans" : lang;
    walk(document.body, true);
    if (document.title && titleSrc) document.title = tr(titleSrc);
    var sel = document.getElementById("langSelect");
    if (sel) sel.value = lang;
    try {
      localStorage.setItem("pc2_lang", lang);
      localStorage.setItem("lang", lang);
    } catch (e) { /* ignore */ }
  }

  var sel = document.getElementById("langSelect");
  if (sel) {
    sel.addEventListener("change", function (e) {
      apply(e.target.value);
      try { sel.blur(); } catch (err) { /* ignore */ }
    });
  }

  var mo = new MutationObserver(function (muts) {
    for (var i = 0; i < muts.length; i++) {
      var m = muts[i];
      if (m.type === "characterData") {
        if (m.target && m.target.parentElement) doText(m.target, false);
      } else if (m.type === "childList") {
        for (var j = 0; j < m.addedNodes.length; j++) {
          var n = m.addedNodes[j];
          if (n.nodeType === 3) doText(n, false);
          else if (n.nodeType === 1) walk(n, false);
        }
      } else if (m.type === "attributes") {
        doEl(m.target, false);
      }
    }
  });

  function start() {
    apply(lang);
    if (document.body) {
      mo.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: ATTRS
      });
    }
  }

  window.__pc2i18n = { apply: apply, tr: tr, get lang() { return lang; } };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();

/* ---------------- login / device memory (demo) ---------------- */
(function () {
  "use strict";

  var MEM_KEY = "pc2_member";
  var SESS_KEY = "pc2_member_session";

  function $(sel) { return document.querySelector(sel); }
  function all(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }

  function loadMember() {
    try {
      var raw = localStorage.getItem(MEM_KEY) || sessionStorage.getItem(SESS_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }

  function saveMember(m, remember) {
    try {
      var raw = JSON.stringify(m);
      if (remember) {
        localStorage.setItem(MEM_KEY, raw);
        sessionStorage.removeItem(SESS_KEY);
      } else {
        sessionStorage.setItem(SESS_KEY, raw);
        localStorage.removeItem(MEM_KEY);
      }
    } catch (e) { /* ignore */ }
  }

  function clearMember() {
    try {
      localStorage.removeItem(MEM_KEY);
      sessionStorage.removeItem(SESS_KEY);
    } catch (e) { /* ignore */ }
  }

  function detectDevice() {
    var ua = navigator.userAgent || "";
    var os = /Android/i.test(ua) ? "Android"
      : /iPhone|iPad|iPod/i.test(ua) ? "iOS"
      : /Windows/i.test(ua) ? "Windows"
      : /Mac OS X/i.test(ua) ? "macOS"
      : /Linux/i.test(ua) ? "Linux" : "อุปกรณ์นี้";
    var br = /Edg\//i.test(ua) ? "Edge"
      : /OPR\//i.test(ua) ? "Opera"
      : /Chrome\//i.test(ua) ? "Chrome"
      : /Firefox\//i.test(ua) ? "Firefox"
      : /Safari\//i.test(ua) ? "Safari" : "เบราว์เซอร์";
    return os + " · " + br;
  }

  function setStep(n) {
    all("[data-login-step]").forEach(function (el) {
      el.hidden = el.getAttribute("data-login-step") !== String(n);
    });
  }

  function updateHeader(m) {
    var label = document.getElementById("loginLabel");
    var btn = document.getElementById("loginBtn");
    if (label) label.textContent = m ? m.name.split(" ")[0] : "เข้าสู่ระบบ";
    if (btn) btn.setAttribute("aria-label", m ? m.name : "เข้าสู่ระบบ");
  }

  function openModal() {
    var modal = document.getElementById("loginModal");
    if (!modal) return;
    var m = loadMember();
    if (m) {
      fillStep3(m);
      setStep(3);
    } else {
      var lg = document.getElementById("lgError");
      if (lg) lg.hidden = true;
      var nameEl = document.getElementById("lgName");
      var phoneEl = document.getElementById("lgPhone");
      if (nameEl) nameEl.value = "";
      if (phoneEl) phoneEl.value = "";
      setStep(1);
    }
    modal.hidden = false;
    var first = m ? null : document.getElementById("lgName");
    if (first) { try { first.focus(); } catch (e) { /* ignore */ } }
  }

  function closeModal() {
    var modal = document.getElementById("loginModal");
    if (modal) modal.hidden = true;
  }

  function fillStep3(m) {
    var hello = document.getElementById("lgHello");
    var meta = document.getElementById("lgMeta");
    var dev = document.getElementById("lgDeviceState");
    if (hello) hello.textContent = m.name;
    if (meta) meta.textContent = m.phone + " · " + (m.device || detectDevice());
    if (dev) dev.textContent = m.device || detectDevice();
  }

  function submitLogin(e) {
    e.preventDefault();
    var name = (document.getElementById("lgName").value || "").trim();
    var phone = (document.getElementById("lgPhone").value || "").trim();
    var err = document.getElementById("lgError");
    var fail = function (msg) {
      if (!err) return;
      err.textContent = msg;
      err.hidden = false;
    };
    if (name.length < 2) return fail("กรุณากรอกชื่อ-นามสกุล");
    if (!/^0\d{8,9}$/.test(phone)) return fail("เบอร์โทรไม่ถูกต้อง ต้องเป็น 9–10 หลักและเริ่มต้นด้วย 0");
    if (err) err.hidden = true;

    var cfName = document.getElementById("lgCfName");
    var cfPhone = document.getElementById("lgCfPhone");
    var cfDev = document.getElementById("lgCfDevice");
    if (cfName) cfName.textContent = name;
    if (cfPhone) cfPhone.textContent = phone;
    if (cfDev) cfDev.textContent = detectDevice();
    setStep(2);
  }

  function confirmLogin() {
    var name = (document.getElementById("lgCfName").textContent || "").trim();
    var phone = (document.getElementById("lgCfPhone").textContent || "").trim();
    var rememberEl = document.getElementById("lgRemember");
    var remember = !!(rememberEl && rememberEl.checked);
    var m = { name: name, phone: phone, device: detectDevice(), savedAt: new Date().toISOString() };
    saveMember(m, remember);
    updateHeader(m);
    fillStep3(m);
    setStep(3);
  }

  function logout() {
    clearMember();
    updateHeader(null);
    setStep(1);
    closeModal();
  }

  function prefill() {
    var m = loadMember();
    if (!m) return;
    [["bkName", m.name], ["coName", m.name], ["isName", m.name],
     ["bkPhone", m.phone], ["coPhone", m.phone], ["isPhone", m.phone]].forEach(function (pair) {
      var el = document.getElementById(pair[0]);
      if (el && !el.value) el.value = pair[1];
    });
  }

  function init() {
    var btn = document.getElementById("loginBtn");
    if (btn) btn.addEventListener("click", openModal);

    all("[data-close-login]").forEach(function (el) {
      el.addEventListener("click", closeModal);
    });

    var form = document.getElementById("loginForm");
    if (form) form.addEventListener("submit", submitLogin);

    var back = document.getElementById("lgBack");
    if (back) back.addEventListener("click", function () { setStep(1); });

    var confirm = document.getElementById("lgConfirm");
    if (confirm) confirm.addEventListener("click", confirmLogin);

    var out = document.getElementById("lgLogout");
    if (out) out.addEventListener("click", logout);

    document.addEventListener("keydown", function (e) {
      var modal = document.getElementById("loginModal");
      if (e.key === "Escape" && modal && !modal.hidden) closeModal();
    });

    updateHeader(loadMember());
    prefill();

    /* keep saved contact details flowing into new forms */
    ["bookingForm", "checkoutForm", "issueForm"].forEach(function (id) {
      var f = document.getElementById(id);
      if (f) f.addEventListener("focusin", prefill);
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

/* ---------------- issue report (demo) ---------------- */
(function () {
  "use strict";

  var KEY = "pc2_report_tickets";

  function loadTickets() {
    try {
      var raw = localStorage.getItem(KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) { return []; }
  }

  function saveTickets(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) { /* ignore */ }
  }

  function init() {
    var form = document.getElementById("issueForm");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = (document.getElementById("isName").value || "").trim();
      var phone = (document.getElementById("isPhone").value || "").trim();
      var typeEl = document.getElementById("isType");
      var type = typeEl.value;
      var typeLabel = (typeEl.selectedOptions[0] || {}).textContent || type;
      var ticket = (document.getElementById("isRef").value || "").trim();
      var detail = (document.getElementById("isDetail").value || "").trim();
      var err = document.getElementById("isError");
      var fail = function (msg) {
        if (!err) return;
        err.textContent = msg;
        err.hidden = false;
      };

      if (name.length < 2) return fail("กรุณากรอกชื่อ-นามสกุล");
      if (phone.length < 3) return fail("กรุณากรอกเบอร์โทรหรือ LINE");
      if (detail.length < 10) return fail("กรุณากรอกรายละเอียดเพิ่มเติม");
      if (err) err.hidden = true;

      var code = "IS-" + String(Date.now()).slice(-8);
      var list = loadTickets();
      list.push({
        ref: code, name: name, phone: phone, type: type,
        ticket: ticket, detail: detail, createdAt: new Date().toISOString(),
      });
      saveTickets(list);

      var box = document.getElementById("issueSuccess");
      box.innerHTML = `
        <p class="big">✓</p>
        <h2>ได้รับเรื่องแจ้งปัญหาแล้ว</h2>
        <p class="muted">รหัสอ้างอิง</p>
        <p class="code">${code}</p>
        <div class="rows">
          <div><span>ผู้แจ้ง</span><strong>${escapeHtml(name)} • ${escapeHtml(phone)}</strong></div>
          <div><span>ประเภทปัญหา</span><strong>${escapeHtml(typeLabel)}</strong></div>
        </div>
        <p class="note">ทีมงานจะติดต่อกลับภายใน 24 ชั่วโมง</p>
        <div class="success-actions">
          <button class="btn btn-ghost" type="button" id="issueAgain">ส่งเรื่องใหม่อีกครั้ง</button>
        </div>`;
      form.hidden = true;
      box.hidden = false;
      window.scrollTo(0, 0);

      var again = document.getElementById("issueAgain");
      if (again) {
        again.addEventListener("click", function () {
          box.hidden = true;
          form.hidden = false;
          form.reset();
          if (err) err.hidden = true;
          window.scrollTo(0, 0);
        });
      }
    });
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})
();/* Chinphone Shop - เชื่อมข้อมูลสินค้าจาก Google Sheets (มือ 1 และ มือ 2) */
(() => {
  const SHEET_ID = "19dOHk4aSSvY7iYJWheyV_col7etI2pDdWZ5buzH09VA";
  const SHEETS = {
    newPhones: "มือ1",
    usedPhones: "มือ2"
  };

  function driveDirectUrl(url) {
    if (!url) return "";
    const match = String(url).match(/\/d\/([a-zA-Z0-9_-]+)/) || String(url).match(/[?&]id=([a-zA-Z0-9_-]+)/);
    if (match && match[1]) {
      return `https://lh3.googleusercontent.com/d/${match[1]}`;
    }
    return String(url).trim();
  }

  function parseGvizRows(text) {
    const jsonStr = text.replace(/^[^(]+\(/, "").replace(/\);?\s*$/, "");
    const data = JSON.parse(jsonStr);
    const cols = (data.table.cols || []).map((c) => (c.label || "").trim());
    return (data.table.rows || []).map((r) => {
      const obj = {};
      (r.c || []).forEach((cell, idx) => {
        const key = cols[idx] || `col_${idx}`;
        obj[key] = cell && cell.v !== null && cell.v !== undefined ? cell.v : "";
      });
      return obj;
    });
  }

  async function fetchSheetTab(sheetName) {
    const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&sheet=${encodeURIComponent(sheetName)}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`ไม่สามารถโหลดชีต ${sheetName} ได้`);
    const txt = await res.text();
    return parseGvizRows(txt);
  }

  window.ChinphoneSheetDB = {
    getNewPhones: () => fetchSheetTab(SHEETS.newPhones),
    getUsedPhones: () => fetchSheetTab(SHEETS.usedPhones),
    toImageUrl: driveDirectUrl
  };
})();
