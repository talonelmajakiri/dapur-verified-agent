/**
 * Recipe knowledge base — seeded from the real Dapur Apple Chery menu list
 * (dishes published as daily reels). The agent answers ONLY from this base;
 * anything outside it gets an honest "belum ada di dapur kami" reply.
 * Each entry: bahan + langkah, written in Indonesian, kost-kitchen friendly.
 */

export interface Recipe {
  id: string;
  name: string;
  keywords: string[];
  waktu: string;
  porsi: string;
  bahan: string[];
  langkah: string[];
}

export const RECIPES: Recipe[] = [
  {
    id: "rendang-sapi",
    name: "Rendang Sapi Padang",
    keywords: ["rendang", "sapi", "daging", "padang", "empuk"],
    waktu: "±3 jam",
    porsi: "6 porsi",
    bahan: [
      "1 kg daging sapi, potong besar",
      "1 liter santan kental dari 2 butir kelapa",
      "8 siung bawang merah, 5 siung bawang putih",
      "10 cabai merah keriting, 5 cabai rawit",
      "3 cm lengkuas, 2 batang serai, 3 lembar daun jeruk",
      "1 sdm ketumbar, 1 sdt kunyit bubuk, garam dan gula secukupnya",
    ],
    langkah: [
      "Haluskan bawang, cabai, ketumbar, dan kunyit; tumis dengan serai, lengkuas, dan daun jeruk sampai harum.",
      "Masukkan daging, aduk sampai berubah warna dan bumbu meresap.",
      "Tuang santan, masak dengan api kecil sambil sesekali diaduk supaya santan tidak pecah.",
      "Masak 2,5–3 jam sampai santan mengering, berminyak, dan daging empuk.",
      "Koreksi garam dan gula, angkat. Rendang paling enak didiamkan semalam.",
    ],
  },
  {
    id: "gudeg-jogja",
    name: "Gudeg Jogja",
    keywords: ["gudeg", "jogja", "nangka", "muda", "manis"],
    waktu: "±4 jam",
    porsi: "6 porsi",
    bahan: [
      "1 kg nangka muda, potong-potong",
      "5 butir telur ayam, rebus",
      "1 liter santan encer + 500 ml santan kental",
      "8 siung bawang merah, 4 siung bawang putih, 5 butir kemiri",
      "100 g gula merah, 2 lembar daun salam, 3 cm lengkuas",
      "Ayam kampung dan sambal krecek untuk pelengkap",
    ],
    langkah: [
      "Rebus nangka muda sampai empuk, tiriskan.",
      "Haluskan bawang, kemiri; tumis dengan salam dan lengkuas.",
      "Masukkan nangka, telur rebus, gula merah, dan santan encer.",
      "Masak api kecil 3–4 jam sampai kuah menyusut dan nangka cokelat manis.",
      "Tuang santan kental, masak sebentar, sajikan dengan ayam dan krecek.",
    ],
  },
  {
    id: "nasi-liwet-sunda",
    name: "Nasi Liwet Sunda",
    keywords: ["nasi", "liwet", "sunda", "santan", "teri"],
    waktu: "±45 menit",
    porsi: "4 porsi",
    bahan: [
      "3 gelas beras, cuci bersih",
      "500 ml santan encer",
      "50 g teri medan, goreng kering",
      "5 siung bawang merah iris, 3 siung bawang putih iris",
      "2 lembar daun salam, 2 batang serai, 5 cabai rawit utuh",
      "1 sdm minyak, garam secukupnya",
    ],
    langkah: [
      "Tumis bawang, salam, dan serai sampai harum.",
      "Masukkan beras dan santan ke rice cooker atau panci, tambah tumisan.",
      "Tata cabai rawit utuh di atas nasi, masak sampai matang.",
      "Taburi teri goreng di atasnya, aduk pelan sebelum disajikan.",
      "Sajikan dengan lalapan dan sambal.",
    ],
  },
  {
    id: "mie-ayam",
    name: "Mie Ayam",
    keywords: ["mie", "ayam", "bakso", "kuah"],
    waktu: "±40 menit",
    porsi: "4 porsi",
    bahan: [
      "400 g mie telur",
      "300 g ayam fillet, potong dadu kecil",
      "5 siung bawang putih, 4 siung bawang merah, 3 cm jahe",
      "3 sdm kecap manis, 1 sdm saus tiram, 1 sdm minyak wijen",
      "1 liter kaldu ayam, daun bawang, sawi hijau, bawang goreng",
    ],
    langkah: [
      "Tumis bawang dan jahe, masukkan ayam, kecap, dan saus tiram; masak sampai ayam matang dan berkuah kental.",
      "Rebus mie dan sawi sampai matang, tiriskan.",
      "Tata mie di mangkuk, beri 1 sdm minyak ayam dan kecap.",
      "Siram topping ayam, tambah kaldu panas.",
      "Taburi daun bawang dan bawang goreng, sajikan panas.",
    ],
  },
  {
    id: "bakso-sapi",
    name: "Bakso Sapi",
    keywords: ["bakso", "sapi", "kuah", "pentol"],
    waktu: "±1 jam",
    porsi: "5 porsi",
    bahan: [
      "500 g daging sapi giling",
      "100 g tepung tapioka, 1 butir putih telur",
      "4 siung bawang putih goreng, 1 sdt merica, garam",
      "2 liter kaldu sapi, 3 siung bawang putih geprek",
      "Mie kuning, bihun, sawi, seledri, bawang goreng, sambal",
    ],
    langkah: [
      "Campur daging giling, tapioka, putih telur, bawang putih goreng, merica, dan garam; uleni sampai kalis.",
      "Bentuk bulat-bulat, rebus dalam air mendidih sampai mengapung, angkat.",
      "Didihkan kaldu dengan bawang putih geprek, garam, dan merica.",
      "Tata mie, bihun, sawi, dan bakso di mangkuk; siram kuah panas.",
      "Taburi seledri dan bawang goreng, tambah sambal sesuai selera.",
    ],
  },
  {
    id: "ayam-rica-rica",
    name: "Ayam Rica-Rica Pedas",
    keywords: ["ayam", "rica", "pedas", "manado", "cabai"],
    waktu: "±40 menit",
    porsi: "4 porsi",
    bahan: [
      "1 ekor ayam, potong 8 bagian",
      "15 cabai rawit merah, 5 cabai merah besar",
      "6 siung bawang merah, 4 siung bawang putih, 3 cm jahe",
      "2 batang serai, 3 lembar daun jeruk, 1 ikat daun kemangi",
      "1 sdt gula, garam dan minyak secukupnya",
    ],
    langkah: [
      "Haluskan cabai, bawang, dan jahe.",
      "Tumis bumbu halus dengan serai dan daun jeruk sampai harum dan berminyak.",
      "Masukkan ayam, aduk sampai terbalut bumbu, tambah sedikit air.",
      "Masak api sedang sampai ayam matang dan kuah menyusut.",
      "Masukkan kemangi, aduk sebentar, angkat dan sajikan.",
    ],
  },
  {
    id: "telur-balado",
    name: "Telur Balado",
    keywords: ["telur", "balado", "pedas", "cabai", "sambal"],
    waktu: "±25 menit",
    porsi: "4 porsi",
    bahan: [
      "6 butir telur, rebus dan kupas",
      "8 cabai merah keriting, 5 cabai rawit",
      "5 siung bawang merah, 2 siung bawang putih",
      "1 buah tomat, 1 sdt gula, garam secukupnya",
    ],
    langkah: [
      "Goreng telur rebus sebentar sampai berkulit tipis, tiriskan.",
      "Haluskan kasar cabai, bawang, dan tomat.",
      "Tumis bumbu sampai harum dan matang, beri gula dan garam.",
      "Masukkan telur, aduk pelan sampai terbalut sambal.",
      "Angkat, sajikan dengan nasi hangat.",
    ],
  },
  {
    id: "tempe-mendoan",
    name: "Tempe Mendoan",
    keywords: ["tempe", "mendoan", "goreng", "tepung"],
    waktu: "±20 menit",
    porsi: "4 porsi",
    bahan: [
      "1 papan tempe, iris tipis lebar",
      "150 g tepung terigu, 1 sdm tepung beras",
      "2 siung bawang putih, 1 sdt ketumbar, garam",
      "Daun bawang iris, air secukupnya, minyak untuk menggoreng",
      "Sambal kecap untuk cocolan",
    ],
    langkah: [
      "Campur tepung, bawang putih halus, ketumbar, garam, dan daun bawang; tambah air sampai adonan kental.",
      "Celup tempe ke adonan sampai terbalut rata.",
      "Goreng dalam minyak panas sebentar saja — mendoan itu setengah matang, jangan sampai kering.",
      "Angkat dan tiriskan.",
      "Sajikan hangat dengan sambal kecap.",
    ],
  },
  {
    id: "sayur-bayam-jagung",
    name: "Sayur Bayam Jagung",
    keywords: ["sayur", "bayam", "jagung", "bening", "kuah"],
    waktu: "±20 menit",
    porsi: "4 porsi",
    bahan: [
      "2 ikat bayam, petik daunnya",
      "1 buah jagung manis, potong-potong",
      "3 siung bawang merah iris, 2 siung bawang putih iris",
      "1 cm temu kunci, garam dan gula secukupnya",
      "1 liter air",
    ],
    langkah: [
      "Didihkan air, masukkan jagung dan temu kunci, masak sampai jagung setengah matang.",
      "Masukkan bawang iris, garam, dan gula.",
      "Masukkan bayam, masak 1–2 menit saja sampai layu.",
      "Koreksi rasa, angkat segera supaya bayam tetap hijau.",
      "Sajikan hangat dengan lauk apa saja.",
    ],
  },
  {
    id: "bubur-ayam",
    name: "Bubur Ayam",
    keywords: ["bubur", "ayam", "sarapan", "kuah", "kuning"],
    waktu: "±1 jam",
    porsi: "4 porsi",
    bahan: [
      "1 gelas beras, cuci bersih",
      "1,5 liter kaldu ayam",
      "200 g ayam, rebus dan suwir",
      "2 cm kunyit, 2 siung bawang putih, garam",
      "Daun bawang, seledri, bawang goreng, kerupuk, sambal, kecap",
    ],
    langkah: [
      "Masak beras dengan kaldu, kunyit, dan bawang putih sampai menjadi bubur kental.",
      "Aduk sesekali supaya tidak gosong di dasar panci.",
      "Tata bubur di mangkuk, beri suwiran ayam.",
      "Taburi daun bawang, seledri, dan bawang goreng.",
      "Tambah kerupuk, sambal, dan kecap sesuai selera.",
    ],
  },
  {
    id: "tahu-gejrot",
    name: "Tahu Gejrot",
    keywords: ["tahu", "gejrot", "cirebon", "kecap", "pedas"],
    waktu: "±15 menit",
    porsi: "4 porsi",
    bahan: [
      "10 buah tahu pong, potong-potong",
      "100 ml kecap manis, 100 ml air asam jawa",
      "5 cabai rawit, 2 siung bawang merah, 1 siung bawang putih",
      "1 sdm gula merah, garam secukupnya",
    ],
    langkah: [
      "Ulek kasar cabai, bawang merah, dan bawang putih.",
      "Campur dengan kecap, air asam, gula merah, dan garam.",
      "Potong tahu pong, susun di piring.",
      "Siram kuah gejrot di atas tahu.",
      "Sajikan langsung, paling enak dimakan dingin-dingin segar.",
    ],
  },
  {
    id: "kwetiau-goreng",
    name: "Kwetiau Goreng",
    keywords: ["kwetiau", "goreng", "mie", "kecap"],
    waktu: "±25 menit",
    porsi: "4 porsi",
    bahan: [
      "400 g kwetiau basah",
      "150 g ayam atau udang",
      "2 butir telur",
      "3 siung bawang putih, 4 siung bawang merah",
      "3 sdm kecap manis, 1 sdm saus tiram, sawi hijau, tauge",
    ],
    langkah: [
      "Tumis bawang, masukkan ayam/udang, masak sampai matang.",
      "Masukkan telur, orak-arik.",
      "Masukkan kwetiau, kecap, dan saus tiram; aduk rata dengan api besar.",
      "Masukkan sawi dan tauge, masak sebentar.",
      "Sajikan panas dengan acar dan kerupuk.",
    ],
  },
];

/** Score a question against a recipe by keyword hits. */
function score(question: string, recipe: Recipe): number {
  const q = question.toLowerCase();
  let s = 0;
  for (const kw of recipe.keywords) {
    if (q.includes(kw)) s += 2;
  }
  for (const word of recipe.name.toLowerCase().split(" ")) {
    if (word.length > 3 && q.includes(word)) s += 1;
  }
  return s;
}

/** Find the best-matching recipe, or null if nothing matches. */
export function findRecipe(question: string): Recipe | null {
  let best: Recipe | null = null;
  let bestScore = 0;
  for (const r of RECIPES) {
    const s = score(question, r);
    if (s > bestScore) {
      bestScore = s;
      best = r;
    }
  }
  return bestScore >= 2 ? best : null;
}

/** Render a recipe as the agent's answer (Indonesian). */
export function renderAnswer(recipe: Recipe): string {
  const bahan = recipe.bahan.map((b) => `- ${b}`).join("\n");
  const langkah = recipe.langkah.map((l, i) => `${i + 1}. ${l}`).join("\n");
  return [
    `${recipe.name} — ${recipe.waktu} · ${recipe.porsi}`,
    ``,
    `Bahan:`,
    bahan,
    ``,
    `Cara masak:`,
    langkah,
    ``,
    `Resep dari Dapur Apple Chery. Selamat masak!`,
  ].join("\n");
}
