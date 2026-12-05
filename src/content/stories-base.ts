import type { AccentId, StoryId } from "@/content/types";

export interface BaseSentence {
  de: string;
  en: string;
}

export interface BaseStory {
  id: StoryId;
  emoji: string;
  /** Accent whose culture the story is about; "de" for life in Germany. */
  culture: AccentId | "de";
  titleDe: string;
  titles: Record<AccentId, string>;
  /** Warm background for the card, as a CSS color. */
  tint: string;
  sentences: Array<BaseSentence>;
}

export const STORIES: Array<BaseStory> = [
  {
    id: "diwali",
    emoji: "🪔",
    culture: "hi",
    titleDe: "Diwali in Berlin",
    tint: "oklch(0.88 0.1 75)",
    titles: { hi: "बर्लिन में दिवाली", tr: "Berlin'de Divali", pl: "Diwali w Berlinie", us: "Diwali in Berlin", es: "Diwali en Berlín", fr: "Diwali à Berlin", ru: "Дивали в Берлине" },
    sentences: [
      { de: "Heute ist Diwali.", en: "Today is Diwali." },
      { de: "Ich zünde Kerzen in meiner Wohnung in Berlin an.", en: "I light candles in my apartment in Berlin." },
      { de: "Meine Nachbarin klopft an die Tür und fragt, was wir feiern.", en: "My neighbor knocks on the door and asks what we are celebrating." },
      { de: "Ich lade sie ein und gebe ihr Süßigkeiten.", en: "I invite her in and give her sweets." },
      { de: "Sie sagt: „Das schmeckt wunderbar!“ Jetzt feiern wir zusammen.", en: "She says: “This tastes wonderful!” Now we celebrate together." },
    ],
  },
  {
    id: "tee",
    emoji: "🫖",
    culture: "tr",
    titleDe: "Tee bei Oma",
    tint: "oklch(0.85 0.09 35)",
    titles: { hi: "दादी के घर चाय", tr: "Babaannemde Çay", pl: "Herbata u babci", us: "Tea at Grandma's", es: "Té en casa de la abuela", fr: "Le thé chez mamie", ru: "Чай у бабушки" },
    sentences: [
      { de: "Jeden Sonntag trinke ich Tee mit meiner Oma.", en: "Every Sunday I drink tea with my grandma." },
      { de: "Sie macht den Tee in einer kleinen Kanne, wie in Istanbul.", en: "She makes the tea in a small pot, like in Istanbul." },
      { de: "Heute bringe ich meine deutsche Freundin Lena mit.", en: "Today I bring my German friend Lena along." },
      { de: "Lena trinkt drei Gläser und lacht.", en: "Lena drinks three glasses and laughs." },
      { de: "Meine Oma sagt: „Jetzt bist du Familie.“", en: "My grandma says: “Now you are family.”" },
    ],
  },
  {
    id: "pierogi",
    emoji: "🥟",
    culture: "pl",
    titleDe: "Pierogi an Heiligabend",
    tint: "oklch(0.9 0.06 90)",
    titles: { hi: "क्रिसमस की पूर्व संध्या पर पिरोगी", tr: "Noel Arifesinde Pierogi", pl: "Pierogi w Wigilię", us: "Pierogi on Christmas Eve", es: "Pierogi en Nochebuena", fr: "Des pierogi le soir de Noël", ru: "Вареники в Сочельник" },
    sentences: [
      { de: "An Heiligabend machen wir Pierogi.", en: "On Christmas Eve we make pierogi." },
      { de: "Meine Mutter rollt den Teig, und ich fülle ihn mit Kartoffeln und Käse.", en: "My mother rolls the dough, and I fill it with potatoes and cheese." },
      { de: "Wir lassen einen Teller auf dem Tisch frei, für einen Gast.", en: "We leave one plate on the table empty, for a guest." },
      { de: "Dieses Jahr kommt mein Kollege aus Berlin.", en: "This year my colleague from Berlin comes." },
      { de: "Er isst zwölf Pierogi und sagt: „Nächstes Jahr komme ich wieder.“", en: "He eats twelve pierogi and says: “Next year I'm coming again.”" },
    ],
  },
  {
    id: "thanksgiving",
    emoji: "🦃",
    culture: "us",
    titleDe: "Thanksgiving in Berlin",
    tint: "oklch(0.84 0.1 55)",
    titles: { hi: "बर्लिन में थैंक्सगिविंग", tr: "Berlin'de Şükran Günü", pl: "Święto Dziękczynienia w Berlinie", us: "Thanksgiving in Berlin", es: "Acción de Gracias en Berlín", fr: "Thanksgiving à Berlin", ru: "День благодарения в Берлине" },
    sentences: [
      { de: "Im November feiern wir Thanksgiving, auch in Berlin.", en: "In November we celebrate Thanksgiving, even in Berlin." },
      { de: "Ich koche einen großen Truthahn für meine Freunde.", en: "I cook a big turkey for my friends." },
      { de: "Meine deutschen Kollegen haben das noch nie gefeiert.", en: "My German colleagues have never celebrated it." },
      { de: "Jeder sagt, wofür er dankbar ist.", en: "Everyone says what they are thankful for." },
      { de: "Am Ende sagt Jonas: „Ich bin dankbar für diesen Kuchen!“", en: "At the end Jonas says: “I'm thankful for this cake!”" },
    ],
  },
  {
    id: "trauben",
    emoji: "🍇",
    culture: "es",
    titleDe: "Die zwölf Trauben",
    tint: "oklch(0.84 0.08 330)",
    titles: { hi: "बारह अंगूर", tr: "On İki Üzüm", pl: "Dwanaście winogron", us: "The Twelve Grapes", es: "Las doce uvas", fr: "Les douze raisins", ru: "Двенадцать виноградин" },
    sentences: [
      { de: "An Silvester essen wir in Spanien zwölf Trauben.", en: "On New Year's Eve in Spain we eat twelve grapes." },
      { de: "Um Mitternacht isst man bei jedem Glockenschlag eine Traube.", en: "At midnight you eat one grape with every chime of the bell." },
      { de: "Meine Berliner Freunde lachen, weil es so schnell geht.", en: "My Berlin friends laugh because it goes so fast." },
      { de: "Am Ende haben alle den Mund voll.", en: "In the end everyone has a full mouth." },
      { de: "Jede Traube bringt Glück für einen Monat.", en: "Each grape brings luck for one month." },
    ],
  },
  {
    id: "baguette",
    emoji: "🥖",
    culture: "fr",
    titleDe: "Das Baguette am Morgen",
    tint: "oklch(0.88 0.08 80)",
    titles: { hi: "सुबह की बैगेट", tr: "Sabah Bageti", pl: "Poranna bagietka", us: "The Morning Baguette", es: "La baguette de la mañana", fr: "La baguette du matin", ru: "Утренний багет" },
    sentences: [
      { de: "In Paris kaufe ich jeden Morgen ein frisches Baguette.", en: "In Paris I buy a fresh baguette every morning." },
      { de: "In Berlin finde ich zuerst nur dunkles Brot.", en: "In Berlin at first I only find dark bread." },
      { de: "Der Bäcker sagt: „Probieren Sie mal unser Roggenbrot!“", en: "The baker says: “Try our rye bread!”" },
      { de: "Es schmeckt anders, aber sehr gut.", en: "It tastes different, but very good." },
      { de: "Jetzt esse ich morgens Baguette und abends Roggenbrot.", en: "Now I eat baguette in the morning and rye bread in the evening." },
    ],
  },
  {
    id: "neujahr",
    emoji: "🎄",
    culture: "ru",
    titleDe: "Neujahr mit Olivier-Salat",
    tint: "oklch(0.86 0.07 150)",
    titles: { hi: "ओलिविए सलाद के साथ नया साल", tr: "Olivye Salatasıyla Yılbaşı", pl: "Nowy Rok z sałatką jarzynową", us: "New Year with Olivier Salad", es: "Año Nuevo con ensaladilla Olivier", fr: "Le Nouvel An avec la salade Olivier", ru: "Новый год с оливье" },
    sentences: [
      { de: "In Russland ist Neujahr das größte Fest des Jahres.", en: "In Russia, New Year is the biggest holiday of the year." },
      { de: "Meine Familie macht immer einen großen Olivier-Salat.", en: "My family always makes a big Olivier salad." },
      { de: "Um Mitternacht hören wir die Glocken und wünschen uns etwas.", en: "At midnight we hear the bells and make a wish." },
      { de: "Dieses Jahr feiere ich mit meinen Nachbarn in Berlin.", en: "This year I'm celebrating with my neighbors in Berlin." },
      { de: "Sie probieren den Salat und wollen sofort das Rezept.", en: "They try the salad and immediately want the recipe." },
    ],
  },
  {
    id: "sonntag",
    emoji: "🥨",
    culture: "de",
    titleDe: "Sonntag in Deutschland",
    tint: "oklch(0.86 0.08 60)",
    titles: { hi: "जर्मनी में रविवार", tr: "Almanya'da Pazar", pl: "Niedziela w Niemczech", us: "Sunday in Germany", es: "El domingo en Alemania", fr: "Le dimanche en Allemagne", ru: "Воскресенье в Германии" },
    sentences: [
      { de: "Am Sonntag sind in Deutschland fast alle Geschäfte zu.", en: "On Sunday almost all shops in Germany are closed." },
      { de: "Ich wollte Brot kaufen, aber der Supermarkt war geschlossen.", en: "I wanted to buy bread, but the supermarket was closed." },
      { de: "Mein Nachbar lacht und sagt: „Sonntag ist Ruhetag.“", en: "My neighbor laughs and says: “Sunday is a day of rest.”" },
      { de: "Er gibt mir ein Brötchen.", en: "He gives me a bread roll." },
      { de: "Seitdem kaufe ich am Samstag ein.", en: "Since then I do my shopping on Saturday." },
    ],
  },
  {
    id: "pfand",
    emoji: "♻️",
    culture: "de",
    titleDe: "Pfand ist Geld",
    tint: "oklch(0.88 0.07 130)",
    titles: { hi: "पफ़ांड यानी पैसा", tr: "Depozito Paradır", pl: "Kaucja to pieniądze", us: "Deposit Is Money", es: "El depósito es dinero", fr: "La consigne, c'est de l'argent", ru: "Залог — это деньги" },
    sentences: [
      { de: "In Deutschland bringt man leere Flaschen zurück in den Supermarkt.", en: "In Germany you take empty bottles back to the supermarket." },
      { de: "Für jede Flasche bekommt man ein bisschen Geld zurück.", en: "For each bottle you get a little money back." },
      { de: "Das nennt man Pfand.", en: "This is called a deposit (Pfand)." },
      { de: "Am Anfang habe ich alle Flaschen weggeworfen.", en: "At first I threw all the bottles away." },
      { de: "Jetzt sammle ich sie und kaufe mit dem Pfand ein Eis.", en: "Now I collect them and buy an ice cream with the deposit." },
    ],
  },
  {
    id: "puenktlich",
    emoji: "⏰",
    culture: "de",
    titleDe: "Pünktlich sein",
    tint: "oklch(0.87 0.07 230)",
    titles: { hi: "समय के पाबंद", tr: "Dakik Olmak", pl: "Punktualność", us: "Being on Time", es: "Ser puntual", fr: "Être à l'heure", ru: "Пунктуальность" },
    sentences: [
      { de: "In Deutschland ist man pünktlich.", en: "In Germany people are on time." },
      { de: "Mein Kollege sagt, das Meeting beginnt um neun Uhr.", en: "My colleague says the meeting starts at nine o'clock." },
      { de: "Ich komme um neun Uhr fünf, und alle warten schon.", en: "I arrive at five past nine, and everyone is already waiting." },
      { de: "Nur die Bahn darf zu spät kommen.", en: "Only the train is allowed to be late." },
      { de: "Seitdem bin ich immer fünf Minuten zu früh.", en: "Since then I'm always five minutes early." },
    ],
  },
];
