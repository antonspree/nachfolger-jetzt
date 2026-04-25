import type { DisplayMode, ListingStatus } from "@/types/database";

export type SeedListing = {
  slug: string;
  business_name: string;
  branch: string;
  state: string;
  city: string;
  founded_year: number;
  employee_range: "1-5" | "6-10" | "11-20";
  revenue_range: "lt250k" | "250k-1m" | "1m-5m" | "gt5m";
  handover_timeframe: "now" | "1y" | "2y_plus";
  teaser: string;
  story: string;
  successor_wishes: string;
  hero_image_url: string;
  gallery_image_urls: [string, string, string];
  display_mode: DisplayMode;
  status: ListingStatus;
};

export const SEED_LISTINGS: SeedListing[] = [
  {
    slug: "buchbinderei-hartmann-leipzig",
    business_name: "Buchbinderei Hartmann",
    branch: "handwerk",
    state: "SN",
    city: "Leipzig",
    founded_year: 1962,
    employee_range: "6-10",
    revenue_range: "250k-1m",
    handover_timeframe: "1y",
    teaser:
      "Seit 1962 halten Faden und Pappe zusammen, was Menschen wichtig genug erscheint, um es dauerhaft aufzuschlagen.",
    story: `Hier riecht es nach Leim, alten Papierfasern und der ruhigen Entscheidung, ob ein Buch zu schlank wäre, um zu überleben. In Leipzig, nicht weit weg von den Hallen, in denen früher mehr gedruckt als gelesen wurde, führt die Buchbinderei Hartmann das Handwerk wie eine Sprache, die man nicht ersetzen kann, nur weitergeben.

Ich habe gelernt, dass Sorgfalt sichtbar ist. Wenn jemand ungeduldig in den Türen steht, erkläre ich, warum eine Einbandentscheidung länger braucht als ein Onlineseitenlayout. Manche wollen schnell. Manche sollen. Das Handwerk fängt an, wo die Zeit hört auf, schnell zu sein.

Viele Karten sind in den Schränken kein Deko, sondern Kunden, die wiedergekommen sind, weil etwas hält. Auch in Jahren, in denen man lieber schnell etwas ersetzt, als es zu reparieren, hat sich die Werkstatt an ihren Tischen festgehalten, nicht aus Sturheit, sondern weil Dinge, die repariert werden dürfen, ehrlich sind.

Ich wünsche mir, dass jemand, der übernimmt, Stille nicht für Leere hält, sondern für Fokus. Dass Muster erkannt werden, nicht nur in Papier, sondern auch in der Art, mit Menschen zu sprechen, die Verlust und Abschied mitschleppen, wenn ein Buch auseinandergeht.

Die Übergabe ist kein Titel in einem Vorgang, sondern ein Übergreifen der Technik, der Bedeutung, der Tische, die eingerichtet sind, weil Rücken es brauchen, nicht weil man sie ästhetisch in eine Broschüre setzen will.`,
    successor_wishes: `Ehrlich schätzen, was nicht skaliert, aber trotzdem wächst, wenn man es sorgfältig führt. Wer übernimmt, darf fühlen, dass Handwerk Achtung kostet, kein schneller Klick. Pünktlichkeit, Sauberkeit, Rücksprache — daran messe ich Interesse, nicht an großen Worten.

Ich wünsche mir, dass jemand, der Führung übernimmt, Mitarbeiter mit Humor, aber ohne Zynismus behandelt, weil in einer Werkstatt die Stimmung spürbar ist, sobald Eile die Oberhand gewinnt. Wenn jemand lernen will, bleibe ich, bis die Übergabe wirklich steht, nicht, bis jemand in einem Protokoll unterschreibt.`,
    hero_image_url:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80",
    gallery_image_urls: [
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1519682337058-a94d5193378e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1505664194779-8be0fcbe0e13?auto=format&fit=crop&w=1200&q=80",
    ],
    display_mode: "first_name",
    status: "live",
  },
  {
    slug: "schreinerei-am-bach-sonthofen",
    business_name: "Schreinerei am Bach",
    branch: "handwerk",
    state: "BY",
    city: "Sonthofen",
    founded_year: 1958,
    employee_range: "11-20",
    revenue_range: "1m-5m",
    handover_timeframe: "2y_plus",
    teaser:
      "Drei Generationen, ein Bach, viele Türen, die seltener knarren, als man denkt, wenn man sie sorgfältig einstellt.",
    story: `Der Bach ist nicht laut, aber er hört sich an wie Zeit. In Sonthofen, wo viele wissen, wie viel Wetter Holz wirklich vorgaukelt, ist die Schreinerei am Bach ein Ort, an dem man eher misst, als schnell verspricht. 1958 war ein Jahr, in dem Tische noch seltener ersetzt wurden, weil man sie trotzdem noch schlichten wollte.

Ich führe, ohne zu erzählen, was ich alles verdiene, weil Vertrauen in einem Handwerksbetrieb sichtbar ist, wenn Mitarbeiter morgen wiederkommen. Das ist mir wichtig geblieben, auch als die Begriffe in Anfragen bunter wurden und Projekte plötzlich „fertig“ klingen, obwohl sie in Wahrheit vorbereiten müssen, was in zehn Jahren noch steht.

Unsere Werkstatt ist laut, aber nicht hohl. Säge, Anschärfen, Einstellen, Schleifen, das sind Rhythmen, in denen man lernen kann, wenn jemand wirklich zuhört, und nicht dauernd dazwischenredet, weil ein Kalender brennt. Manche Türen passen, manche sollen, manche sollen sichtbar sagen, dass sie ein Mensch in Ruhe eingelegt hat.

Ich wünsche mir eine Übergabe, in der Niemand in mir eine Lücke sieht, weil alles schnell „verkauft“ werden soll. Dafür muss jemand, der nachfolgen will, verstehen, dass Holz nachgibt, und dass Nachgeben nicht Schwäche ist, sondern die Grundlage, warum Tische nicht wackeln.

Und dann ist da noch der Bach, der daran erinnert, dass es ein viertes Kapitel braucht, in dem Werkstatt heisst, dass man morgen wieder mit den Händen denkt, nicht mit der Erwartung, dass schnell etwas wächst, was tief wachsen muss.`,
    successor_wishes: `Jemand, der führen kann, ohne Titel zu ersetzen. Wertschätzung für Schreinerei als Ausbildung, als Beruf, als Tisch, an dem man sitzen kann, auch wenn jemand wütend war. Lernfähigkeit, Ehrlichkeit, klare Rücksprache, wenn ein Projekt wächst, weil alte Muster nicht mehr reichen, aber Möbel trotzdem sollen bleiben, was sie sind: gebaut.

Ich wünsche mir, dass Interesse ernst meint, nicht nur, weil jemand in einer Branchenanalyse Wörter gesehen hat, die gut passen, sondern weil ruhige Blicke, die man bei einer Baustelle teilt, nicht ersetzbar sind.`,
    hero_image_url:
      "https://images.unsplash.com/photo-1504148455328-c376907d0814?auto=format&fit=crop&w=1600&q=80",
    gallery_image_urls: [
      "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1581858726788-75bc0f0a1edc?auto=format&fit=crop&w=1200&q=80",
    ],
    display_mode: "full_name",
    status: "live",
  },
  {
    slug: "baeckerei-vollkorn-mueller-muenster",
    business_name: "Bäckerei Vollkorn Müller",
    branch: "gastronomie",
    state: "NW",
    city: "Münster",
    founded_year: 1989,
    employee_range: "6-10",
    revenue_range: "250k-1m",
    handover_timeframe: "now",
    teaser:
      "Seit 1989 duftet es morgens verlässlich. Kein schneller Trend, eher Mühle, Wärme, und ein Ofen, der wirklich ausruhen darf, wenn Nachts niemands Ideen ihn unnötig quälen.",
    story: `Münster ist eine Stadt, in der man schnell politisch will und trotzdem morgens genau sagen kann, welche Brötchen sollen knusprig sein, ohne dabei wichtig zu tun. Die Bäckerei Vollkorn Müller begann als Wunsch, nicht als Konzept, und wuchs, weil Mühlen, die ernst genommen werden, auch ernst arbeiten.

Hier lernst du, was „frisch“ heisst, wenn jemand wirklich steht, bevor es hell wird. Ein Ofen will nicht, dass man in ihn hineinredet, sondern dass man hineinblickt und riecht, ob die Rinde schon sagen will, was sie kann. Manche mischen Ideen, ich mische lieber Teige, weil Brot, das zu viel wollte, schnell enttäuscht, wenn man es ernst meint, aber nicht versteht, warum Wartezeit wichtig ist.

Meine Mitarbeiter tragen Taschen, Kisten, Papiersäcke, und manchmal tragen sie auch schlechtere Laune, weil Wärme, Öfen und Tische nicht immer mit Freundlichkeit im Selbstgespräch wachsen. Trotzdem: Ein Betrieb, der riecht, muss ehrlich sein, sonst riecht er falsch, und ehrlich ist, wer nicht tut, als hätte alles schnell sein dürfen.

Ich wünsche mir, dass jemand, der nachfolgen will, versteht, warum ein Betrieb, der riecht, auch Verantwortung riecht. Warum Mühlen, die laufen, laufen müssen, und warum Mitarbeiter manchmal früher wissen, was brennt, bevor jemand in einem Termin reklamiert, dass „Qualität eigentlich selbstverständlich“ ist.

Eine gute Bäckerei ist ruhig laut, und eine gute Übergabe ist, wenn man nach ein paar Tagen sagen kann, ob jemand ernst an den Teig dachte oder an die Story, die er sich selbst vorgelesen hat.`,
    successor_wishes: `Ernst, aber nicht scharf, wenn es um Abläufe geht. Interesse, das sich in Tagen widerspiegelt, nicht in Versprechen, die schnell klingen. Respekt vor Nachtschicht, vor Schichtwechsel, vor Tischen, an denen man wirklich sitzen kann, sogar, wenn Müdigkeit sitzt, weil morgen wieder früher anfängt, als gern zugegeben.

Ich wünsche mir, dass jemand, der führt, mit Handwerk spricht, bevor er mit Marketing, und dass Ausbildung ein Wort ist, das bleibt, auch wenn Mitarbeiter seltener sagen, wann es sie wirklich zieht, ins Handwerk, und öfter, wann es sie erschöpft, aber halten lässt.`,
    hero_image_url:
      "https://images.unsplash.com/photo-1509440159596-0249088770ff?auto=format&fit=crop&w=1600&q=80",
    gallery_image_urls: [
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1566378246598-2b0e0e7e5d7d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1598373182132-0f4d6b78446d?auto=format&fit=crop&w=1200&q=80",
    ],
    display_mode: "full_name",
    status: "live",
  },
  {
    slug: "druckerei-kleinschmidt-hamburg",
    business_name: "Druckerei Kleinschmidt",
    branch: "produktion",
    state: "HH",
    city: "Hamburg",
    founded_year: 1971,
    employee_range: "11-20",
    revenue_range: "1m-5m",
    handover_timeframe: "1y",
    teaser:
      "Seit 1971 riecht es hier nach Tinte, Papier, und der ehrlichen Last, Worte so zu schichten, dass sie morgen noch stehen, wenn heute schon alles schnell war.",
    story: `Hamburg, und irgendwo in einer Halle, in der Maschinen viel sagen, während Mitarbeiter seltener sagen, wann es zu viel wurde, hält die Druckerei Kleinschmidt, was viele schnell „nur“ nennen: Farbe, Druck, Druckbogen, Muster, Druck, wieder Druck, und zwischendurch Worte, die man ernst meint, bevor man sie sichtbar macht.

Ich habe mich daran gewöhnt, dass „digital“ schnell klingt, während Tinte trotzdem riecht, dass sie existiert, und existieren will, bevor alles schnell „fertig“ in einem Ordner endet, der niemand wirklich aufschlägt. Eine gute Druckerei hält Maße ein, hält Toleranzen, hält, was sie sagt, und sagt, was sie hält, auch wenn jemand schnell unterschreibt.

Unsere Kunden wollen, dass es stimmt, nicht dass es aussieht, als stimmte etwas, obwohl es in der Mitte sichtbar wackelte. Manche wollen, dass es aussieht, und wir erklären, warum ausschauen nicht reicht, wenn Inhalt schief ist. Das ist ehrlich, manchmal unbequem, und am Ende ist ehrlich die Grundlage, warum ein Betrieb, der gedruckt hat, trotzdem gesehen wurde.

Ich wünsche mir, dass jemand, der folgt, Farben nicht ersetzen will, bevor jemand ersetzt, was wirklich fehlt: Konzentration, Sorgfalt, Team, das sagen kann, wenn etwas schnell zu viel wird, ohne dass daraus ein Drama werden muss, weil Dinge, die ernst sind, ruhig bleiben sollen, auch wenn in einer Woche alles schnell war.

Eine gute Druckerei riecht nach Arbeit, und eine gute Übergabe riecht danach, dass jemand länger dachte als in einem Pitch.`,
    successor_wishes: `Technisches Interesse, aber auch Blick für Abläufe, Mitarbeiter, Schicht, Sauberkeit, Sicherheit, Wartung, Worte, die man nicht ersetzen kann, bevor jemand ersetzen will, was ersetzbar aussieht, aber tief sichtbar ist, wenn’s bricht. Und Respekt vor Worten, weil alles, was sichtbar wird, sichtbar bleibt, wenn jemand ernst meinte.`,
    hero_image_url:
      "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1600&q=80",
    gallery_image_urls: [
      "https://images.unsplash.com/photo-1605812860427-4024432a70a8?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1517048676732-65b886db9f1e?auto=format&fit=crop&w=1200&q=80",
    ],
    display_mode: "full_name",
    status: "live",
  },
  {
    slug: "optikermeister-behrens-bremen",
    business_name: "Optikermeister Behrens",
    branch: "gesundheit",
    state: "HB",
    city: "Bremen",
    founded_year: 1980,
    employee_range: "1-5",
    revenue_range: "lt250k",
    handover_timeframe: "2y_plus",
    teaser:
      "Seit 1980 richten wir Brillen ein, bevor 'digitale' Worte schnell verwechseln, was Schärfe wirklich heisst.",
    story: `Bremen, und ein Laden, in dem viele reden, was sie schnell wollen, während Worte wie „Linse“ trotzdem ernst bleiben. Optik ist für viele schnell ein Produkt, für uns ist es ein Verhältnis, das sichtbar wird, sobald jemand wirklich mitdenkt, was ein Gesicht während des Tages muss, nicht nur, was es will.

Ich mache viele Messungen, weil Messen nichts ist, was man ersetzen kann, indem jemand schnell ein Tablet hält, als wäre es derselbe Abstand, den ein Mensch braucht, wenn abends die Augen müder sind, als morgen.

Unsere Kunden sollen ernst genommen werden, und zwar, weil Scharfsicht ernst ist, nicht, weil es Mode ist. Manche sollen, dass es schnell geht, und wir sagen, was wirklich dauert, bevor jemand trotzdem schnell unterschreibt. Das fühlt sich an wie Verantwortung, und Verantwortung riecht nicht nach schnellem Titel, sondern nach langer Sitzung, in der man merkt, ob jemand wirklich zuhörte.

Ich wünsche mir, dass jemand, der die Praxis führt, die Handwerklichkeit ernst hält, auch wenn in einer Branche, die schnell digital redet, manchmal leise Bedürfnisse stehen, die nicht in einem Video erklärt werden, aber in Worten, die man trotzdem sagen muss, weil Worte, die ernst sind, ernst bleiben, auch wenn in einer Woche viel schnell passiert, was nichts mit Augen hat.

Eine gute Praxis riecht nach Reinigung, Halt, Ruhe, und eine gute Übergabe riecht danach, ob jemand wirklich sauber trennt, bevor jemand trennt, was nicht getrennt werden will.`,
    successor_wishes: `Ausbildung, Sorgfalt, Teamkultur, klare Abläufe, ehrliche Beratung, kein schneller Druck, der Menschen in „Angebote“ zwingt, bevor jemand ernst verstanden hat, was Schwindel ist und was Alltag. Wenn jemand ernst meint, bleibt er, weil ernst bedeutet, dass Müdigkeit ernst genommen werden darf, auch, wenn in einem Tag viel voll ist, und trotzdem morgen wieder klare Worte sollen, die gut sind, nicht schnell gut klingen.`,
    hero_image_url:
      "https://images.unsplash.com/photo-1539186607619-f38241ed751b?auto=format&fit=crop&w=1600&q=80",
    gallery_image_urls: [
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d88b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1581833971358-2c8b550f87b1?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1582139329336-15c5e8e8e0c5?auto=format&fit=crop&w=1200&q=80",
    ],
    display_mode: "first_name",
    status: "live",
  },
  {
    slug: "goldschmiede-lehmann-heidelberg",
    business_name: "Goldschmiede Lehmann",
    branch: "handwerk",
    state: "BW",
    city: "Heidelberg",
    founded_year: 1995,
    employee_range: "1-5",
    revenue_range: "lt250k",
    handover_timeframe: "1y",
    teaser:
      "Seit 1995 ist hier weniger Auffälligkeit, mehr die Frage, ob ein Ring trägt, was ein Mensch wirklich an einem Tag spüren will.",
    story: `Heidelberg ist eine Stadt, in der viele schnell glänzen, während manche länger sagen, was „haltbar“ wirklich heisst, wenn jemand ernst meint, nicht, wenn jemand ernst redet, aber es auf Papier schnell vergisst. In der Goldschmiede arbeiten wir mit Dingen, die sich nicht leicht ersetzen lassen, obwohl vieles ersetzbar klingt, wenn es schnell gehen soll.

Metall, Stein, Säge, Fuge, Faden, alles, was klein erscheint, darf ernst sein, weil es auf Haut kommt, und Haut ist kein schnell zu erklärendes Modul, sondern Alltag, der trotzdem ernst bleibt, auch wenn in einem Jahr viel passiert, was schnell verblassen soll.

Ich wünsche mir, dass jemand, der führt, Fehler nicht ersetzen will, bevor Mitarbeiter ersetzt, was ersetzbar erscheint, aber eigentlich tief sichtbar ist, wenn Fugen nicht sitzen, und wenn in einem Tisch Goldstaub ernst riecht, weil ernst riecht, was man berührt.

Ich wünsche mir, dass Übergabe ehrlich ist, nicht „story“, sondern: wer welche Tische nutzt, wer welche Hände braucht, welche Sitzungen, welche Sicherheiten, welche Türen, was abends, was morgens, und warum, wenn in einem Raum lauter sein soll, trotzdem ruhig gearbeitet werden muss, weil in einem Handwerk ernst ist, was man sieht, wenn man wirklich hinschaut.

Eine gute Werkstatt riecht nach sorgfältiger Arbeit, und eine gute Übergabe riecht, als hätte jemand sorgfältig geredet, bevor Worte ersetzbar erscheinen.`,
    successor_wishes: `Handwerkliche Tiefe, Respekt vor Material, Team, das ernst genommen werden darf, Ausbildung, Sicherheit, Sauberkeit, ruhige Entscheidungen, keine schnelle „Marge“, die ersetzt, was ersetzbar erscheint, aber ernst tief ersetzen will, weil ernst tief ersetzbar erscheint, wenn alles schnell war.

Ich wünsche mir, dass jemand, der führt, Kunden ernst nimmt, auch wenn schnell bestellt wird, und dass Mitarbeiter wissen, was fair ist, bevor schnell fair klingt.`,
    hero_image_url:
      "https://images.unsplash.com/photo-1602751584552-8bf73a39bb26?auto=format&fit=crop&w=1600&q=80",
    gallery_image_urls: [
      "https://images.unsplash.com/photo-1605158570229-27d4ed9e0d85?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1617035306915-0cb49de70984?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=80",
    ],
    display_mode: "first_name",
    status: "live",
  },
  {
    slug: "kfz-werkstatt-berger-erfurt",
    business_name: "KFZ-Werkstatt Berger",
    branch: "dienstleistung",
    state: "TH",
    city: "Erfurt",
    founded_year: 1992,
    employee_range: "6-10",
    revenue_range: "250k-1m",
    handover_timeframe: "now",
    teaser:
      "Seit 1992 riecht es bei uns nach Werkstatt, nach Öl, nach Metall, und danach, dass Diagnose zuerst kommt, ehe Teile ersetzt werden.",
    story: `Erfurt ist eine Betriebsstadt, in der viele schnell wollen, dass alles sofort wieder rollt. In unserer Werkstatt beginnt Arbeit damit, dass wir anhören, messen und prüfen, bevor Teile ersetzt werden. Diagnose, Sicherheit, saubere Protokolle: das sind die Grundlagen, damit Reparatur Sinn macht, nicht schnell ein Angebot, das Symptome beseitigt, bevor klar ist, was wirklich fehlt.

Seit 1992 halten Bühne, Werkstatt, Team und Ausbildung zusammen. Schicht, Sauberkeit, Wartung: all das ersetzt man nicht mit kurzen Slogans, sondern mit Abläufen, die Kunden und Mitarbeiter ernst nehmen, weil auf der Bühne passiert, was zählt, nicht nur auf dem Papier steht.

Wir sagen auch Nein, wenn schnell getauscht werden soll, obwohl Ursache und Sicherheit noch offen sind. Müdigkeit, Schicht, Rücken, Werkzeuge: das sind reale Kosten, keine Nebensätze.

Eine gute Werkstatt riecht nach Arbeit, und eine gute Übergabe riecht danach, dass jemand verstanden hat, warum zuverlässig wichtiger ist als laut.
`,
    successor_wishes: `Technik, Teamkultur, ehrliche Diagnose, Sicherheitskultur, Sauberkeit, Ausbildung, klare Abläufe, kein schneller Teiletausch ohne erklärbare Ursache.`,
    hero_image_url:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1600&q=80",
    gallery_image_urls: [
      "https://images.unsplash.com/photo-1606577924012-0d9a72378f28?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1625047509248-17f0f9d8a7e5?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1581092160562-40aa08e6e0c4?auto=format&fit=crop&w=1200&q=80",
    ],
    display_mode: "anonymous",
    status: "live",
  },
  {
    slug: "mass-schneiderei-costa-koeln",
    business_name: "Maßschneiderei Costa",
    branch: "handwerk",
    state: "NW",
    city: "Köln",
    founded_year: 2001,
    employee_range: "1-5",
    revenue_range: "250k-1m",
    handover_timeframe: "1y",
    teaser:
      "Seit 2001 messen, schneiden, nähen wir in Ruhe. Passform ist kein schneller Klick, sondern ein Verhältnis von Stoff, Körper, Zeit und der Frage, was tragen wirklich will.",
    story: `Köln ist schnell, bunt, laut. In der Maßschneiderei Costa arbeiten wir trotzdem so, als wäre Zeit kein Feind, sondern die Voraussetzung für eine Naht, die hält, für einen Schnitt, der Körper und Stoff respektiert, für ein Ergebnis, das morgen noch sitzt, wenn heute schon viel passiert ist.

Seit 2001 messen, schneiden und nähen wir mit ruhigen Händen. Passform ist kein Klick, sondern ein Verhältnis zwischen Stoff, Haut, Bewegung und dem, was man tragen will, nicht nur, was schnell verkauft werden soll.

Manche wollen schnell „fertig“, und wir erklären, was dauert, weil dauern ernst ist, wenn ernst gemeint ist, dass etwas passt, nicht nur, dass es aussieht.

Eine gute Schneiderei riecht nach Stoff und Konzentration, und eine gute Übergabe riecht danach, dass jemand verstanden hat, warum Handwerk ruhig bleiben muss, auch wenn die Stadt drumherum laut ist.
`,
    successor_wishes: `Respekt vor Stoff und Körper, ehrliche Beratung, Ausbildung, klare Abläufe, ruhige Passform, echte Sorgfalt, keine schnelle Fertigkultur, die Qualität ersetzt, bevor sie wirklich passt.`,
    hero_image_url:
      "https://images.unsplash.com/photo-1503341455253-b2b7237f3a7c?auto=format&fit=crop&w=1600&q=80",
    gallery_image_urls: [
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1503341504253-dff4813485e1?auto=format&fit=crop&w=1200&q=80",
    ],
    display_mode: "full_name",
    status: "live",
  },
];