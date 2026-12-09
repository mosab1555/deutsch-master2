/* Deutsch Master - page-by-page transcription of the user's doutsch sheets.
 *
 * Source root: C:\Users\mosab\Pictures\doutsch
 * Files: 1.jpeg .. 17.jpeg (flat directory; no nested 1/2/.../17 folders).
 *
 * Entry tuple:
 *   [de, art, type, cat, ar?, plural?, note?]
 * - `ar` is omitted when the historical bank already has exactly one row for
 *   de+art; the generator copies that verified Arabic gloss and reports any
 *   entry it cannot resolve.
 * - `plural` is omitted when PLURAL_A/PLURAL_B already contains the noun.
 * - `note` records source verb forms, separable prefixes, alternatives or
 *   review flags without inventing data.
 *
 * Chapter assignment:
 * - printed "Kapitel N" heading where present;
 * - otherwise an unbroken continuation page of the same sheet packet;
 * - pages 5-7 are lesson/summary pages whose printed homework explicitly
 *   names Kapitel 2/2/3 and whose vocabulary restates that chapter.
 * Example sentences and homework lines are context, not vocabulary entries.
 */
"use strict";

const K1_K6 = [
  {
    file: "1.jpeg",
    page: 1,
    chapter: "K1",
    heading: "Kapitel 1: Guten Tag.",
    chapterBasis: "printed Kapitel heading",
    sections: [
      {
        name: "Verben",
        entries: [
          ["buchstabieren", "-", "فعل", "Common Verbs"],
          ["ergänzen", "-", "فعل", "Common Verbs"],
          ["gehen", "-", "فعل", "Common Verbs", null, null, "geht; ist gegangen"],
          ["grüßen", "-", "فعل", "Common Verbs"],
          ["heißen", "-", "فعل", "Common Verbs"],
          ["hören", "-", "فعل", "Common Verbs"],
          ["kennen", "-", "فعل", "Common Verbs"],
          ["kommen", "-", "فعل", "Common Verbs"],
          ["lernen", "-", "فعل", "Common Verbs"],
          ["lesen", "-", "فعل", "Common Verbs", null, null, "liest (ie)"],
          ["machen", "-", "فعل", "Common Verbs"],
          ["reagieren", "-", "فعل", "Common Verbs", "يرد - يتفاعل"],
          ["sagen", "-", "فعل", "Common Verbs"],
          ["schreiben", "-", "فعل", "Common Verbs", null, null, "hat geschrieben"],
          ["sein", "-", "فعل", "Common Verbs"],
          ["spielen", "-", "فعل", "Common Verbs"],
          ["sprechen", "-", "فعل", "Common Verbs", null, null, "spricht (i)"],
          ["variieren", "-", "فعل", "Common Verbs"],
          ["verabschieden", "-", "فعل", "Common Verbs"],
          ["verstehen", "-", "فعل", "Common Verbs", null, null, "hat verstanden"],
          ["wohnen", "-", "فعل", "Common Verbs"],
          ["zuordnen", "-", "فعل", "Common Verbs", null, null, "trennbares Verb: zu-"]
        ]
      },
      {
        name: "Nomen (das)",
        entries: [
          ["Befinden", "das", "اسم", "General", null, "Befinden", "Sg."],
          ["Butterbrot", "das", "اسم", "Food"],
          ["Gespräch", "das", "اسم", "General"],
          ["Handtuch", "das", "اسم", "Home"],
          ["Interview", "das", "اسم", "Work"],
          ["Kursplakat", "das", "اسم", "School"],
          ["Land", "das", "اسم", "Travel"],
          ["Redemittel", "das", "اسم", "School", null, "Redemittel"],
          ["Telefon", "das", "اسم", "General"],
          ["Verb", "das", "اسم", "School"],
          ["Wort", "das", "اسم", "School"],
          ["Würstchen", "das", "اسم", "Food", null, "Würstchen"],
          ["Würstel", "das", "اسم", "Food", null, "Würstel", "österreichisch"],
          ["W-Wort", "das", "اسم", "School"]
        ]
      },
      {
        name: "Nomen (der)",
        entries: [
          ["Dialog", "der", "اسم", "General"],
          ["Kindergarten", "der", "اسم", "Family"],
          ["Koffer", "der", "اسم", "Travel"],
          ["Nachname", "der", "اسم", "General"],
          ["Name", "der", "اسم", "General"],
          ["Punkt", "der", "اسم", "General"],
          ["Reiseführer", "der", "اسم", "Travel"],
          ["Text", "der", "اسم", "School"],
          ["Unterstrich", "der", "اسم", "School"],
          ["Vorname", "der", "اسم", "General"],
          ["Kranke", "der", "اسم", "Family", "المريض", "Kranken", "Paarform der/die Kranke; weibliche Form separat"],
          ["Kranke", "die", "اسم", "Family", "المريضة", "Kranken", "Paarform der/die Kranke; männliche Form separat"]
        ]
      },
      {
        name: "Nomen (die)",
        entries: [
          ["Antwort", "die", "اسم", "School"],
          ["Autobahn", "die", "اسم", "Travel"],
          ["E-Mail-Adresse", "die", "اسم", "General"],
          ["Entschuldigung", "die", "اسم", "General"],
          ["Flasche", "die", "اسم", "Food"],
          ["Nudel", "die", "اسم", "Food"],
          ["Person", "die", "اسم", "General"],
          ["Reiseführerin", "die", "اسم", "Travel"],
          ["Situation", "die", "اسم", "General"],
          ["Sprache", "die", "اسم", "Languages"],
          ["Stadt", "die", "اسم", "Travel"],
          ["Universität", "die", "اسم", "University"],
          ["Tabelle", "die", "اسم", "School"],
          ["Uni", "die", "اسم", "University"]
        ]
      },
      {
        name: "Weitere Wörter",
        entries: [
          ["Portugiese", "-", "اسم", "Languages", "برتغالي"],
          ["auf Deutsch", "-", "مفردات", "Languages", "باللغة الألمانية"],
          ["ander-", "-", "صفة", "Adjectives", "آخر"],
          ["auch", "-", "مفردات", "General"],
          ["aus", "-", "أداة", "General"],
          ["bekannt", "-", "صفة", "Adjectives"],
          ["bitte", "-", "مفردات", "General"],
          ["danke", "-", "مفردات", "General"],
          ["das", "-", "أداة", "General"],
          ["deutsch", "-", "صفة", "Languages"],
          ["ein bisschen", "-", "مفردات", "General"],
          ["formell", "-", "صفة", "Adjectives"],
          ["ganz", "-", "مفردات", "General"],
          ["gut", "-", "صفة", "Adjectives"],
          ["Herr", "-", "مفردات", "General", "السيد ..."],
          ["Frau", "-", "مفردات", "General", "السيدة ..."],
          ["in", "-", "أداة", "General"],
          ["informell", "-", "صفة", "Adjectives"],
          ["international", "-", "صفة", "Adjectives"],
          ["kurz", "-", "صفة", "Adjectives"],
          ["langsam", "-", "صفة", "Adjectives"],
          ["man", "-", "مفردات", "General"],
          ["minus", "-", "مفردات", "Numbers"],
          ["nicht", "-", "أداة", "General"],
          ["noch einmal", "-", "مفردات", "General"],
          ["oder", "-", "أداة", "General"],
          ["sehr", "-", "مفردات", "General"],
          ["und", "-", "أداة", "General"],
          ["zu", "-", "أداة", "General"],
          ["zu zweit", "-", "مفردات", "General"]
        ]
      }
    ]
  },
  {
    file: "2.jpeg",
    page: 2,
    chapter: "K1",
    heading: "",
    chapterBasis: "continuation of the Kapitel 1 packet (no new Kapitel heading; follows page 1 directly)",
    sections: [
      {
        name: "Begrüßung und Abschied",
        entries: [
          ["guten Morgen", "-", "مفردات", "General"],
          ["guten Tag", "-", "مفردات", "General"],
          ["guten Abend", "-", "مفردات", "General"],
          ["hallo", "-", "مفردات", "General"],
          ["auf Wiedersehen", "-", "مفردات", "General"],
          ["gute Nacht", "-", "مفردات", "General"],
          ["tschüs", "-", "مفردات", "General"],
          ["ciao", "-", "مفردات", "General"],
          ["bis bald", "-", "مفردات", "General"]
        ]
      },
      {
        name: "Fragewörter",
        entries: [
          ["was?", "-", "أداة", "General", "ما - ماذا؟"],
          ["wer?", "-", "أداة", "General", "مَن؟ (تسأل عن الفاعل العاقل)"],
          ["wie?", "-", "أداة", "General", "كيف؟"],
          ["wie geht's?", "-", "مفردات", "General"],
          ["wo?", "-", "أداة", "General", "أين؟"],
          ["woher?", "-", "أداة", "General", "من أين؟"],
          ["welch-?", "-", "أداة", "General", "أيّ؟"]
        ]
      },
      {
        name: "Die Sprachen",
        entries: [
          ["Arabisch", "-", "اسم", "Languages"],
          ["Bulgarisch", "-", "اسم", "Languages"],
          ["Deutsch", "-", "اسم", "Languages"],
          ["Englisch", "-", "اسم", "Languages"],
          ["Französisch", "-", "اسم", "Languages"],
          ["Indonesisch", "-", "اسم", "Languages"],
          ["Italienisch", "-", "اسم", "Languages"],
          ["Japanisch", "-", "اسم", "Languages"],
          ["Polnisch", "-", "اسم", "Languages"],
          ["Portugiesisch", "-", "اسم", "Languages"],
          ["Rätoromanisch", "-", "اسم", "Languages"],
          ["Russisch", "-", "اسم", "Languages"],
          ["Serbisch", "-", "اسم", "Languages"],
          ["Spanisch", "-", "اسم", "Languages"],
          ["Türkisch", "-", "اسم", "Languages"],
          ["Ungarisch", "-", "اسم", "Languages"]
        ]
      },
      {
        name: "Die Länder",
        entries: [
          ["Schweiz", "die", "اسم", "Travel"],
          ["Türkei", "die", "اسم", "Travel"],
          ["Ukraine", "die", "اسم", "Travel"],
          ["USA", "die", "اسم", "Travel", "الولايات المتحدة الأمريكية", "USA", "Pluraletantum; im Quelleintrag (Pl.)"],
          ["Algerien", "-", "اسم", "Travel"],
          ["Brasilien", "-", "اسم", "Travel"],
          ["Deutschland", "-", "اسم", "Travel"],
          ["Frankreich", "-", "اسم", "Travel"],
          ["Griechenland", "-", "اسم", "Travel"],
          ["Italien", "-", "اسم", "Travel"],
          ["Japan", "-", "اسم", "Travel"],
          ["Marokko", "-", "اسم", "Travel"],
          ["Mexiko", "-", "اسم", "Travel"],
          ["Österreich", "-", "اسم", "Travel"],
          ["Polen", "-", "اسم", "Travel"],
          ["Portugal", "-", "اسم", "Travel"],
          ["Russland", "-", "اسم", "Travel"],
          ["Spanien", "-", "اسم", "Travel"],
          ["Thailand", "-", "اسم", "Travel"]
        ]
      }
    ]
  },
  {
    file: "3.jpeg",
    page: 3,
    chapter: "K2",
    heading: "Kapitel 2: Freunde, Kollegen und ich",
    chapterBasis: "printed Kapitel heading",
    sections: [
      {
        name: "Verben",
        entries: [
          ["achten", "-", "فعل", "Common Verbs"],
          ["ankreuzen", "-", "فعل", "Common Verbs", null, null, "trennbares Verb: an-"],
          ["ansehen", "-", "فعل", "Common Verbs", null, null, "hat angesehen; trennbar: an-"],
          ["antworten", "-", "فعل", "Common Verbs"],
          ["arbeiten", "-", "فعل", "Common Verbs"],
          ["berichten", "-", "فعل", "Common Verbs"],
          ["es gibt", "-", "فعل", "Common Verbs", "يوجد", null, "unpersönliche Wendung"],
          ["fahren", "-", "فعل", "Common Verbs", null, null, "fährt (ä); ist gefahren"],
          ["fotografieren", "-", "فعل", "Common Verbs"],
          ["freihaben", "-", "فعل", "Common Verbs", null, null, "trennbares Verb: frei-"],
          ["gehen", "-", "فعل", "Common Verbs", null, null, "ist gegangen"],
          ["haben", "-", "فعل", "Common Verbs"],
          ["joggen", "-", "فعل", "Common Verbs"],
          ["kochen", "-", "فعل", "Common Verbs"],
          ["lieben", "-", "فعل", "Common Verbs"],
          ["markieren", "-", "فعل", "Common Verbs"],
          ["merken", "-", "فعل", "Common Verbs"],
          ["nachsprechen", "-", "فعل", "Common Verbs", null, null, "trennbares Verb: nach-"],
          ["nennen", "-", "فعل", "Common Verbs", null, null, "hat genannt"],
          ["passen", "-", "فعل", "Common Verbs"],
          ["präsentieren", "-", "فعل", "Common Verbs"],
          ["reisen", "-", "فعل", "Common Verbs"],
          ["schwimmen", "-", "فعل", "Common Verbs", null, null, "ist geschwommen"],
          ["singen", "-", "فعل", "Common Verbs", null, null, "hat gesungen"],
          ["stehen", "-", "فعل", "Common Verbs", null, null, "hat gestanden"],
          ["studieren", "-", "فعل", "Common Verbs"],
          ["suchen", "-", "فعل", "Common Verbs"],
          ["tanzen", "-", "فعل", "Common Verbs"],
          ["tauschen", "-", "فعل", "Common Verbs"],
          ["unterstreichen", "-", "فعل", "Common Verbs", null, null, "hat unterstrichen"],
          ["sich verabreden", "-", "فعل", "Common Verbs", "يتفق على موعد", null, "reflexiv"],
          ["vergleichen", "-", "فعل", "Common Verbs", null, null, "hat verglichen"],
          ["wählen", "-", "فعل", "Common Verbs"],
          ["warten", "-", "فعل", "Common Verbs"],
          ["zusammenpassen", "-", "فعل", "Common Verbs", null, null, "trennbares Verb: zusammen-"]
        ]
      },
      {
        name: "Nomen (das)",
        entries: [
          ["Auto", "das", "اسم", "Travel"],
          ["Beispiel", "das", "اسم", "School"],
          ["Buch", "das", "اسم", "School"],
          ["Café", "das", "اسم", "Food"],
          ["Formular", "das", "اسم", "General"],
          ["Foto", "das", "اسم", "General"],
          ["Geburtsdatum", "das", "اسم", "General"],
          ["Geld", "das", "اسم", "Shopping"],
          ["Glas", "das", "اسم", "Food"],
          ["Hobby", "das", "اسم", "General"],
          ["Jahr", "das", "اسم", "Time"],
          ["Kapitel", "das", "اسم", "School"],
          ["Kino", "das", "اسم", "General"],
          ["Krankenhaus", "das", "اسم", "General"],
          ["Medikament", "das", "اسم", "General"],
          ["Museum", "das", "اسم", "Travel"],
          ["Restaurant", "das", "اسم", "Food"],
          ["Schwimmbad", "das", "اسم", "General"],
          ["Seminar", "das", "اسم", "University"],
          ["Stadion", "das", "اسم", "General"],
          ["Taxi", "das", "اسم", "Travel"],
          ["Theater", "das", "اسم", "General"],
          ["Übungsbuch", "das", "اسم", "School"],
          ["Wochenende", "das", "اسم", "Time"],
          ["Wörterbuch", "das", "اسم", "School"],
          ["Zimmer", "das", "اسم", "Home"]
        ]
      },
      {
        name: "Nomen (der)",
        entries: [
          ["Abend", "der", "اسم", "Time"],
          ["Beruf", "der", "اسم", "Work"],
          ["Club", "der", "اسم", "General"],
          ["Familienname", "der", "اسم", "General"],
          ["Freund", "der", "اسم", "Family"],
          ["Geburtsort", "der", "اسم", "General"],
          ["Kollege", "der", "اسم", "Work", "زميل", "Kollegen", "weibliche Form: die Kollegin"],
          ["Kommentar", "der", "اسم", "General"],
          ["Kurs", "der", "اسم", "School"],
          ["Kursraum", "der", "اسم", "School"],
          ["Lernwortschatz", "der", "اسم", "School"],
          ["Moment", "der", "اسم", "Time"],
          ["Nachmittag", "der", "اسم", "Time"],
          ["Patient", "der", "اسم", "General", null, "Patienten", "weibliche Form: die Patientin"],
          ["Platz", "der", "اسم", "General"],
          ["Schlüssel", "der", "اسم", "Home"],
          ["Sportclub", "der", "اسم", "General"],
          ["Stift", "der", "اسم", "School"],
          ["Student", "der", "اسم", "University", null, "Studenten", "weibliche Form: die Studentin"],
          ["Tag", "der", "اسم", "Time"],
          ["Termin", "der", "اسم", "Time"],
          ["Wochentag", "der", "اسم", "Time"],
          ["Wohnort", "der", "اسم", "Home"]
        ]
      },
      {
        name: "Nomen (die)",
        entries: [
          ["Adresse", "die", "اسم", "General"],
          ["Angabe", "die", "اسم", "General"],
          ["Anmeldung", "die", "اسم", "General"],
          ["E-Mail", "die", "اسم", "General"],
          ["Kollegin", "die", "اسم", "Work", "زميلة", "Kolleginnen", "weibliche Form: der Kollege"]
        ]
      }
    ]
  },
  {
    file: "4.jpeg",
    page: 4,
    chapter: "K2",
    heading: "",
    chapterBasis: "continuation of the Kapitel 2 packet (no new Kapitel heading; follows page 3 directly)",
    sections: [
      {
        name: "Nomen (die)",
        entries: [
          ["Farbe", "die", "اسم", "General"],
          ["Firma", "die", "اسم", "Work"],
          ["Form", "die", "اسم", "School"],
          ["Frage", "die", "اسم", "School"],
          ["Freundin", "die", "اسم", "Family"],
          ["Hausnummer", "die", "اسم", "Home"],
          ["Information", "die", "اسم", "General"],
          ["Lernkarte", "die", "اسم", "School"],
          ["Leute", "die", "اسم", "General", null, "Leute", "Pluraletantum (Pl.)"],
          ["Möglichkeit", "die", "اسم", "General"],
          ["Musik", "die", "اسم", "General", null, "Musik", "Sg."],
          ["Notiz", "die", "اسم", "School"],
          ["Postleitzahl", "die", "اسم", "General"],
          ["Rechnung", "die", "اسم", "Shopping"],
          ["Schule", "die", "اسم", "School"],
          ["Seite", "die", "اسم", "School"],
          ["Sensation", "die", "اسم", "General"],
          ["Spaghetti", "die", "اسم", "Food", null, "Spaghetti", "Pluraletantum (Pl.)"],
          ["Spritze", "die", "اسم", "General"],
          ["Straße", "die", "اسم", "Travel"],
          ["Stunde", "die", "اسم", "Time"],
          ["Tablette", "die", "اسم", "General"],
          ["Universität", "die", "اسم", "University"],
          ["Verabredung", "die", "اسم", "General"],
          ["Woche", "die", "اسم", "Time"],
          ["Zeichnung", "die", "اسم", "General"]
        ]
      },
      {
        name: "Adjektive und Adverbien",
        entries: [
          ["ab", "-", "أداة", "General", "ابتداءً من", null, "mit Dativ"],
          ["aber", "-", "أداة", "General"],
          ["alle", "-", "مفردات", "General"],
          ["alt", "-", "صفة", "Adjectives"],
          ["bei", "-", "أداة", "General", null, null, "mit Dativ"],
          ["bestimmt", "-", "مفردات", "General"],
          ["durch", "-", "أداة", "General", null, null, "mit Akkusativ"],
          ["eigene", "-", "صفة", "Adjectives", null, null, "Quelle: eigene, eigener"],
          ["eigener", "-", "صفة", "Adjectives", "خاص", null, "Quelle: eigene, eigener"],
          ["für", "-", "أداة", "General", null, null, "mit Akkusativ"],
          ["gegenseitig", "-", "صفة", "Adjectives"],
          ["gern", "-", "مفردات", "General"],
          ["groß", "-", "صفة", "Adjectives"],
          ["hier", "-", "مفردات", "General"],
          ["immer", "-", "مفردات", "Time"],
          ["ja", "-", "مفردات", "General"],
          ["nein", "-", "مفردات", "General", null, null, "umgangssprachlich auch nee, nö"],
          ["jede", "-", "مفردات", "General", null, null, "Quelle: jede, jeder; folgt ein Singular"],
          ["jeder", "-", "مفردات", "General", "كل", null, "Quelle: jede, jeder; folgt ein Singular"],
          ["leider", "-", "مفردات", "General"],
          ["lustig", "-", "صفة", "Adjectives"],
          ["männlich", "-", "صفة", "Adjectives", null, null, "Quelle: männlich X weiblich"],
          ["weiblich", "-", "صفة", "Adjectives", "أنثوي", null, "Quelle: männlich X weiblich"],
          ["mehrere", "-", "مفردات", "General"],
          ["meistens", "-", "مفردات", "Time"],
          ["mit", "-", "أداة", "General", null, null, "mit Dativ"],
          ["morgen", "-", "مفردات", "Time"],
          ["neu", "-", "صفة", "Adjectives"],
          ["noch", "-", "مفردات", "General"],
          ["oft", "-", "مفردات", "Time"],
          ["persönlich", "-", "صفة", "Adjectives"],
          ["pro", "-", "أداة", "General", null, null, "pro ..."],
          ["so", "-", "مفردات", "General"],
          ["super", "-", "صفة", "Adjectives"],
          ["toll", "-", "صفة", "Adjectives"],
          ["viel", "-", "مفردات", "General", null, null, "Quelle: viel, viele"],
          ["viele", "-", "مفردات", "General", "كثير", null, "Quelle: viel, viele"],
          ["von", "-", "أداة", "General", null, null, "mit Dativ"],
          ["von ... bis ...", "-", "مفردات", "General", "من ... إلى ..."],
          ["wirklich", "-", "مفردات", "General"],
          ["zu", "-", "أداة", "General"],
          ["blau", "-", "صفة", "Colors"],
          ["grün", "-", "صفة", "Colors"],
          ["rot", "-", "صفة", "Colors"]
        ]
      },
      {
        name: "die Berufe",
        entries: [
          ["Arzt", "der", "اسم", "Work", null, "Ärzte", "weibliche Form: die Ärztin"],
          ["Koch", "der", "اسم", "Work", null, "Köche", "weibliche Form: die Köchin"],
          ["Architekt", "der", "اسم", "Work", null, "Architekten", "weibliche Form: die Architektin"],
          ["Elektriker", "der", "اسم", "Work", null, "Elektriker", "weibliche Form: die Elektrikerin"],
          ["Erzieher", "der", "اسم", "Work", null, "Erzieher", "weibliche Form: die Erzieherin"],
          ["Friseur", "der", "اسم", "Work", null, "Friseure", "weibliche Form: die Friseurin"],
          ["Handwerker", "der", "اسم", "Work", null, "Handwerker", "weibliche Form: die Handwerkerin"],
          ["Informatiker", "der", "اسم", "Work", null, "Informatiker", "weibliche Form: die Informatikerin"],
          ["Ingenieur", "der", "اسم", "Work", null, "Ingenieure", "weibliche Form: die Ingenieurin"],
          ["Journalist", "der", "اسم", "Work", null, "Journalisten", "weibliche Form: die Journalistin"],
          ["Jurist", "der", "اسم", "Work", null, "Juristen", "weibliche Form: die Juristin"],
          ["Kellner", "der", "اسم", "Work", null, "Kellner", "weibliche Form: die Kellnerin"],
          ["Krankenpfleger", "der", "اسم", "Work", null, "Krankenpfleger", "weibliche Form: die Krankenpflegerin"],
          ["Lehrer", "der", "اسم", "Work", null, "Lehrer", "weibliche Form: die Lehrerin"],
          ["Mechaniker", "der", "اسم", "Work", null, "Mechaniker", "weibliche Form: die Mechanikerin"],
          ["Polizist", "der", "اسم", "Work", null, "Polizisten", "weibliche Form: die Polizistin"],
          ["Taxifahrer", "der", "اسم", "Work", null, "Taxifahrer", "weibliche Form: die Taxifahrerin"],
          ["Verkäufer", "der", "اسم", "Work", null, "Verkäufer", "weibliche Form: die Verkäuferin"]
        ]
      },
      {
        name: "Sports",
        entries: [
          ["Basketball", "der", "اسم", "General"],
          ["Fußball", "der", "اسم", "General"],
          ["Yoga", "der", "اسم", "General", "اليوغا", "Yoga", "Quelle: (der) Yoga"],
          ["Karate", "das", "اسم", "General"],
          ["Tennis", "das", "اسم", "General"],
          ["Zumba", "das", "اسم", "General"]
        ]
      },
      {
        name: "die Wochentage",
        entries: [
          ["Samstag", "der", "اسم", "Days"],
          ["Sonntag", "der", "اسم", "Days"],
          ["Montag", "der", "اسم", "Days"],
          ["Dienstag", "der", "اسم", "Days"],
          ["Mittwoch", "der", "اسم", "Days"],
          ["Donnerstag", "der", "اسم", "Days"],
          ["Freitag", "der", "اسم", "Days"]
        ]
      },
      {
        name: "Zahlen und weitere Wörter",
        entries: [
          ["einhundert", "-", "مفردات", "Numbers", null, null, "= hundert"],
          ["eintausend", "-", "مفردات", "Numbers", null, null, "= tausend"],
          ["Million", "die", "اسم", "Numbers"],
          ["Milliarde", "die", "اسم", "Numbers"],
          ["Satzmelodie", "die", "اسم", "School"],
          ["Endung", "die", "اسم", "School"],
          ["Artikelbild", "das", "اسم", "School"]
        ]
      }
    ]
  },
  {
    file: "5.jpeg",
    page: 5,
    chapter: "K2",
    heading: "",
    chapterBasis: "Kapitel 2 lesson/summary page; printed homework names Kapitel 2 and vocabulary restates Kapitel 2",
    sections: [
      {
        name: "Wortschatz und Redemittel",
        entries: [
          ["Sport", "der", "اسم", "General", "الرياضة", "Sport", "Sg."],
          ["Basketball", "der", "اسم", "General"],
          ["Karate", "das", "اسم", "General"],
          ["Yoga", "der", "اسم", "General", "اليوغا", "Yoga", "Quelle: der/das Yoga"],
          ["Fußball", "der", "اسم", "General"],
          ["Tennis", "das", "اسم", "General"],
          ["Zumba", "das", "اسم", "General"],
          ["im Moment", "-", "مفردات", "Time", "حاليًا"],
          ["morgen", "-", "مفردات", "Time"],
          ["von", "-", "أداة", "General"],
          ["Morgen", "der", "اسم", "Time"],
          ["ins Bett gehen", "-", "مفردات", "Home", "يذهب إلى السرير (ينام)"],
          ["von ... bis ...", "-", "مفردات", "General", "من ... إلى ..."],
          ["gern", "-", "مفردات", "General"],
          ["Beruf", "der", "اسم", "Work"],
          ["Wohnort", "der", "اسم", "Home"],
          ["Plural", "der", "اسم", "School", "الجمع"],
          ["Glas", "das", "اسم", "Food"],
          ["Woche", "die", "اسم", "Time"],
          ["Adresse", "die", "اسم", "General"],
          ["Spaghetti", "die", "اسم", "Food", null, "Spaghetti", "Pluraletantum (Pl.)"],
          ["nee oder nö", "-", "مفردات", "General", "لا (عامية)"],
          ["na", "-", "مفردات", "General", "لا (في الجنوب وفي النمسا)"]
        ]
      }
    ]
  },
  {
    file: "6.jpeg",
    page: 6,
    chapter: "K2",
    heading: "",
    chapterBasis: "Kapitel 2 lesson/summary page; job, number and form vocabulary belongs to the Kapitel 2 packet",
    sections: [
      {
        name: "Die Berufe",
        entries: [
          ["Verkäufer", "der", "اسم", "Work"],
          ["Lehrer", "der", "اسم", "Work"],
          ["Ingenieur", "der", "اسم", "Work"],
          ["Informatiker", "der", "اسم", "Work"],
          ["Friseur", "der", "اسم", "Work"],
          ["Architekt", "der", "اسم", "Work"],
          ["Arbeiter", "der", "اسم", "Work", "عامل"],
          ["Arzt", "der", "اسم", "Work"],
          ["Patient", "der", "اسم", "General"],
          ["Verkäuferin", "die", "اسم", "Work", "بائعة"],
          ["Lehrerin", "die", "اسم", "Work", "معلمة"],
          ["Ingenieurin", "die", "اسم", "Work", "مهندسة"],
          ["Informatikerin", "die", "اسم", "Work", "مهندسة IT"],
          ["Friseurin", "die", "اسم", "Work", "كوافيرة"],
          ["Architektin", "die", "اسم", "Work", "مهندسة معمارية"],
          ["Arbeiterin", "die", "اسم", "Work", "عاملة"],
          ["Ärztin", "die", "اسم", "Work", "طبيبة"],
          ["Patientin", "die", "اسم", "General", "مريضة"]
        ]
      },
      {
        name: "die Zahlen",
        entries: [
          ["zwanzig", "-", "مفردات", "Numbers", "عشرون"],
          ["dreißig", "-", "مفردات", "Numbers", "ثلاثون"],
          ["vierzig", "-", "مفردات", "Numbers", "أربعون"],
          ["fünfzig", "-", "مفردات", "Numbers", "خمسون"],
          ["sechzig", "-", "مفردات", "Numbers", "ستون"],
          ["siebzig", "-", "مفردات", "Numbers", "سبعون"],
          ["achtzig", "-", "مفردات", "Numbers", "ثمانون"],
          ["neunzig", "-", "مفردات", "Numbers", "تسعون"],
          ["einhundert", "-", "مفردات", "Numbers"],
          ["zweihundert", "-", "مفردات", "Numbers", "مئتان"],
          ["dreihundert", "-", "مفردات", "Numbers", "ثلاثمائة"],
          ["vierhundert", "-", "مفردات", "Numbers", "أربعمائة"],
          ["fünfhundert", "-", "مفردات", "Numbers", "خمسمائة"],
          ["sechshundert", "-", "مفردات", "Numbers", "ستمائة"],
          ["siebenhundert", "-", "مفردات", "Numbers", "سبعمائة"],
          ["achthundert", "-", "مفردات", "Numbers", "ثمانمائة"],
          ["neunhundert", "-", "مفردات", "Numbers", "تسعمائة"],
          ["eintausend", "-", "مفردات", "Numbers"],
          ["zweitausend", "-", "مفردات", "Numbers", "ألفان"],
          ["dreitausend", "-", "مفردات", "Numbers", "ثلاثة آلاف"],
          ["viertausend", "-", "مفردات", "Numbers", "أربعة آلاف"],
          ["fünftausend", "-", "مفردات", "Numbers", "خمسة آلاف"],
          ["sechstausend", "-", "مفردات", "Numbers", "ستة آلاف"],
          ["siebentausend", "-", "مفردات", "Numbers", "سبعة آلاف"],
          ["achttausend", "-", "مفردات", "Numbers", "ثمانية آلاف"],
          ["neuntausend", "-", "مفردات", "Numbers", "تسعة آلاف"],
          ["zehntausend", "-", "مفردات", "Numbers", "عشرة آلاف"],
          ["einhunderttausend", "-", "مفردات", "Numbers", "مائة ألف"],
          ["Million", "die", "اسم", "Numbers"],
          ["Milliarde", "die", "اسم", "Numbers"]
        ]
      },
      {
        name: "Ein Formular ausfüllen",
        entries: [
          ["Vorname", "der", "اسم", "General"],
          ["Nachname", "der", "اسم", "General"],
          ["Familienname", "der", "اسم", "General"],
          ["Adresse", "die", "اسم", "General"],
          ["Geburtsdatum", "das", "اسم", "General"],
          ["Geburtsort", "der", "اسم", "General"],
          ["Telefonnummer", "die", "اسم", "General", "رقم التليفون", "Telefonnummern"],
          ["Handynummer", "die", "اسم", "General", "رقم الموبايل", "Handynummern"]
        ]
      },
      {
        name: "Redemittel",
        entries: [
          ["von Beruf", "-", "مفردات", "Work", "بصفة / مهنة"],
          ["eine Stelle", "-", "مفردات", "Work", "وظيفة / مكان عمل"],
          ["frei haben", "-", "مفردات", "Work", "يكون لديه أجازة"],
          ["jeden Tag", "-", "مفردات", "Time", "كل يوم"],
          ["als", "-", "أداة", "General", "كـ (بصفة)"]
        ]
      }
    ]
  },
  {
    file: "7.jpeg",
    page: 7,
    chapter: "K3",
    heading: "",
    chapterBasis: "Kapitel 3 lesson/summary page; printed homework names Kapitel 3",
    sections: [
      {
        name: "Jahreszeiten und Monate",
        entries: [
          ["Frühling", "der", "اسم", "Months"],
          ["Sommer", "der", "اسم", "Months"],
          ["Herbst", "der", "اسم", "Months"],
          ["Winter", "der", "اسم", "Months"],
          ["März", "der", "اسم", "Months", "مارس"],
          ["April", "der", "اسم", "Months", "أبريل"],
          ["Mai", "der", "اسم", "Months", "مايو"],
          ["Juni", "der", "اسم", "Months", "يونيو"],
          ["Juli", "der", "اسم", "Months", "يوليو"],
          ["August", "der", "اسم", "Months", "أغسطس"],
          ["September", "der", "اسم", "Months", "سبتمبر"],
          ["Oktober", "der", "اسم", "Months", "أكتوبر"],
          ["November", "der", "اسم", "Months", "نوفمبر"],
          ["Dezember", "der", "اسم", "Months", "ديسمبر"],
          ["Januar", "der", "اسم", "Months", "يناير"],
          ["Februar", "der", "اسم", "Months", "فبراير"]
        ]
      },
      {
        name: "der Familienstand",
        entries: [
          ["Familienstand", "der", "اسم", "Family", "الحالة الاجتماعية"],
          ["ledig", "-", "صفة", "Family", null, null, "single"],
          ["single", "-", "صفة", "Family", "أعزب [سينجل]", null, "ledig / single"],
          ["verheiratet", "-", "صفة", "Family"],
          ["geschieden", "-", "صفة", "Family"],
          ["verwitwet", "-", "صفة", "Family"],
          ["verlobt", "-", "صفة", "Family"],
          ["schwanger", "-", "صفة", "Family"]
        ]
      },
      {
        name: "der Geburtsort",
        entries: [
          ["Geburtsort", "der", "اسم", "General"]
        ]
      },
      {
        name: "Verkehrsmittel",
        entries: [
          ["Auto", "das", "اسم", "Travel"],
          ["Fahrrad", "das", "اسم", "Travel"],
          ["Flugzeug", "das", "اسم", "Travel"],
          ["Motorrad", "das", "اسم", "Travel"],
          ["Schiff", "das", "اسم", "Travel"],
          ["Taxi", "das", "اسم", "Travel"],
          ["Bus", "der", "اسم", "Travel"],
          ["Zug", "der", "اسم", "Travel"],
          ["Straßenbahn", "die", "اسم", "Travel"],
          ["S-Bahn", "die", "اسم", "Travel"],
          ["U-Bahn", "die", "اسم", "Travel"]
        ]
      },
      {
        name: "gut gesagt",
        entries: [
          ["moin!", "-", "مفردات", "General", "صباح الخير (شمال ألمانيا)", null, "في شمال ألمانيا"],
          ["grüß Gott!", "-", "مفردات", "General", "حياك الله (جنوب ألمانيا)", null, "في النمسا"],
          ["grüezi!", "-", "مفردات", "General", "مرحبًا (سويسرا)", null, "في سويسرا"]
        ]
      }
    ]
  },
  {
    file: "8.jpeg",
    page: 8,
    chapter: "K3",
    heading: "Kapitel 3: In Hamburg",
    chapterBasis: "printed Kapitel heading",
    sections: [
      {
        name: "Verben",
        entries: [
          ["aufstehen", "-", "فعل", "Common Verbs", null, null, "ist aufgestanden; trennbar: auf-"],
          ["bilden", "-", "فعل", "Common Verbs"],
          ["dirigieren", "-", "فعل", "Common Verbs"],
          ["eine Frage stellen", "-", "مفردات", "School", "يطرح سؤالًا"],
          ["finden", "-", "فعل", "Common Verbs", null, null, "hat gefunden"],
          ["klopfen", "-", "فعل", "Common Verbs"],
          ["kreisen über", "-", "فعل", "Common Verbs", "يدور حول"],
          ["sehen", "-", "فعل", "Common Verbs", "يرى", null, "hat gesehen"],
          ["würfeln", "-", "فعل", "Common Verbs"],
          ["zeichnen", "-", "فعل", "Common Verbs"],
          ["zeigen", "-", "فعل", "Common Verbs"]
        ]
      },
      {
        name: "Nomen (das)",
        entries: [
          ["Bild", "das", "اسم", "General"],
          ["Ding", "das", "اسم", "General"],
          ["Event", "das", "اسم", "General"],
          ["Fahrrad", "das", "اسم", "Travel"],
          ["Festival", "das", "اسم", "General"],
          ["Flugzeug", "das", "اسم", "Travel"],
          ["Glück", "das", "اسم", "General", null, "Glück", "Sg."],
          ["Haus", "das", "اسم", "Home"],
          ["Hotel", "das", "اسم", "Travel"],
          ["Konzert", "das", "اسم", "General"],
          ["Konzerthaus", "das", "اسم", "General"],
          ["Mal", "das", "اسم", "General"],
          ["Meer", "das", "اسم", "Travel"],
          ["Orchester", "das", "اسم", "General"],
          ["Plakat", "das", "اسم", "General"],
          ["Publikum", "das", "اسم", "General", null, "Publikum", "Sg."],
          ["Rathaus", "das", "اسم", "General"],
          ["Requiem", "das", "اسم", "General"],
          ["Schiff", "das", "اسم", "Travel"],
          ["Symbol", "das", "اسم", "School"],
          ["Theater-Festival", "das", "اسم", "General"],
          ["Ticket", "das", "اسم", "General"],
          ["Ziel", "das", "اسم", "General"]
        ]
      },
      {
        name: "Nomen (der)",
        entries: [
          ["Arm", "der", "اسم", "Body"],
          ["Bahnhof", "der", "اسم", "Travel"],
          ["Besucher", "der", "اسم", "General"],
          ["Bus", "der", "اسم", "Travel"],
          ["Chor", "der", "اسم", "General"],
          ["Dank", "der", "اسم", "General", null, "Dank", "Sg."],
          ["Euro", "der", "اسم", "Shopping", null, "Euros"],
          ["Film", "der", "اسم", "General"],
          ["Filmfan", "der", "اسم", "General"],
          ["Fluss", "der", "اسم", "Travel"],
          ["Gast", "der", "اسم", "Food"],
          ["Hafen", "der", "اسم", "Travel"],
          ["Imperativ", "der", "اسم", "School"],
          ["Konsonant", "der", "اسم", "School"],
          ["Markt", "der", "اسم", "Shopping"],
          ["Mensch", "der", "اسم", "General"],
          ["Meter", "der", "اسم", "General"],
          ["Monat", "der", "اسم", "Time"],
          ["Ort", "der", "اسم", "Travel"],
          ["Park", "der", "اسم", "Travel"],
          ["Plan", "der", "اسم", "Travel"],
          ["Regisseur", "der", "اسم", "Work"],
          ["Satz", "der", "اسم", "School"],
          ["Schauspieler", "der", "اسم", "Work"],
          ["See", "der", "اسم", "Travel", "بحيرة", "Seen"],
          ["Solist", "der", "اسم", "Work"],
          ["Star", "der", "اسم", "General"],
          ["Start", "der", "اسم", "General"],
          ["Test", "der", "اسم", "School"],
          ["Tisch", "der", "اسم", "Home"],
          ["Turm", "der", "اسم", "Travel"],
          ["Vokal", "der", "اسم", "School"],
          ["Weg", "der", "اسم", "Travel"],
          ["Zug", "der", "اسم", "Travel"]
        ]
      },
      {
        name: "Nomen (die)",
        entries: [
          ["Ausstellung", "die", "اسم", "General"],
          ["Bauzeit", "die", "اسم", "General", null, "Bauzeiten", "Sg."],
          ["Bildgeschichte", "die", "اسم", "School"],
          ["Brücke", "die", "اسم", "Travel"],
          ["Fahrkarte", "die", "اسم", "Travel"],
          ["Gruppe", "die", "اسم", "General"],
          ["Jahreszeit", "die", "اسم", "Months"],
          ["Kirche", "die", "اسم", "General"],
          ["Konzertkarte", "die", "اسم", "General"],
          ["Kosten", "die", "اسم", "Shopping", null, "Kosten", "Pluraletantum (Pl.)"],
          ["Kunsthalle", "die", "اسم", "General"],
          ["Lösung", "die", "اسم", "School"],
          ["Mitte", "die", "اسم", "General", null, "Mitte", "Sg."],
          ["Position", "die", "اسم", "General"],
          ["Produktion", "die", "اسم", "General"],
          ["Stadttour", "die", "اسم", "Travel"],
          ["Station", "die", "اسم", "Travel"],
          ["Taxifahrt", "die", "اسم", "Travel"],
          ["Wegbeschreibung", "die", "اسم", "Travel"],
          ["Welt", "die", "اسم", "General"],
          ["See", "die", "اسم", "Travel", "بحر", "Seen"],
          ["Straßenbahn", "die", "اسم", "Travel"],
          ["S-Bahn", "die", "اسم", "Travel"],
          ["U-Bahn", "die", "اسم", "Travel"]
        ]
      }
    ]
  },
  {
    file: "9.jpeg",
    page: 9,
    chapter: "K3",
    heading: "",
    chapterBasis: "continuation of the Kapitel 3 packet (no new Kapitel heading; follows page 8 directly)",
    sections: [
      {
        name: "Adjektive und Adverbien",
        entries: [
          ["aber", "-", "أداة", "General"],
          ["ähnlich", "-", "صفة", "Adjectives"],
          ["also", "-", "مفردات", "General"],
          ["bis", "-", "أداة", "General", null, null, "mit Akkusativ"],
          ["bis zu", "-", "مفردات", "General"],
          ["breit", "-", "صفة", "Adjectives"],
          ["circa", "-", "مفردات", "Numbers", null, null, "= ca."],
          ["da", "-", "مفردات", "General"],
          ["deutschsprachig", "-", "صفة", "Languages"],
          ["dies-", "-", "أداة", "General", "هذا / هذه / هؤلاء"],
          ["doppelt", "-", "صفة", "Adjectives"],
          ["einfach", "-", "صفة", "Adjectives"],
          ["erst-", "-", "صفة", "Adjectives", "أول"],
          ["genau", "-", "صفة", "Adjectives"],
          ["geradeaus", "-", "مفردات", "Travel"],
          ["grüezi", "-", "مفردات", "General", "مرحبًا (تستخدم في سويسرا)"],
          ["grüß Gott", "-", "مفردات", "General", "حياك الله (في جنوب ألمانيا)"],
          ["heute", "-", "مفردات", "Time"],
          ["hoch", "-", "صفة", "Adjectives"],
          ["interessant", "-", "صفة", "Adjectives"],
          ["jetzt", "-", "مفردات", "Time"],
          ["lang", "-", "صفة", "Adjectives"],
          ["links", "-", "مفردات", "Travel"],
          ["moin", "-", "مفردات", "General", "صباح الخير (في شمال ألمانيا)"],
          ["nach", "-", "أداة", "General", null, null, "mit Dativ"],
          ["passend", "-", "صفة", "Adjectives"],
          ["rechts", "-", "مفردات", "Travel"],
          ["richtig", "-", "صفة", "Adjectives"],
          ["schnell", "-", "صفة", "Adjectives"],
          ["schon", "-", "مفردات", "Time"],
          ["schön", "-", "صفة", "Adjectives"],
          ["so", "-", "مفردات", "General"],
          ["vielen Dank", "-", "مفردات", "General", "شكرًا جزيلًا"],
          ["vor", "-", "أداة", "General", "قبل / أمام"],
          ["zu Fuß", "-", "مفردات", "Travel", "سيرًا على الأقدام"]
        ]
      },
      {
        name: "die Jahreszeiten",
        entries: [
          ["Sommer", "der", "اسم", "Months"],
          ["Winter", "der", "اسم", "Months"],
          ["Herbst", "der", "اسم", "Months"],
          ["Frühling", "der", "اسم", "Months"]
        ]
      },
      {
        name: "die Monate",
        entries: [
          ["Januar", "der", "اسم", "Months", "يناير"],
          ["Februar", "der", "اسم", "Months", "فبراير"],
          ["März", "der", "اسم", "Months", "مارس"],
          ["April", "der", "اسم", "Months", "أبريل"],
          ["Mai", "der", "اسم", "Months", "مايو"],
          ["Juni", "der", "اسم", "Months", "يونيو"],
          ["Juli", "der", "اسم", "Months", "يوليو"],
          ["August", "der", "اسم", "Months", "أغسطس"],
          ["September", "der", "اسم", "Months", "سبتمبر"],
          ["Oktober", "der", "اسم", "Months", "أكتوبر"],
          ["November", "der", "اسم", "Months", "نوفمبر"],
          ["Dezember", "der", "اسم", "Months", "ديسمبر"]
        ]
      }
    ]
  },
  {
    file: "10.jpeg",
    page: 10,
    chapter: "K4",
    heading: "Kapitel 4: Guten Appetit!",
    chapterBasis: "printed Kapitel heading",
    sections: [
      {
        name: "Verben",
        entries: [
          ["beantworten", "-", "فعل", "Common Verbs"],
          ["brauchen", "-", "فعل", "Common Verbs"],
          ["drankommen", "-", "فعل", "Common Verbs", null, null, "ist drangekommen; trennbar: dran-"],
          ["einfallen", "-", "فعل", "Common Verbs", null, null, "ist eingefallen; trennbar: ein-"],
          ["einkaufen", "-", "فعل", "Common Verbs", null, null, "trennbar: ein-"],
          ["erzählen", "-", "فعل", "Common Verbs"],
          ["essen", "-", "فعل", "Common Verbs", null, null, "isst (i); aß; hat gegessen"],
          ["finden", "-", "فعل", "Common Verbs", null, null, "fand; hat gefunden"],
          ["frühstücken", "-", "فعل", "Common Verbs", "يفطر"],
          ["führen", "-", "فعل", "Common Verbs"],
          ["grillen", "-", "فعل", "Common Verbs"],
          ["helfen", "-", "فعل", "Common Verbs", null, null, "hilft (i); half; hat geholfen"],
          ["kaufen", "-", "فعل", "Common Verbs"],
          ["kosten", "-", "فعل", "Common Verbs"],
          ["machen", "-", "فعل", "Common Verbs"],
          ["möchten", "-", "فعل", "Common Verbs"],
          ["mögen", "-", "فعل", "Common Verbs", null, null, "hat gemocht"],
          ["nehmen", "-", "فعل", "Common Verbs", null, null, "nimmt (imm); nahm; hat genommen"],
          ["planen", "-", "فعل", "Common Verbs"],
          ["probieren", "-", "فعل", "Common Verbs"],
          ["recherchieren", "-", "فعل", "Common Verbs"],
          ["schälen", "-", "فعل", "Common Verbs"],
          ["schlafen", "-", "فعل", "Common Verbs", null, null, "schläft (ä); schlief; hat geschlafen"],
          ["schmecken", "-", "فعل", "Common Verbs"],
          ["schneiden", "-", "فعل", "Common Verbs", null, null, "schnitt; hat geschnitten"],
          ["stimmen", "-", "فعل", "Common Verbs"],
          ["trinken", "-", "فعل", "Common Verbs", null, null, "hat getrunken"],
          ["verbinden", "-", "فعل", "Common Verbs", null, null, "hat verbunden"],
          ["waschen", "-", "فعل", "Common Verbs", null, null, "wäscht (ä); wusch; hat gewaschen"],
          ["wechseln", "-", "فعل", "Common Verbs"],
          ["zubereiten", "-", "فعل", "Common Verbs", null, null, "trennbar: zu-"]
        ]
      },
      {
        name: "Nomen (das)",
        entries: [
          ["Fleisch", "das", "اسم", "Food", null, "Fleisch", "Sg."],
          ["Obst", "das", "اسم", "Food", null, "Obst", "Sg."],
          ["Gemüse", "das", "اسم", "Food"],
          ["Abendessen", "das", "اسم", "Food"],
          ["Brot", "das", "اسم", "Food"],
          ["Brötchen", "das", "اسم", "Food"],
          ["Dessert", "das", "اسم", "Food"],
          ["Ei", "das", "اسم", "Food"],
          ["Essen", "das", "اسم", "Food"],
          ["Fett", "das", "اسم", "Food"],
          ["Fischgericht", "das", "اسم", "Food"],
          ["Frühstück", "das", "اسم", "Food"],
          ["Gericht", "das", "اسم", "Food"],
          ["Geschäft", "das", "اسم", "Shopping"],
          ["Getränk", "das", "اسم", "Drinks"],
          ["Hähnchen", "das", "اسم", "Food"],
          ["Huhn", "das", "اسم", "Food"],
          ["Lebensmittel", "das", "اسم", "Food"],
          ["Maß", "das", "اسم", "General"],
          ["Mittagessen", "das", "اسم", "Food"],
          ["Müsli", "das", "اسم", "Food"],
          ["Öl", "das", "اسم", "Food"],
          ["Paar", "das", "اسم", "General"],
          ["Salz", "das", "اسم", "Food"],
          ["Stück", "das", "اسم", "General", null, "Stücke", "Quelle: -e / [-, (umg.)]"],
          ["Sushi", "das", "اسم", "Food"],
          ["Team", "das", "اسم", "General"],
          ["Thema", "das", "اسم", "School"]
        ]
      },
      {
        name: "Nomen (der)",
        entries: [
          ["Apfel", "der", "اسم", "Food", "تفاحة", "Äpfel"],
          ["Becher", "der", "اسم", "Home"],
          ["Cent", "der", "اسم", "Shopping"],
          ["Champignon", "der", "اسم", "Food"],
          ["Chef", "der", "اسم", "Work"],
          ["Döner", "der", "اسم", "Food"],
          ["Einkauf", "der", "اسم", "Shopping"],
          ["Einkaufswagen", "der", "اسم", "Shopping"],
          ["Einkaufszettel", "der", "اسم", "Shopping"],
          ["Kassenzettel", "der", "اسم", "Shopping"],
          ["Emmentaler", "der", "اسم", "Food"],
          ["Essig", "der", "اسم", "Food"],
          ["Fisch", "der", "اسم", "Food"],
          ["Kaffee", "der", "اسم", "Drinks"],
          ["Käse", "der", "اسم", "Food", null, "Käse", "Sg."],
          ["Kuchen", "der", "اسم", "Food"],
          ["Mittag", "der", "اسم", "Time"],
          ["Morgen", "der", "اسم", "Time"],
          ["Orangensaft", "der", "اسم", "Drinks"],
          ["Pfeffer", "der", "اسم", "Food"],
          ["Preis", "der", "اسم", "Shopping"],
          ["Reis", "der", "اسم", "Food", null, "Reis", "Sg."],
          ["Saft", "der", "اسم", "Drinks"],
          ["Salat", "der", "اسم", "Food"],
          ["Schinken", "der", "اسم", "Food"],
          ["Spaß", "der", "اسم", "General", null, "Spaß", "Sg."],
          ["Supermarkt", "der", "اسم", "Shopping"],
          ["Tee", "der", "اسم", "Drinks"],
          ["Hahn", "der", "اسم", "Animals"]
        ]
      },
      {
        name: "Nomen (die)",
        entries: [
          ["Henne", "die", "اسم", "Animals"]
        ]
      }
    ]
  },
  {
    file: "12.jpeg",
    page: 12,
    chapter: "K5",
    heading: "Kapitel 5: Alltag und Familie",
    chapterBasis: "printed Kapitel heading",
    sections: [
      {
        name: "Verben",
        entries: [
          ["beschreiben", "-", "فعل", "Common Verbs", null, null, "beschrieb; hat beschrieben"],
          ["besuchen", "-", "فعل", "Common Verbs"],
          ["bitten um", "-", "فعل", "Common Verbs", "يطلب"],
          ["bleiben", "-", "فعل", "Common Verbs", "يبقى", null, "blieb; ist geblieben"],
          ["duschen", "-", "فعل", "Common Verbs"],
          ["entschuldigen", "-", "فعل", "Common Verbs"],
          ["gehen", "-", "فعل", "Common Verbs", null, null, "ging; ist gegangen"],
          ["haben", "-", "فعل", "Common Verbs"],
          ["können", "-", "فعل", "Common Verbs"],
          ["machen", "-", "فعل", "Common Verbs"],
          ["müssen", "-", "فعل", "Common Verbs"],
          ["nummerieren", "-", "فعل", "Common Verbs"],
          ["sitzen", "-", "فعل", "Common Verbs", null, null, "saß; hat gesessen"],
          ["telefonieren", "-", "فعل", "Common Verbs"],
          ["treffen", "-", "فعل", "Common Verbs", null, null, "trifft (i); traf; hat getroffen"],
          ["tun", "-", "فعل", "Common Verbs", null, null, "tat; hat getan"],
          ["überlegen", "-", "فعل", "Common Verbs"],
          ["vereinbaren", "-", "فعل", "Common Verbs"],
          ["vorbereiten", "-", "فعل", "Common Verbs", null, null, "trennbar: vor-"],
          ["zubereiten", "-", "فعل", "Common Verbs", null, null, "trennbar: zu-"],
          ["wollen", "-", "فعل", "Common Verbs"],
          ["ziehen", "-", "فعل", "Common Verbs", null, null, "zog; hat gezogen"],
          ["zu Mittag essen", "-", "مفردات", "Food", "يتناول طعام الغداء"]
        ]
      },
      {
        name: "Nomen (das)",
        entries: [
          ["Baby", "das", "اسم", "Family"],
          ["Büro", "das", "اسم", "Work"],
          ["Gästebuch", "das", "اسم", "Home"],
          ["Kind", "das", "اسم", "Family"],
          ["Mädchen", "das", "اسم", "Family"],
          ["Modalverb", "das", "اسم", "School"],
          ["Motorrad", "das", "اسم", "Travel"],
          ["Problem", "das", "اسم", "General"],
          ["Pronomen", "das", "اسم", "School"],
          ["Satzende", "das", "اسم", "School"],
          ["Saxofon", "das", "اسم", "General"],
          ["Spiel", "das", "اسم", "General"],
          ["Telefongespräch", "das", "اسم", "General"],
          ["Training", "das", "اسم", "General"],
          ["Viertel", "das", "اسم", "Time"]
        ]
      },
      {
        name: "Nomen (der)",
        entries: [
          ["Alltag", "der", "اسم", "General", null, "Alltag", "Sg."],
          ["Ball", "der", "اسم", "General"],
          ["Eintrag", "der", "اسم", "School"],
          ["Englisch-Test", "der", "اسم", "School"],
          ["Geburtstag", "der", "اسم", "Family"],
          ["Geigenunterricht", "der", "اسم", "School", null, "Geigenunterricht", "Sg."],
          ["Hamster", "der", "اسم", "Animals"],
          ["Hund", "der", "اسم", "Animals"],
          ["Junge", "der", "اسم", "Family"],
          ["Kalender", "der", "اسم", "Home"],
          ["Kunde", "der", "اسم", "Work"],
          ["Mathe-Test", "der", "اسم", "School"],
          ["Sonntagnachmittag", "der", "اسم", "Time"],
          ["Sport", "der", "اسم", "General", null, "Sport", "Sg."],
          ["Sprachkurs", "der", "اسم", "School"],
          ["Stapel", "der", "اسم", "Home"],
          ["Stress", "der", "اسم", "General", null, "Stress", "Sg."],
          ["Techniker", "der", "اسم", "Work"],
          ["Vater", "der", "اسم", "Family"],
          ["Verwandte", "der", "اسم", "Family", "القريب", "Verwandten", "der/die Verwandte; weibliche Form separat"],
          ["Verwandte", "die", "اسم", "Family", "القريبة", "Verwandten", "der/die Verwandte; männliche Form separat"]
        ]
      },
      {
        name: "Nomen (die)",
        entries: [
          ["Aussage", "die", "اسم", "School"],
          ["Bar", "die", "اسم", "General"],
          ["Besprechung", "die", "اسم", "Work"],
          ["Bibliothek", "die", "اسم", "School"],
          ["Familie", "die", "اسم", "Family"],
          ["Fantasie", "die", "اسم", "General", null, "Fantasie", "Sg."],
          ["Geige", "die", "اسم", "School"],
          ["halbe Stunde", "die", "اسم", "Time"],
          ["Hausaufgabe", "die", "اسم", "School"],
          ["Höflichkeit", "die", "اسم", "General", null, "Höflichkeit", "Sg."],
          ["Homepage", "die", "اسم", "School"],
          ["Idee", "die", "اسم", "General"],
          ["Karte", "die", "اسم", "General", "كارت - تذكرة"],
          ["Maus", "die", "اسم", "Animals"],
          ["Mensa", "die", "اسم", "University"],
          ["Minute", "die", "اسم", "Time"],
          ["Musikschule", "die", "اسم", "School"],
          ["Party", "die", "اسم", "General"],
          ["Praxis", "die", "اسم", "General"],
          ["Pünktlichkeit", "die", "اسم", "General", null, "Pünktlichkeit", "Sg."],
          ["Regel", "die", "اسم", "School"],
          ["Rollenkarte", "die", "اسم", "School"],
          ["Satzklammer", "die", "اسم", "School"],
          ["Sekunde", "die", "اسم", "Time"],
          ["Sprachschule", "die", "اسم", "School"]
        ]
      }
    ]
  },
  {
    file: "11 (2).jpeg",
    page: 11,
    chapter: "K4",
    heading: "",
    chapterBasis: "continuation of the Kapitel 4 packet (no new Kapitel heading; follows page 10 directly)",
    sections: [
      {
        name: "Nomen (der/das)",
        entries: [
          ["Zucker", "der", "اسم", "Food", null, "Zucker", "Sg."],
          ["Joghurt", "der", "اسم", "Food", "زبادي", "Joghurts", "Quelle: der/das Joghurt"],
          ["Joghurt", "das", "اسم", "Food", "زبادي", "Joghurts", "Quelle: der/das Joghurt"],
          ["Keks", "der", "اسم", "Food", "بسكويت", "Kekse", "Quelle: der/das Keks"],
          ["Keks", "das", "اسم", "Food", "بسكويت", "Kekse", "Quelle: der/das Keks"]
        ]
      },
      {
        name: "Nomen (die)",
        entries: [
          ["Altstadt", "die", "اسم", "Travel"],
          ["Arbeit", "die", "اسم", "Work"],
          ["Arbeitszeit", "die", "اسم", "Work"],
          ["Assoziation", "die", "اسم", "School"],
          ["Bäckerei", "die", "اسم", "Shopping"],
          ["Banane", "die", "اسم", "Food"],
          ["Birne", "die", "اسم", "Food"],
          ["Butter", "die", "اسم", "Food", null, "Butter", "Sg."],
          ["Dose", "die", "اسم", "Food"],
          ["Einladung", "die", "اسم", "General"],
          ["Grillparty", "die", "اسم", "Food"],
          ["Gurke", "die", "اسم", "Food"],
          ["Kantine", "die", "اسم", "Food"],
          ["Kartoffel", "die", "اسم", "Food"],
          ["Limonade", "die", "اسم", "Drinks"],
          ["Mahlzeit", "die", "اسم", "Food"],
          ["Marmelade", "die", "اسم", "Food"],
          ["Methode", "die", "اسم", "School"],
          ["Metzgerei", "die", "اسم", "Shopping"],
          ["Milch", "die", "اسم", "Drinks", null, "Milch", "Sg."],
          ["Mindmap", "die", "اسم", "School"],
          ["Muttersprache", "die", "اسم", "Languages"],
          ["Nachricht", "die", "اسم", "General"],
          ["Olive", "die", "اسم", "Food"],
          ["Packung", "die", "اسم", "Shopping"],
          ["Pizza", "die", "اسم", "Food", null, "Pizzen", "Quelle: -s / Pizzen"],
          ["Pommes frites", "die", "اسم", "Food", null, "Pommes frites", "Pluraletantum (Pl.)"],
          ["Sahne", "die", "اسم", "Food", null, "Sahne", "Sg."],
          ["Schokolade", "die", "اسم", "Food"],
          ["Suppe", "die", "اسم", "Food"],
          ["Tomate", "die", "اسم", "Food", "طماطم", "Tomaten"],
          ["Tüte", "die", "اسم", "Shopping"],
          ["Uhr", "die", "اسم", "Time"],
          ["Stunde", "die", "اسم", "Time", "ساعة (٦٠ ق)", "Stunden", "Quelle: X die Stunde (Verweis zu Uhr)"],
          ["Verpackung", "die", "اسم", "Shopping"],
          ["Vorliebe", "die", "اسم", "General"],
          ["Wortgruppe", "die", "اسم", "School"],
          ["Wurst", "die", "اسم", "Food"],
          ["Zeit", "die", "اسم", "Time"],
          ["Zwiebel", "die", "اسم", "Food"],
          ["Cola", "die", "اسم", "Drinks", "الكولا", "Colas", "Quelle: die/das Cola"],
          ["Cola", "das", "اسم", "Drinks", "الكولا", "Colas", "Quelle: die/das Cola"]
        ]
      },
      {
        name: "Adjektive und Adverbien",
        entries: [
          ["abends", "-", "مفردات", "Time"],
          ["allein", "-", "صفة", "Adjectives"],
          ["alles", "-", "مفردات", "General"],
          ["als", "-", "أداة", "General", null, null, "= as"],
          ["asiatisch", "-", "صفة", "Adjectives"],
          ["bis später", "-", "مفردات", "General"],
          ["dort", "-", "مفردات", "General"],
          ["echt", "-", "صفة", "Adjectives"],
          ["etwas", "-", "مفردات", "General"],
          ["fertig", "-", "صفة", "Adjectives"],
          ["frisch", "-", "صفة", "Adjectives"],
          ["gerne", "-", "مفردات", "General"],
          ["gesund", "-", "صفة", "Adjectives"],
          ["gleich", "-", "مفردات", "Time"],
          ["gleichfalls", "-", "مفردات", "General"],
          ["guten Appetit!", "-", "مفردات", "Food", "بالهناء والشفاء", null, "= Mahlzeit!"],
          ["halb", "-", "مفردات", "Time"],
          ["klein", "-", "صفة", "Adjectives"],
          ["kreativ", "-", "صفة", "Adjectives"],
          ["länger", "-", "صفة", "Adjectives"],
          ["lecker", "-", "صفة", "Adjectives"],
          ["manchmal", "-", "مفردات", "Time"],
          ["mehr", "-", "مفردات", "General"],
          ["natürlich", "-", "مفردات", "General"],
          ["nett", "-", "صفة", "Adjectives"],
          ["nichts", "-", "مفردات", "General", null, null, "= nothing"],
          ["normalerweise", "-", "مفردات", "Time"],
          ["nur", "-", "مفردات", "General"],
          ["prost", "-", "مفردات", "Food", null, null, "= zum Wohl"],
          ["rund um", "-", "مفردات", "General"],
          ["satt", "-", "صفة", "Adjectives"],
          ["seit", "-", "أداة", "Time", null, null, "mit Dativ"],
          ["sonst", "-", "مفردات", "General"],
          ["stressig", "-", "صفة", "Adjectives"],
          ["süß", "-", "صفة", "Adjectives"],
          ["teuer", "-", "صفة", "Adjectives"],
          ["thematisch", "-", "صفة", "School"],
          ["unregelmäßig", "-", "صفة", "Adjectives"],
          ["vielleicht", "-", "مفردات", "General"],
          ["wach", "-", "صفة", "Adjectives"],
          ["wenig", "-", "مفردات", "General"],
          ["wichtig", "-", "صفة", "Adjectives"],
          ["wie viel", "-", "مفردات", "General"],
          ["wie viele", "-", "مفردات", "General"],
          ["zurück", "-", "مفردات", "General"],
          ["zusammen", "-", "مفردات", "General"]
        ]
      }
    ]
  },
  {
    file: "13.jpeg",
    page: 13,
    chapter: "K5",
    heading: "",
    chapterBasis: "continuation of the Kapitel 5 packet (no new Kapitel heading; follows page 12 directly)",
    sections: [
      {
        name: "Nomen (die)",
        entries: [
          ["Tageszeit", "die", "اسم", "Time"],
          ["Tour", "die", "اسم", "Travel"],
          ["Trompete", "die", "اسم", "General"],
          ["Uhr", "die", "اسم", "Time"],
          ["Uhrzeit", "die", "اسم", "Time"],
          ["Uni", "die", "اسم", "University"],
          ["Verspätung", "die", "اسم", "Time"],
          ["Zeitangabe", "die", "اسم", "School"],
          ["Zeitung", "die", "اسم", "General"]
        ]
      },
      {
        name: "Adjektive und Adverbien",
        entries: [
          ["ab", "-", "أداة", "General", "ابتداءً من", null, "mit Dativ"],
          ["abwechselnd", "-", "مفردات", "General"],
          ["auf Wiederhören", "-", "مفردات", "General"],
          ["cool", "-", "صفة", "Adjectives"],
          ["da", "-", "مفردات", "General"],
          ["dreimal", "-", "مفردات", "Time"],
          ["Es tut mir leid", "-", "مفردات", "General", "أنا آسف"],
          ["falsch", "-", "صفة", "Adjectives"],
          ["höflich", "-", "صفة", "Adjectives"],
          ["inoffiziell", "-", "صفة", "Adjectives"],
          ["krank", "-", "صفة", "Adjectives"],
          ["kurz", "-", "صفة", "Adjectives"],
          ["lange", "-", "مفردات", "Time"],
          ["ledig", "-", "صفة", "Family"],
          ["Liebe Grüße", "-", "مفردات", "General"],
          ["nach", "-", "أداة", "General", null, null, "mit Dativ"],
          ["nächst-", "-", "صفة", "Time", "التالي"],
          ["noch mal", "-", "مفردات", "General"],
          ["offen", "-", "صفة", "Adjectives"],
          ["offiziell", "-", "صفة", "Adjectives"],
          ["plus", "-", "مفردات", "Numbers"],
          ["pünktlich", "-", "صفة", "Time"],
          ["schade", "-", "مفردات", "General"],
          ["spät", "-", "صفة", "Time"],
          ["süß", "-", "صفة", "Adjectives"],
          ["unhöflich", "-", "صفة", "Adjectives"],
          ["verheiratet", "-", "صفة", "Family"],
          ["verschieden", "-", "صفة", "Adjectives"],
          ["vor", "-", "أداة", "General", null, null, "mit Dativ"],
          ["vorher", "-", "مفردات", "Time"],
          ["wie lange", "-", "مفردات", "Time"],
          ["willkommen", "-", "مفردات", "General"],
          ["zu", "-", "أداة", "General"],
          ["zu Hause", "-", "مفردات", "Home"]
        ]
      },
      {
        name: "Die Familie",
        entries: [
          ["Großvater", "der", "اسم", "Family"],
          ["Opa", "der", "اسم", "Family", null, "Opas"],
          ["Vater", "der", "اسم", "Family"],
          ["Sohn", "der", "اسم", "Family"],
          ["Bruder", "der", "اسم", "Family"],
          ["Enkel", "der", "اسم", "Family"],
          ["Ehemann", "der", "اسم", "Family"],
          ["Onkel", "der", "اسم", "Family"],
          ["Neffe", "der", "اسم", "Family"],
          ["Cousin", "der", "اسم", "Family"],
          ["Verwandte", "der", "اسم", "Family"],
          ["Großmutter", "die", "اسم", "Family"],
          ["Oma", "die", "اسم", "Family"],
          ["Mutter", "die", "اسم", "Family"],
          ["Tochter", "die", "اسم", "Family"],
          ["Schwester", "die", "اسم", "Family"],
          ["Enkelin", "die", "اسم", "Family"],
          ["Ehefrau", "die", "اسم", "Family"],
          ["Tante", "die", "اسم", "Family"],
          ["Nichte", "die", "اسم", "Family"],
          ["Cousine", "die", "اسم", "Family"],
          ["Verwandte", "die", "اسم", "Family", "القريبة"],
          ["Eltern", "die", "اسم", "Family", null, "Eltern", "Pluraletantum (Pl.)"],
          ["Großeltern", "die", "اسم", "Family", null, "Großeltern", "Pluraletantum (Pl.)"],
          ["Geschwister", "die", "اسم", "Family", null, "Geschwister", "Pluraletantum (Pl.)"],
          ["Kinder", "die", "اسم", "Family", null, "Kinder", "Plural von Kind"],
          ["Enkelkinder", "die", "اسم", "Family", null, "Enkelkinder"],
          ["Verwandten", "die", "اسم", "Family", null, "Verwandten", "Plural von der/die Verwandte"]
        ]
      }
    ]
  },
  {
    file: "14.jpeg",
    page: 14,
    chapter: "K5",
    heading: "",
    chapterBasis: "exact duplicate file of 11.jpeg (same SHA-256); ignored as a separate page",
    duplicateOf: "11.jpeg",
    sections: []
  },
  {
    file: "15.jpeg",
    page: 15,
    chapter: "K5",
    heading: "",
    chapterBasis: "exact duplicate file of 13.jpeg (same SHA-256); ignored as a separate page",
    duplicateOf: "13.jpeg",
    sections: []
  },
  {
    file: "16.jpeg",
    page: 16,
    chapter: "K6",
    heading: "Kapitel 6: Zeit mit Freunden",
    chapterBasis: "printed Kapitel heading",
    sections: [
      {
        name: "Verben",
        entries: [
          ["abholen", "-", "فعل", "Common Verbs", "يحضر - يستلم", null, "trennbar: ab-"],
          ["anfangen", "-", "فعل", "Common Verbs", "يبدأ", null, "fängt an (ä); fing an; hat angefangen; trennbar: an-"],
          ["anrufen", "-", "فعل", "Common Verbs", "يتصل تليفونيًا بـ", null, "rief an; hat angerufen; trennbar: an-"],
          ["aufhören", "-", "فعل", "Common Verbs", "يتوقف", null, "trennbar: auf-"],
          ["aufpassen", "-", "فعل", "Common Verbs", "ينتبه - يحذر", null, "trennbar: auf-"],
          ["aufstellen", "-", "فعل", "Common Verbs", "يقف", null, "trennbar: auf-"],
          ["beginnen", "-", "فعل", "Common Verbs", "يبدأ"],
          ["bestellen", "-", "فعل", "Common Verbs", "يطلب (في مطعم أو متجر)"],
          ["bezahlen", "-", "فعل", "Common Verbs", "يدفع"],
          ["bringen", "-", "فعل", "Common Verbs", "يحضر", null, "brachte; hat gebracht"],
          ["einladen", "-", "فعل", "Common Verbs", "يدعو", null, "lädt ein (ä); lud ein; hat eingeladen; trennbar: ein-"],
          ["einsammeln", "-", "فعل", "Common Verbs", "يجمع", null, "trennbar: ein-"],
          ["enden", "-", "فعل", "Common Verbs", "ينتهي"],
          ["fehlen", "-", "فعل", "Common Verbs", "ينقص - يفتقد"],
          ["feiern", "-", "فعل", "Common Verbs", "يحتفل بـ"],
          ["geben", "-", "فعل", "Common Verbs", "يعطي", null, "gab; hat gegeben"],
          ["gehen", "-", "فعل", "Common Verbs", "يذهب", null, "ging; ist gegangen"],
          ["genießen", "-", "فعل", "Common Verbs", "يستمتع بـ", null, "genoss; hat genossen"],
          ["glauben", "-", "فعل", "Common Verbs", "يعتقد - يظن"],
          ["klettern", "-", "فعل", "Common Verbs", "يتسلق"],
          ["klingen", "-", "فعل", "Common Verbs", "يبدو", null, "klang; hat geklungen"],
          ["laufen", "-", "فعل", "Common Verbs", "يجري - يسير", null, "läuft (ä); lief; ist gelaufen"],
          ["los sein", "-", "مفردات", "General", "يحدث / حر - مفكوك"],
          ["mitbringen", "-", "فعل", "Common Verbs", "يحضر معه", null, "brachte mit; hat mitgebracht; trennbar: mit-"],
          ["mitkommen", "-", "فعل", "Common Verbs", "يأتي مع", null, "kam mit; ist mitgekommen; trennbar: mit-"],
          ["mitmachen", "-", "فعل", "Common Verbs", "يشارك (يعمل مع)", null, "trennbar: mit-"],
          ["ordnen", "-", "فعل", "Common Verbs", "ينظم - يرتب"],
          ["passieren", "-", "فعل", "Common Verbs", "يحدث"],
          ["schenken", "-", "فعل", "Common Verbs", "يعطي هدية"],
          ["schicken", "-", "فعل", "Common Verbs", "يرسل"],
          ["stimmen", "-", "فعل", "Common Verbs", "يصح"],
          ["wandern", "-", "فعل", "Common Verbs", "يتجول"],
          ["werden", "-", "فعل", "Common Verbs", null, null, "wurde; ist geworden"],
          ["wissen", "-", "فعل", "Common Verbs", "يعرف", null, "wusste; hat gewusst"],
          ["zahlen", "-", "فعل", "Common Verbs", "يدفع / يعد"]
        ]
      },
      {
        name: "Nomen (das)",
        entries: [
          ["Beisl", "das", "اسم", "Food", "حانة (في النمسا)", "Beisl", "Quelle: -/-n; österreichisch"],
          ["Datum", "das", "اسم", "General", "تاريخ", "Daten"],
          ["Double Feature", "das", "اسم", "General", "ميزة مزدوجة", "Double Features"],
          ["Eis", "das", "اسم", "Food", "ثلج / آيس كريم", "Eis", "Sg."],
          ["Ereignis", "das", "اسم", "General", "حدث - واقعة", "Ereignisse"],
          ["Fest", "das", "اسم", "General", "احتفال - عيد", "Feste"],
          ["Fitness-Studio", "das", "اسم", "General", "صالة للياقة بدنية", "Fitness-Studios"],
          ["Fußballspiel", "das", "اسم", "General", "مباراة كرة قدم", "Fußballspiele"],
          ["Geschenk", "das", "اسم", "General", "هدية", "Geschenke"],
          ["Kaffeehaus", "das", "اسم", "Food", "مقهى", "Kaffeehäuser"],
          ["Lokal", "das", "اسم", "Food", "مطعم صغير", "Lokale"],
          ["Messer", "das", "اسم", "Home", "سكين", "Messer"],
          ["Open-Air-Kino", "das", "اسم", "General", "سينما الهواء الطلق", "Open-Air-Kinos"],
          ["Picknick", "das", "اسم", "Food", "نزهة (مع وجبة في الخلاء)", "Picknicks"],
          ["Programm", "das", "اسم", "General", "برنامج", "Programme"],
          ["Ratebild", "das", "اسم", "General", "صورة للتخمين", "Ratebilder"],
          ["Schnitzel", "das", "اسم", "Food", "شريحة لحم محمرة", "Schnitzel"],
          ["Trinkgeld", "das", "اسم", "Food", "بقشيش", "Trinkgelder"],
          ["Wetter", "das", "اسم", "General", "الطقس", "Wetter"]
        ]
      },
      {
        name: "Nomen (der)",
        entries: [
          ["Ausflug", "der", "اسم", "Travel", "نزهة - فسحة", "Ausflüge"],
          ["Beginn", "der", "اسم", "General", "بداية", "Beginn", "Sg."],
          ["Besuch", "der", "اسم", "General", "زيارة", "Besuche"],
          ["Betreff", "der", "اسم", "General", "الموضوع - الشأن", "Betreffe"],
          ["Biergarten", "der", "اسم", "Food", "حديقة عامة (فيها بيرة ومشروبات)", "Biergärten"],
          ["Durst", "der", "اسم", "Food", "العطش", "Durst", "Sg."],
          ["Eintritt", "der", "اسم", "General", "الدخول", "Eintritte"],
          ["Franken", "der", "اسم", "Shopping", "الفرنك السويسري (عملة)", "Franken"],
          ["Halbmarathon", "der", "اسم", "General", "نصف ماراثون", "Halbmarathons"],
          ["Hunger", "der", "اسم", "Food", "الجوع", "Hunger", "Sg."],
          ["Konzertbeginn", "der", "اسم", "General", "بداية الحفلة الموسيقية", "Konzertbeginn", "Sg."],
          ["Löffel", "der", "اسم", "Home", "ملعقة", "Löffel"],
          ["Marathon", "der", "اسم", "General", "ماراثون", "Marathons"],
          ["Regen", "der", "اسم", "General", "مطر", "Regen", "Sg."],
          ["Ski", "der", "اسم", "Travel", "التزحلق على الجليد / الزلاجة", "Ski"],
          ["Spielplatz", "der", "اسم", "General", "ساحة لعب", "Spielplätze"],
          ["Teil", "der", "اسم", "General", "جزء", "Teile"],
          ["Teller", "der", "اسم", "Home", "طبق - صحن", "Teller"],
          ["Treffpunkt", "der", "اسم", "General", "مكان الالتقاء", "Treffpunkte"],
          ["Überraschungstag", "der", "اسم", "General", "يوم المفاجأة", "Überraschungstage"],
          ["Sandwich", "der", "اسم", "Food", "ساندويتش", "Sandwichs", "Quelle: der/das Sandwich"],
          ["Sandwich", "das", "اسم", "Food", "ساندويتش", "Sandwichs", "Quelle: der/das Sandwich"]
        ]
      },
      {
        name: "Nomen (die)",
        entries: [
          ["Salami", "die", "اسم", "Food", "سجق مدخن", "Salamis", "Quelle: die / der Salami"],
          ["Salami", "der", "اسم", "Food", "سجق مدخن", "Salamis", "Quelle: die / der Salami"],
          ["Aktivität", "die", "اسم", "General", "نشاط - فاعلية", "Aktivitäten"],
          ["Anmeldung", "die", "اسم", "General", "تسجيل (في موقع أو استمارة)", "Anmeldungen"],
          ["Anrede", "die", "اسم", "General", "تحية افتتاحية", "Anreden"],
          ["Anzeige", "die", "اسم", "General", "إعلان", "Anzeigen"],
          ["Apfelsaftschorle", "die", "اسم", "Drinks", "عصير تفاح بالمياه الغازية", "Apfelsaftschorlen"]
        ]
      }
    ]
  },
  {
    file: "17.jpeg",
    page: 17,
    chapter: "K6",
    heading: "",
    chapterBasis: "continuation of the Kapitel 6 packet (no new Kapitel heading; follows page 16 directly)",
    sections: [
      {
        name: "Nomen (die)",
        entries: [
          ["Atmosphäre", "die", "اسم", "General", "الجو العام / المناخ", "Atmosphäre", "Sg."],
          ["Bank", "die", "اسم", "General", "مقعد / دكة", "Bänke"],
          ["Bestellung", "die", "اسم", "Food", "طلب (في مطعم أو متجر)", "Bestellungen"],
          ["Einladungs-Mail", "die", "اسم", "General", "إيميل الدعوة", "Einladungs-Mails"],
          ["Fahrradtour", "die", "اسم", "Travel", "جولة بالدراجات", "Fahrradtouren"],
          ["Freizeitaktivität", "die", "اسم", "General", "نشاط في وقت الفراغ", "Freizeitaktivitäten"],
          ["Gabel", "die", "اسم", "Home", "شوكة", "Gabeln"],
          ["Karte", "die", "اسم", "General", "كارت - تذكرة", "Karten"],
          ["Kneipe", "die", "اسم", "Food", "حانة", "Kneipen"],
          ["Beiz", "die", "اسم", "Food", "حانة (في سويسرا)", "Beizen"],
          ["Beisl", "das", "اسم", "Food", "حانة (في النمسا)", "Beisl"],
          ["Kultur-Nacht", "die", "اسم", "General", "ليلة ثقافية", "Kultur-Nächte"],
          ["Lust", "die", "اسم", "General", "مزاج - رغبة", "Lust", "Sg."],
          ["Mail", "die", "اسم", "General", "إيميل", "Mails"],
          ["Museumsnacht", "die", "اسم", "General", "ليلة في متحف (فعالية بأسعار مخفضة)", "Museumsnächte"],
          ["Nacht", "die", "اسم", "Time", "الليل", "Nächte"],
          ["Natur", "die", "اسم", "General", "الطبيعة", "Natur", "Sg."],
          ["Ordinalzahl", "die", "اسم", "School", "عدد ترتيبي", "Ordinalzahlen"],
          ["Pantomime", "die", "اسم", "General", "تمثيل صامت (بالحركات)", "Pantomime", "Sg."],
          ["Pommes", "die", "اسم", "Food", "بطاطس مقلية", "Pommes", "Plural; verwandt mit Pommes frites"],
          ["Präposition", "die", "اسم", "School", "حرف جر", "Präpositionen"],
          ["Selbstbedienung", "die", "اسم", "Food", "خدمة نفسك بنفسك", "Selbstbedienung", "Sg."],
          ["Serviette", "die", "اسم", "Food", "منديل أو فوطة السفرة", "Servietten"],
          ["Sonne", "die", "اسم", "General", "الشمس", "Sonne", "Sg."],
          ["Speisekarte", "die", "اسم", "Food", "منيو", "Speisekarten"],
          ["Strandbar", "die", "اسم", "Travel", "بار على الشاطئ", "Strandbars"],
          ["Tasse", "die", "اسم", "Home", "فنجان - كوب", "Tassen"],
          ["Tomatensuppe", "die", "اسم", "Food", "شوربة طماطم", "Tomatensuppen"],
          ["Überraschung", "die", "اسم", "General", "مفاجأة", "Überraschungen"]
        ]
      },
      {
        name: "Adjektive und Adverbien",
        entries: [
          ["Achtung", "-", "مفردات", "General", "الانتباه - الحذر"],
          ["an", "-", "أداة", "General", "بجانب", null, "mit Dativ"],
          ["besonder-", "-", "صفة", "Adjectives", "خاص - مميز"],
          ["besonders", "-", "مفردات", "General", "خصوصا"],
          ["Co", "-", "مفردات", "General", "وشركاه / ومن على شاكلته"],
          ["danke schön", "-", "مفردات", "General", "شكرا جزيلا"],
          ["denn", "-", "أداة", "General", "لأن / إذا"],
          ["draußen", "-", "مفردات", "General", "بالخارج"],
          ["echt", "-", "صفة", "Adjectives", "حقيقي - أصلي / حقا"],
          ["früh", "-", "مفردات", "Time", "مبكرا"],
          ["geöffnet", "-", "صفة", "Adjectives", "مفتوح"],
          ["getrennt", "-", "صفة", "Adjectives", "منفصل"],
          ["herzlich", "-", "صفة", "Adjectives", "قلبي - ودّي"],
          ["hi", "-", "مفردات", "General", "أهلا"],
          ["hoffentlich", "-", "مفردات", "General", "يا حبذا - على أمل (يا ريت)"],
          ["kalt", "-", "صفة", "Adjectives", "بارد"],
          ["klar", "-", "صفة", "Adjectives", "واضح - مفهوم - بالطبع"],
          ["natürlich", "-", "مفردات", "General", "طبيعي / بالطبع"],
          ["selbst", "-", "مفردات", "General", "بنفسه"],
          ["trennbar", "-", "صفة", "School", "منفصل"],
          ["typisch", "-", "صفة", "Adjectives", "نموذجي - مثالي"],
          ["überall", "-", "مفردات", "General", "في كل مكان"],
          ["verboten", "-", "صفة", "Adjectives", "ممنوع - محرم"],
          ["voll", "-", "صفة", "Adjectives", "ممتلئ"],
          ["warm", "-", "صفة", "Adjectives", "دافئ"],
          ["warum", "-", "أداة", "General", "لماذا"],
          ["wieder", "-", "مفردات", "General", "مرة أخرى"]
        ]
      }
    ]
  }
];

/* Images 5, 6 and 7 exist in the source folder but are not part of the
 * chapter mapping supplied with the task (K2=3,4 / K3=8,9). They are kept
 * below for audit only and are never imported. Pages 14 and 15 are stale
 * entries from an older manifest; those files do not exist in the folder.
 * 27.jpeg is an extra presentation page (telefonieren und nachfragen) that
 * the supplied mapping does not assign to any chapter, so it is reported
 * but not imported. */
const EXCLUDED_PAGES = new Set([5, 6, 7, 14, 15]);
const excludedPages = K1_K6.filter(function (p) { return EXCLUDED_PAGES.has(p.page); });
const unrequestedPages = [
  {
    file: "27.jpeg",
    page: 27,
    chapter: "",
    heading: "telefonieren und nachfragen",
    chapterBasis: "not assigned by the supplied image-to-chapter mapping; audit only",
    sections: []
  },
  {
    file: "24.jpeg",
    page: 24,
    chapter: "",
    heading: "Kapitel 9 grammar page (Wechselpräpositionen + verbs)",
    chapterBasis: "outside the supplied K9 vocabulary scope (images 23 and 29 only); audit only",
    sections: []
  }
];
const K7_K10 = require("./flash-book-pages-k7-k10.js");

module.exports = K1_K6
  .filter(function (p) { return !EXCLUDED_PAGES.has(p.page); })
  .concat(K7_K10)
  .sort(function (a, b) { return a.page - b.page; });
module.exports.excluded = excludedPages;
module.exports.unrequested = unrequestedPages;
