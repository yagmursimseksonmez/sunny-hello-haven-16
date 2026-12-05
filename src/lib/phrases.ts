export type AccentId = "tr" | "hi" | "pl";

export interface Accent {
  id: AccentId;
  label: string;
  flag: string;
}

export interface StepSpelling {
  text: string;
  tip: string;
}

export interface Phrase {
  id: string;
  german: string;
  meaning: string;
  steps: Record<AccentId, [StepSpelling, StepSpelling]>;
}

export const ACCENTS: Array<Accent> = [
  { id: "tr", label: "Turkish", flag: "🇹🇷" },
  { id: "hi", label: "Hindi", flag: "🇮🇳" },
  { id: "pl", label: "Polish", flag: "🇵🇱" },
];

export const STEP_NAMES = ["Your sounds", "The bridge", "Real German"] as const;

export const PHRASES: Array<Phrase> = [
  {
    id: "morning",
    german: "Guten Morgen",
    meaning: "Good morning",
    steps: {
      tr: [
        { text: "Gutın Morgın", tip: "Read it like Turkish — the ı is close to the soft German e." },
        { text: "Guutın Morğın", tip: "Stretch the u, and let the r rumble softly in the throat like ğ." },
      ],
      hi: [
        { text: "Gootan Morgan", tip: "Say it like Hindi words — गूटन मॉर्गन." },
        { text: "Gooten Morrgen", tip: "Turn the last 'a' sounds into a quick, relaxed 'e'." },
      ],
      pl: [
        { text: "Gutn Morgn", tip: "Read it in Polish — almost swallow the e's." },
        { text: "Gúten Morgen", tip: "Make the u long, and use a throaty r instead of a rolled one." },
      ],
    },
  },
  {
    id: "name",
    german: "Ich heiße Anna",
    meaning: "My name is Anna",
    steps: {
      tr: [
        { text: "İş hayse Ana", tip: "Start with what feels natural — ş is fine for now." },
        { text: "İh hayse Anna", tip: "Soften ş into a breathy 'h', like hissing through a smile." },
      ],
      hi: [
        { text: "Ish haise Anna", tip: "Read it like Hindi — ‘ish’ is a good start." },
        { text: "Ikh haise Anna", tip: "Make 'ch' a light, airy sound — softer than ख." },
      ],
      pl: [
        { text: "Iś hajse Anna", tip: "Polish ś is a great starting point." },
        { text: "Ich hajse Anna", tip: "Move ś toward a soft ‘ch’ — further forward than Polish ch." },
      ],
    },
  },
  {
    id: "thanks",
    german: "Danke schön",
    meaning: "Thank you very much",
    steps: {
      tr: [
        { text: "Danke şön", tip: "Great news — Turkish ö is exactly the German ö!" },
        { text: "Danke şöön", tip: "Just make the ö a little longer." },
      ],
      hi: [
        { text: "Daanke shon", tip: "Read it as Hindi — दान्के शोन." },
        { text: "Danke shoen", tip: "Round your lips for 'o' but say 'e' — that's ö." },
      ],
      pl: [
        { text: "Danke szon", tip: "Read it as Polish first." },
        { text: "Danke szön", tip: "Round your lips like 'o' while saying 'e' for ö." },
      ],
    },
  },
  {
    id: "how",
    german: "Wie geht's?",
    meaning: "How are you?",
    steps: {
      tr: [
        { text: "Vi geyts?", tip: "German w sounds like Turkish v — easy!" },
        { text: "Vii geets?", tip: "Long i, and turn 'ey' into a pure long e." },
      ],
      hi: [
        { text: "Vee gayts?", tip: "Use व with your teeth on your lip." },
        { text: "Vee geets?", tip: "Keep 'ay' steady — don't glide at the end." },
      ],
      pl: [
        { text: "Wi gejts?", tip: "German w = Polish w. Perfect!" },
        { text: "Wii geets?", tip: "Make i long and keep the e pure, no 'j' glide." },
      ],
    },
  },
  {
    id: "sorry",
    german: "Entschuldigung",
    meaning: "Excuse me",
    steps: {
      tr: [
        { text: "Entşuldigung", tip: "Read it in Turkish — it already works well." },
        { text: "Ent-şul-di-gung", tip: "Stress the second part: ent-ŞUL-di-gung, and keep 'ng' nasal." },
      ],
      hi: [
        { text: "Entshooldigoong", tip: "Read it as Hindi — एन्टशुल्डिगुंग." },
        { text: "Ent-shool-di-gung", tip: "Stress 'shool' and end with a soft ङ, no hard g." },
      ],
      pl: [
        { text: "Entszuldigung", tip: "Read it in Polish." },
        { text: "Ent-szul-di-gung", tip: "Stress 'szul', and don't pronounce the final g — just 'ng'." },
      ],
    },
  },
];
