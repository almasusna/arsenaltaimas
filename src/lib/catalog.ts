import type { StaticImageData } from "next/image";
import type { Locale } from "@/lib/dictionaries";

import ag212cImg from "../../public/images/catalog/ag-212c.webp";
import ax212spImg from "../../public/images/catalog/ax-212sp.webp";
import ax212spBlackImg from "../../public/images/catalog/ax-212sp-black.webp";
import ap212tImg from "../../public/images/catalog/ap-212t.webp";
import ax212xImg from "../../public/images/catalog/ax-212x.webp";
import l412Img from "../../public/images/catalog/412-l.webp";
import trxProImg from "../../public/images/catalog/512-trx-pro.webp";
import trImg from "../../public/images/catalog/512-tr.webp";
import spImg from "../../public/images/catalog/512-sp.webp";

/**
 * AKDAŞ catalogue. Source: public/AKDAS_описания_ТТХ_для_сайта.docx.
 * Specs are limited to what that document states; calibre, weight and
 * overall length are not given there and must not be invented here.
 */

export type Action = "semi" | "pump" | "ou";

type L10n = Record<Locale, string>;

type Product = {
  id: string;
  model: string;
  /** Price in tenge (KZT). */
  price: number;
  image: StaticImageData;
  action: Action;
  /** Barrel length options, cm. */
  barrels: number[];
  /** Magazine capacity as stated in the source list, e.g. "10+1". */
  capacity?: string;
  finish: L10n;
  /** Omitted where the source says purpose is still to be confirmed. */
  purpose?: L10n;
  desc: L10n;
};

const HUNTING: L10n = {
  ru: "Охота",
  kz: "Аңшылық",
  en: "Hunting",
  zh: "狩猎",
  tr: "Avcılık",
};

const SPORTING: L10n = {
  ru: "Спортивная стрельба",
  kz: "Спорттық ату",
  en: "Sport shooting",
  zh: "运动射击",
  tr: "Sportif atıcılık",
};

const TRAP: L10n = {
  ru: "Стендовая стрельба, трап",
  kz: "Стендтік ату, трап",
  en: "Clay shooting, Trap",
  zh: "飞碟射击（多向）",
  tr: "Trap atıcılığı",
};

const products: Product[] = [
  {
    id: "ag-212c",
    model: "AG-212C",
    price: 410_000,
    image: ag212cImg,
    action: "semi",
    barrels: [71, 76],
    finish: {
      ru: "Камуфляж Duck Blind / Bottomlands",
      kz: "Камуфляж Duck Blind / Bottomlands",
      en: "Duck Blind / Bottomlands camo",
      zh: "Duck Blind / Bottomlands 迷彩",
      tr: "Duck Blind / Bottomlands kamuflaj",
    },
    purpose: HUNTING,
    desc: {
      ru: "Полуавтоматическое гладкоствольное ружьё в камуфляжном исполнении.",
      kz: "Камуфляжды нұсқадағы жартылай автоматты тегіс ұңғылы мылтық.",
      en: "Semi-automatic smoothbore shotgun in a full camouflage finish.",
      zh: "全迷彩涂装的半自动滑膛猎枪。",
      tr: "Tam kamuflaj kaplamalı yarı otomatik av tüfeği.",
    },
  },
  {
    id: "ax-212sp-black",
    model: "AX-212SP",
    price: 410_000,
    image: ax212spBlackImg,
    action: "semi",
    barrels: [66],
    capacity: "10+1",
    finish: {
      ru: "Полностью чёрный",
      kz: "Толығымен қара",
      en: "All black",
      zh: "全黑",
      tr: "Tamamen siyah",
    },
    purpose: SPORTING,
    desc: {
      ru: "Ружьё серии Sporting в стандартном полностью чёрном исполнении.",
      kz: "Стандартты толығымен қара түстегі Sporting сериясының мылтығы.",
      en: "Sporting series shotgun in the standard all-black finish.",
      zh: "Sporting 系列，标准全黑款。",
      tr: "Standart tamamen siyah kaplamalı Sporting serisi tüfek.",
    },
  },
  {
    id: "ax-212sp-cerakote",
    model: "AX-212SP",
    price: 390_000,
    image: ax212spImg,
    action: "semi",
    barrels: [66],
    capacity: "10+1",
    finish: {
      ru: "Цветное покрытие Cerakote",
      kz: "Түсті Cerakote жабыны",
      en: "Cerakote colour finish",
      zh: "Cerakote 彩色涂层",
      tr: "Renkli Cerakote kaplama",
    },
    purpose: SPORTING,
    desc: {
      ru: "Вариант серии Sporting с цветным покрытием Cerakote.",
      kz: "Түсті Cerakote жабыны бар Sporting сериясының нұсқасы.",
      en: "Sporting series variant with a colour Cerakote finish.",
      zh: "Sporting 系列，Cerakote 彩色涂层款。",
      tr: "Renkli Cerakote kaplamalı Sporting serisi versiyonu.",
    },
  },
  {
    id: "ap-212t",
    model: "AP-212T",
    price: 310_000,
    image: ap212tImg,
    action: "pump",
    barrels: [47],
    capacity: "7+1",
    finish: {
      ru: "Tactical, Fixed Slug",
      kz: "Tactical, Fixed Slug",
      en: "Tactical, Fixed Slug",
      zh: "Tactical, Fixed Slug",
      tr: "Tactical, Fixed Slug",
    },
    desc: {
      ru: "Помповое ружьё в исполнении Tactical с обозначением Fixed Slug.",
      kz: "Fixed Slug белгісі бар Tactical нұсқасындағы помпалы мылтық.",
      en: "Pump-action shotgun in Tactical configuration, Fixed Slug designation.",
      zh: "Tactical 版泵动式霰弹枪，Fixed Slug 型号。",
      tr: "Fixed Slug tanımlı, Tactical versiyon pompalı tüfek.",
    },
  },
  {
    id: "ax-212x",
    model: "AX-212X",
    price: 410_000,
    image: ax212xImg,
    action: "semi",
    barrels: [47],
    capacity: "7+1",
    finish: {
      ru: "Tan Cerakote",
      kz: "Tan Cerakote",
      en: "Tan Cerakote",
      zh: "Tan Cerakote",
      tr: "Tan Cerakote",
    },
    desc: {
      ru: "Полуавтоматическое ружьё в исполнении Tactical с покрытием Tan Cerakote.",
      kz: "Tan Cerakote жабыны бар Tactical нұсқасындағы жартылай автоматты мылтық.",
      en: "Semi-automatic shotgun in Tactical configuration with a Tan Cerakote finish.",
      zh: "Tactical 版半自动霰弹枪，Tan Cerakote 涂层。",
      tr: "Tan Cerakote kaplamalı, Tactical versiyon yarı otomatik tüfek.",
    },
  },
  {
    id: "412-l",
    model: "412-L",
    price: 770_000,
    image: l412Img,
    action: "ou",
    barrels: [66, 71, 76],
    finish: {
      ru: "Golden Bird Engraved Black",
      kz: "Golden Bird Engraved Black",
      en: "Golden Bird Engraved Black",
      zh: "Golden Bird Engraved Black",
      tr: "Golden Bird Engraved Black",
    },
    purpose: {
      ru: "Охота и спортивная стрельба",
      kz: "Аңшылық және спорттық ату",
      en: "Hunting and sport shooting",
      zh: "狩猎与运动射击",
      tr: "Avcılık ve sportif atıcılık",
    },
    desc: {
      ru: "Двуствольное ружьё с вертикальным расположением стволов и гравировкой Golden Bird.",
      kz: "Ұңғылары тік орналасқан, Golden Bird оюы бар қос ұңғылы мылтық.",
      en: "Over/under double-barrel shotgun with Golden Bird engraving.",
      zh: "上下双管猎枪，Golden Bird 雕花。",
      tr: "Golden Bird gravürlü süperpoze çift namlulu tüfek.",
    },
  },
  {
    id: "512-trx-pro",
    model: "512-TRX PRO",
    price: 1_120_000,
    image: trxProImg,
    action: "ou",
    barrels: [76],
    finish: {
      ru: "Регулируемый гребень приклада и спуск",
      kz: "Реттелетін дүмше қыры және шаппа",
      en: "Adjustable comb and trigger",
      zh: "可调托腮板与扳机",
      tr: "Ayarlanabilir dipçik yanaklığı ve tetik",
    },
    purpose: TRAP,
    desc: {
      ru: "Двуствольное ружьё в исполнении Trap с регулируемыми элементами приклада и спуска.",
      kz: "Дүмше мен шаппаның реттелетін элементтері бар Trap нұсқасындағы қос ұңғылы мылтық.",
      en: "Over/under Trap gun with adjustable stock and trigger.",
      zh: "多向飞碟专用上下双管枪，枪托与扳机可调。",
      tr: "Ayarlanabilir dipçik ve tetikli süperpoze Trap tüfeği.",
    },
  },
  {
    id: "512-tr",
    model: "512-TR",
    price: 670_000,
    image: trImg,
    action: "ou",
    barrels: [76],
    finish: {
      ru: "Регулируемый гребень приклада",
      kz: "Реттелетін дүмше қыры",
      en: "Adjustable comb",
      zh: "可调托腮板",
      tr: "Ayarlanabilir dipçik yanaklığı",
    },
    purpose: TRAP,
    desc: {
      ru: "Двуствольное ружьё с вертикальным расположением стволов в исполнении Trap.",
      kz: "Ұңғылары тік орналасқан Trap нұсқасындағы қос ұңғылы мылтық.",
      en: "Over/under double-barrel shotgun in Trap configuration.",
      zh: "多向飞碟版上下双管猎枪。",
      tr: "Trap versiyonu süperpoze çift namlulu tüfek.",
    },
  },
  {
    id: "512-sp",
    model: "512-SP",
    price: 720_000,
    image: spImg,
    action: "ou",
    barrels: [76],
    finish: {
      ru: "Ламинированная древесина",
      kz: "Ламинатталған ағаш",
      en: "Laminated wood",
      zh: "层压木",
      tr: "Lamine ahşap",
    },
    purpose: {
      ru: "Стендовая стрельба, Sporting Clays",
      kz: "Стендтік ату, Sporting Clays",
      en: "Clay shooting, Sporting Clays",
      zh: "飞碟射击（Sporting Clays）",
      tr: "Sporting Clays atıcılığı",
    },
    desc: {
      ru: "Двуствольное ружьё с вертикальным расположением стволов в исполнении Sporting Clays.",
      kz: "Ұңғылары тік орналасқан Sporting Clays нұсқасындағы қос ұңғылы мылтық.",
      en: "Over/under double-barrel shotgun in Sporting Clays configuration.",
      zh: "Sporting Clays 版上下双管猎枪。",
      tr: "Sporting Clays versiyonu süperpoze çift namlulu tüfek.",
    },
  },
];

export type CatalogItem = {
  id: string;
  model: string;
  price: string;
  image: StaticImageData;
  action: Action;
  barrels: string;
  capacity?: string;
  finish: string;
  purpose?: string;
  desc: string;
};

const cm: L10n = { ru: "см", kz: "см", en: "cm", zh: "cm", tr: "cm" };

/** "1120000" -> "1 120 000 ₸" (deterministic, so server and client agree). */
function formatPrice(n: number) {
  return `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} ₸`;
}

export function getCatalog(locale: Locale): CatalogItem[] {
  return products.map((p) => ({
    id: p.id,
    model: p.model,
    price: formatPrice(p.price),
    image: p.image,
    action: p.action,
    barrels: `${p.barrels.join(" / ")} ${cm[locale]}`,
    capacity: p.capacity,
    finish: p.finish[locale],
    purpose: p.purpose?.[locale],
    desc: p.desc[locale],
  }));
}
