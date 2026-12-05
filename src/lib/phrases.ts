export type AccentId = "tr" | "hi" | "pl";

export interface Accent {
  id: AccentId;
  label: string;
  flag: string;
}

export interface Tip {
  native: string;
  english: string;
}

export interface AccentSpelling {
  /** How the learner's accent hears it, in their own alphabet. */
  heard: string;
  /** Correct pronunciation in the learner's alphabet; [brackets] mark sounds that differ. */
  bridge: string;
  tip: Tip;
}

export interface Phrase {
  id: string;
  german: string;
  meaning: string;
  spellings: Record<AccentId, AccentSpelling>;
}

export const ACCENTS: Array<Accent> = [
  { id: "tr", label: "Turkish", flag: "🇹🇷" },
  { id: "hi", label: "Hindi", flag: "🇮🇳" },
  { id: "pl", label: "Polish", flag: "🇵🇱" },
];

export const COMING_SOON: Array<{ label: string; flag: string }> = [
  { label: "American", flag: "🇺🇸" },
  { label: "Spanish", flag: "🇪🇸" },
  { label: "French", flag: "🇫🇷" },
  { label: "Russian", flag: "🇷🇺" },
];

export const STEP_NAMES = ["Your sounds", "The bridge", "Real German"] as const;

export const PHRASES: Array<Phrase> = [
  {
    id: "morning",
    german: "Guten Morgen",
    meaning: "Good morning",
    spellings: {
      tr: {
        heard: "Gutın Morgın",
        bridge: "G[uu]tın Mo[ğ]gın",
        tip: {
          native: "Almanca 'u' uzun söylenir: Guuten. 'r' ise gırtlaktan, hafif bir 'ğ' gibi çıkar.",
          english: "The German 'u' is long: Guuten. The 'r' comes from the throat, like a soft 'ğ'.",
        },
      },
      hi: {
        heard: "गुटन मॉर्गन",
        bridge: "[गू]टन मॉ[ग़]गन",
        tip: {
          native: "जर्मन 'u' को लंबा बोलें: गूटन। 'r' गले से निकलता है, ग़ जैसा।",
          english: "Say the German 'u' long: gooten. The 'r' comes from the throat, like ग़.",
        },
      },
      pl: {
        heard: "Gutyn Morgen",
        bridge: "G[uu]t[n] Mo[r]g[n]",
        tip: {
          native: "Niemieckie 'u' jest długie: Guuten. Końcówkę '-en' prawie połykamy, a 'r' wymawiamy gardłowo.",
          english: "The German 'u' is long: Guuten. The '-en' ending is almost swallowed, and the 'r' is from the throat.",
        },
      },
    },
  },
  {
    id: "name",
    german: "Ich heiße Anna",
    meaning: "My name is Anna",
    spellings: {
      tr: {
        heard: "İş hayse Anna",
        bridge: "İ[hy] hayse Ana",
        tip: {
          native: "'ch' ne 'ş' ne de 'h'dir: dilini 'y' der gibi tutup hafifçe nefes ver.",
          english: "'ch' is neither 'ş' nor 'h': hold your tongue as if saying 'y' and breathe out softly.",
        },
      },
      hi: {
        heard: "इश हाइसे अन्ना",
        bridge: "इ[ह्य] हाइसे अना",
        tip: {
          native: "'ch' न 'श' है न 'ख' — जीभ ऊपर रखकर हल्की 'ह्य' जैसी हवा छोड़ें।",
          english: "'ch' is neither 'sh' nor 'kh' — keep your tongue high and let out a soft 'hy' breath.",
        },
      },
      pl: {
        heard: "Isz hajse Anna",
        bridge: "I[ch'] hajse Anna",
        tip: {
          native: "'ch' w 'ich' brzmi jak 'ch' w słowie 'Chiny' — miękko, z przodu ust.",
          english: "The 'ch' in 'ich' sounds like the 'ch' in 'Chiny' — soft, at the front of the mouth.",
        },
      },
    },
  },
  {
    id: "thanks",
    german: "Vielen Dank",
    meaning: "Thank you very much",
    spellings: {
      tr: {
        heard: "Vilen Dank",
        bridge: "[Fii]lın Dank",
        tip: {
          native: "Almancada 'v' çoğu zaman 'f' okunur: Fiilın. 'ie' de uzun bir 'i'dir.",
          english: "In German, 'v' is usually read as 'f': Feelen. 'ie' is a long 'i'.",
        },
      },
      hi: {
        heard: "विलेन डैंक",
        bridge: "[फ़ी]लन [दा]ङ्क",
        tip: {
          native: "जर्मन में 'V' को 'फ़' बोलते हैं: फ़ीलन। 'Dank' में 'द' नरम है, अंग्रेज़ी वाला 'ड' नहीं।",
          english: "In German, 'V' is said like 'f': feelen. The 'D' in 'Dank' is soft, not the English 'd'.",
        },
      },
      pl: {
        heard: "Wilen Dank",
        bridge: "[Fii]len Dank",
        tip: {
          native: "Niemieckie 'v' czytamy jak 'f': Fiilen. 'ie' to długie 'i'.",
          english: "The German 'v' is read like 'f': Feelen. 'ie' is a long 'i'.",
        },
      },
    },
  },
  {
    id: "how",
    german: "Wie geht's?",
    meaning: "How are you?",
    spellings: {
      tr: {
        heard: "Vi geyts?",
        bridge: "V[ii] g[ee]ts?",
        tip: {
          native: "'ie' uzun bir 'i'dir; 'eh' de uzun ve düz bir 'e' — sonunda 'y' sesi yok.",
          english: "'ie' is a long 'i'; 'eh' is a long, flat 'e' — no 'y' sound at the end.",
        },
      },
      hi: {
        heard: "वाइ गेट्स?",
        bridge: "[वी] गे[त्स]?",
        tip: {
          native: "'W' को 'व' और 'ie' को लंबा 'ई' बोलें: वी। 't' दाँतों से, 'त' जैसा।",
          english: "Say 'W' as 'v' and 'ie' as a long 'ee': vee. The 't' is soft, against the teeth.",
        },
      },
      pl: {
        heard: "Wi gejts?",
        bridge: "W[ii] g[ee]ts?",
        tip: {
          native: "'ie' to długie 'i', a 'eh' to długie, czyste 'e' — bez 'j' na końcu.",
          english: "'ie' is a long 'i', and 'eh' is a long, pure 'e' — no 'j' at the end.",
        },
      },
    },
  },
  {
    id: "coffee",
    german: "Ich hätte gern einen Kaffee",
    meaning: "I'd like a coffee",
    spellings: {
      tr: {
        heard: "İş hette gern aynın kafe",
        bridge: "İ[hy] hette ge[ğ]n aynın K[a]f[ee]",
        tip: {
          native: "'ä' Türkçedeki açık 'e' gibidir: hette. 'Kaffee'de vurgu baştadır ve sondaki 'e' uzar: KAfee.",
          english: "'ä' is like the open Turkish 'e': hette. In 'Kaffee' the stress is at the start and the final 'e' is long: KAfee.",
        },
      },
      hi: {
        heard: "इश हैटे गर्न आइनन कॉफ़ी",
        bridge: "इ[ह्य] [हे]ते गे[ग़]न आइनन [का]फ़े",
        tip: {
          native: "'ä' को खुले 'ए' की तरह बोलें: हेते। 'Kaffee' में ज़ोर पहले हिस्से पर है: काफ़े, कॉफ़ी नहीं।",
          english: "Say 'ä' like an open 'e': hette. In 'Kaffee' the stress is on the first part: KAfeh, not 'coffee'.",
        },
      },
      pl: {
        heard: "Isz hete gern ajnen kafe",
        bridge: "I[ch'] hete ge[r]n ajnen K[a]f[ee]",
        tip: {
          native: "'ä' to otwarte 'e'. W 'Kaffee' akcent pada na pierwszą sylabę, a końcowe 'ee' jest długie.",
          english: "'ä' is an open 'e'. In 'Kaffee' the stress falls on the first syllable, and the final 'ee' is long.",
        },
      },
    },
  },
  {
    id: "sorry",
    german: "Entschuldigung",
    meaning: "Excuse me",
    spellings: {
      tr: {
        heard: "Entşuldigung",
        bridge: "Ent[ŞUL]digu[ng]",
        tip: {
          native: "Vurgu 'şul' hecesindedir. Sondaki 'g' okunmaz; 'ng' genizden gelir.",
          english: "The stress is on 'şul'. The final 'g' isn't pronounced; 'ng' comes through the nose.",
        },
      },
      hi: {
        heard: "एंटशुल्डिगुंग",
        bridge: "एन्ट[शुल]दिगु[ङ]",
        tip: {
          native: "ज़ोर 'शुल' पर दें, और अंत में 'ग' न बोलें — सिर्फ़ नाक से 'ङ'।",
          english: "Stress 'shul', and don't say the final 'g' — just a nasal 'ng'.",
        },
      },
      pl: {
        heard: "Entszuldigung",
        bridge: "Ent[SZUL]digu[ng]",
        tip: {
          native: "Akcent pada na 'szul'. Końcowego 'g' nie wymawiamy — tylko nosowe 'ng'.",
          english: "The stress is on 'szul'. The final 'g' isn't pronounced — just a nasal 'ng'.",
        },
      },
    },
  },
];

export interface Segment {
  text: string;
  marked: boolean;
}

export function parseBridge(bridge: string): Array<Segment> {
  const out: Array<Segment> = [];
  const re = /\[([^\]]+)\]|([^[]+)/gu;
  for (const m of bridge.matchAll(re)) {
    const markedText = m[1];
    const plainText = m[2];
    if (markedText !== undefined) {
      out.push({ text: markedText, marked: true });
    } else if (plainText !== undefined) {
      out.push({ text: plainText, marked: false });
    }
  }
  return out;
}

export function allGermanTexts(): Array<string> {
  return PHRASES.map((p) => p.german);
}
