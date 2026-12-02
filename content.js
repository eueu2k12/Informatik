/* =====================================================================
   content.js – alle Inhalte der Informatik-App (Klasse 5, Gymnasium).
   Themen: Hardware, Software, Betriebssysteme. Format: siehe DOKUMENTATION.md
   ===================================================================== */
window.CONTENT = {
  app: {
    title: "Informatik Trainer",
    child: "Mia",
    line: "Klasse 5 · Informatik",
    version: "Version 0.2612",
    copyright: "Copyright by Patrick Uhle",
    storageKey: "informatik",   // EINDEUTIG pro App (Lernstand)
    merke: "Ein Computer besteht aus <b>Hardware</b> (kann man anfassen) und <b>Software</b> (Daten und Programme)."
  },

  /* Themen = obere Reiter. lern = Karten im Bereich „Lernen“ */
  topics: [
    { id: "H", route: "hardware", name: "Hardware", nav: "Hardware", icon: "🖥️", lern: [
      { h: "Was ist Hardware?", p: "Zur Hardware gehören alle sichtbaren technischen Geräte eines Computers, zum Beispiel Tastatur, Prozessor und Arbeitsspeicher. Hardware kann man „anfassen“." },
      { h: "Aufbau eines Computersystems", items: [
        { icon: "⌨️", h: "Tastatur", chip: "Eingabe", p: "Damit gibst du Buchstaben, Zahlen, Sonderzeichen und Befehle ein." },
        { icon: "🗄️", h: "Grundgerät", p: "Der „eigentliche“ Computer. Darin stecken zum Beispiel der Prozessor und die Laufwerke." },
        { icon: "🖥️", h: "Bildschirm", chip: "Ausgabe", p: "Das wichtigste Ausgabegerät: Er zeigt an, was du eingibst und was der Computer ausgibt." },
        { icon: "🖱️", h: "Maus", chip: "Eingabe", p: "Damit öffnest und schließt du zum Beispiel Dateien und arbeitest direkt auf dem Bildschirm." },
        { icon: "🖨️", h: "Drucker", chip: "Ausgabe", p: "Er bringt Dokumente wie Texte und Fotos aufs Papier." },
        { icon: "🔌", h: "Verbindungskabel", p: "Sie verbinden das Grundgerät mit Tastatur, Maus, Drucker und so weiter. Auch Computer im Netzwerk werden so verbunden." }
      ] },
      { merke: "Eingabegeräte: Tastatur und Maus. Ausgabegeräte: Bildschirm und Drucker." }
    ] },
    { id: "S", route: "software", name: "Software", nav: "Software", icon: "💾", lern: [
      { h: "Was ist Software?", p: "Software ist alles, was man auf dem Computer benutzt, aber nicht anfassen kann: die <b>Daten</b> und die <b>Programme</b>." },
      { h: "Software im Überblick", items: [
        { icon: "💾", h: "Software", p: "Daten und Programme" },
        { icon: "📄", h: "Daten", p: "zum Beispiel ein geschriebener Brief oder Fotos", lvl: 1 },
        { icon: "⚙️", h: "Programme", p: "es gibt drei Gruppen:", lvl: 1 },
        { icon: "🧑‍💻", h: "Programmiersprachen", p: "Lazarus, Turbo Pascal, C++", lvl: 2 },
        { icon: "🪟", h: "Betriebssysteme", p: "Linux, Windows 10", lvl: 2 },
        { icon: "📝", h: "Anwenderprogramme", p: "Textverarbeitung, Tabellenkalkulation", lvl: 2 }
      ] },
      { merke: "Hardware kann man anfassen, Software nicht." }
    ] },
    { id: "B", route: "betriebssysteme", name: "Betriebssysteme", nav: "Betriebs&shy;systeme", icon: "🪟", lern: [
      { h: "Was ist ein Betriebssystem?", p: "Das Betriebssystem ist das wichtigste Programm eines Computers. Es steuert die Hardware und sorgt dafür, dass andere Programme laufen und du den Computer bedienen kannst." },
      { h: "Die bekanntesten Betriebssysteme", items: [
        { icon: "🪟", h: "Windows", chip: "Microsoft", p: "Auf PCs und Laptops am weitesten verbreitet. Es gibt mehrere Versionen, zum Beispiel Windows 10 und Windows 11." },
        { icon: "🍎", h: "macOS", chip: "Apple", p: "Läuft auf den Computern von Apple (Mac, MacBook, iMac)." },
        { icon: "🐧", h: "Linux", chip: "frei", p: "Ein freies Betriebssystem, das viele Menschen gemeinsam entwickeln. Sein Maskottchen ist der Pinguin Tux." }
      ] },
      { merke: "Windows, macOS und Linux gehören zur Software. Sie sind Betriebssysteme." }
    ] },
    { id: "F", route: "zehnfinger", name: "10-Finger-Schreiben", title: "10-Finger-Schreiben", nav: "10-Finger", icon: "⌨️", train: 1, lern: [
      { h: "Warum 10-Finger-Schreiben?", p: "Wenn du alle zehn Finger benutzt und nicht auf die Tastatur schaust, schreibst du schneller und machst weniger Fehler. Dazu braucht man etwas Übung. Jeden Tag ein paar Minuten reichen." },
      { merke: "Das echte Schreiben lernst du an einer richtigen Computer-Tastatur. Die App hilft dir beim Merken und Üben." },
      { h: "Die richtige Haltung", items: [
        { icon: "🪑", h: "Sitzen", p: "Gerade sitzen, die Füße stehen auf dem Boden, die Unterarme sind locker." },
        { icon: "👀", h: "Blick", p: "Schau auf den Bildschirm oder auf die Vorlage, nicht auf die Tastatur." },
        { icon: "✋", h: "Hände", p: "Die Handgelenke sind locker, die Finger leicht gekrümmt." }
      ] },
      { h: "Grundstellung", items: [
        { icon: "🤚", h: "Linke Hand", p: "Kleiner Finger auf <b>A</b>, Ringfinger auf <b>S</b>, Mittelfinger auf <b>D</b>, Zeigefinger auf <b>F</b>." },
        { icon: "✋", h: "Rechte Hand", p: "Zeigefinger auf <b>J</b>, Mittelfinger auf <b>K</b>, Ringfinger auf <b>L</b>, kleiner Finger auf <b>Ö</b>." },
        { icon: "👍", h: "Daumen", p: "Beide Daumen liegen auf der Leertaste. Du tippst sie mit einem Daumen." }
      ] },
      { kb: 1 },
      { merke: "Auf F und J spürst du kleine Erhebungen. Daran findest du die Grundstellung ohne hinzuschauen. Nach jedem Anschlag geht der Finger zurück." }
    ] }
  ],

  /* Begriffe zum Tippen: u = Thema, q = Frage, a = Antwort (Alternativen mit |) */
  terms: [
    { u: "H", q: "Mit diesem Gerät gibst du Buchstaben, Zahlen und Befehle ein.", a: "Tastatur" },
    { u: "H", q: "Der „eigentliche“ Computer mit Prozessor und Laufwerken", a: "Grundgerät" },
    { u: "H", q: "Das wichtigste Ausgabegerät, das Eingabe und Ausgabe anzeigt", a: "Bildschirm|Monitor" },
    { u: "H", q: "Eingabegerät zum Öffnen und Schließen von Dateien", a: "Maus" },
    { u: "H", q: "Gerät, das Texte und Fotos auf Papier ausgibt", a: "Drucker" },
    { u: "H", q: "Sie verbinden das Grundgerät mit Tastatur, Maus und Drucker.", a: "Verbindungskabel|Kabel" },
    { u: "H", q: "Alle sichtbaren, anfassbaren Geräte eines Computers", a: "Hardware" },
    { u: "S", q: "Alle Daten und Programme eines Computers", a: "Software" },
    { u: "S", q: "Ein geschriebener Brief oder Fotos gehören zu den …", a: "Daten" },
    { u: "S", q: "Lazarus, Turbo Pascal und C++ gehören zu den …", a: "Programmiersprachen", alt: ["Programmiersprache"] },
    { u: "S", q: "Textverarbeitung und Tabellenkalkulation gehören zu den …", a: "Anwenderprogramme", alt: ["Anwenderprogramm", "Anwendungsprogramme", "Anwendungsprogramm"] },
    { u: "S", q: "Linux und Windows 10 gehören zu den …", a: "Betriebssysteme", alt: ["Betriebssystem"] },
    { u: "B", q: "Windows, macOS und Linux sind drei …", a: "Betriebssysteme", alt: ["Betriebssystem"] },
    { u: "B", q: "Betriebssystem von Microsoft", a: "Windows" },
    { u: "B", q: "Betriebssystem von Apple für Mac-Computer", a: "macOS|Mac OS" },
    { u: "B", q: "Freies Betriebssystem mit dem Pinguin Tux als Maskottchen", a: "Linux" },
    { u: "B", q: "Diese Firma stellt Windows her.", a: "Microsoft" },
    { u: "B", q: "Diese Firma stellt macOS her.", a: "Apple" },
    { u: "F", q: "So heißt die Ausgangsposition der Finger auf den Tasten ASDF und JKLÖ.", a: "Grundstellung" },
    { u: "F", q: "Mit dieser Taste schreibst du Leerzeichen. Du tippst sie mit dem Daumen.", a: "Leertaste" },
    { u: "F", q: "Welche Finger liegen in der Grundstellung auf der Leertaste?", a: "Daumen" }
  ],

  /* Quiz (Multiple Choice): wrong = falsche Antworten */
  quiz: [
    { u: "H", q: "Wofür benutzt man die Tastatur?", a: "Zum Eingeben von Buchstaben, Zahlen und Befehlen", wrong: ["Zum Ausdrucken von Fotos", "Zum Anzeigen von Bildern"] },
    { u: "H", q: "Was ist das Grundgerät?", a: "Der „eigentliche“ Computer mit Prozessor und Laufwerken", wrong: ["Ein Gerät, das Papier bedruckt", "Ein Kabel zwischen Maus und Tastatur"] },
    { u: "H", q: "Welches Gerät ist das wichtigste Ausgabegerät?", a: "Der Bildschirm", wrong: ["Die Tastatur", "Die Maus"], e: "Er zeigt an, was du eingibst und was der Computer ausgibt." },
    { u: "H", q: "Mit welchem Gerät öffnest und schließt du Dateien?", a: "Mit der Maus", wrong: ["Mit dem Drucker", "Mit dem Verbindungskabel"] },
    { u: "H", q: "Was macht der Drucker?", a: "Er gibt Texte und Fotos auf Papier aus", wrong: ["Er zeigt die Eingabe an", "Er speichert Fotos im Computer"] },
    { u: "H", q: "Wozu dienen Verbindungskabel?", a: "Sie verbinden das Grundgerät mit Tastatur, Maus und Drucker", wrong: ["Sie drucken Texte aus", "Sie zeigen Bilder an"] },
    { u: "H", q: "Welches Gerät ist ein Ausgabegerät?", a: "Der Drucker", wrong: ["Die Tastatur", "Die Maus"] },
    { u: "H", q: "Welches Gerät ist ein Eingabegerät?", a: "Die Tastatur", wrong: ["Der Bildschirm", "Der Drucker"] },
    { u: "H", q: "Welches Beispiel gehört NICHT zur Hardware?", a: "Ein Textverarbeitungsprogramm", wrong: ["Der Prozessor", "Der Arbeitsspeicher", "Die Tastatur"], e: "Programme gehören zur Software, die man nicht anfassen kann." },
    { u: "H", q: "Wahr oder falsch: Hardware kann man anfassen.", a: "Wahr", wrong: ["Falsch"] },

    { u: "S", q: "Was gehört alles zur Software?", a: "Daten und Programme", wrong: ["Tastatur und Maus", "Nur Computerspiele"] },
    { u: "S", q: "Welches Beispiel ist ein Anwenderprogramm?", a: "Textverarbeitung", wrong: ["Linux", "C++", "Windows 10"] },
    { u: "S", q: "Welches Beispiel ist eine Programmiersprache?", a: "Turbo Pascal", wrong: ["Windows 10", "Tabellenkalkulation", "Linux"] },
    { u: "S", q: "Zu welcher Gruppe gehört Windows 10?", a: "Betriebssysteme", wrong: ["Programmiersprachen", "Anwenderprogramme"] },
    { u: "S", q: "Was ist ein Beispiel für Daten?", a: "Ein geschriebener Brief", wrong: ["Die Maus", "Der Bildschirm"] },
    { u: "S", q: "Wahr oder falsch: Software kann man anfassen.", a: "Falsch", wrong: ["Wahr"], e: "Anfassen kann man nur Hardware. Software sind Daten und Programme." },
    { u: "S", q: "In wie viele Gruppen teilt man Programme ein?", a: "3", wrong: ["2", "5"], e: "Programmiersprachen, Betriebssysteme und Anwenderprogramme." },
    { u: "S", q: "Womit schreibst du einen Brief am Computer?", a: "Mit einer Textverarbeitung", wrong: ["Mit einer Programmiersprache", "Mit einem Betriebssystem"] },
    { u: "S", q: "Wofür ist eine Tabellenkalkulation gedacht?", a: "Zum Rechnen mit Zahlen in Tabellen", wrong: ["Zum Schreiben von Briefen", "Zum Anschließen von Geräten"] },

    { u: "B", q: "Welches Betriebssystem stammt von Microsoft?", a: "Windows", wrong: ["macOS", "Linux"] },
    { u: "B", q: "Auf welchen Computern läuft macOS?", a: "Auf Computern von Apple", wrong: ["Auf Computern von Microsoft", "Auf jedem Drucker"] },
    { u: "B", q: "Welches Betriebssystem ist frei? Jeder darf es kostenlos nutzen und weiterentwickeln.", a: "Linux", wrong: ["Windows", "macOS"] },
    { u: "B", q: "Welches Tier ist das Maskottchen von Linux?", a: "Ein Pinguin", wrong: ["Ein Delfin", "Ein Eisbär"] },
    { u: "B", q: "Wozu braucht ein Computer ein Betriebssystem?", a: "Es steuert den Computer und verbindet Hardware und Programme", wrong: ["Es druckt Dokumente aus", "Es ersetzt die Tastatur"] },
    { u: "B", q: "Zu welcher Gruppe gehören Windows, macOS und Linux?", a: "Betriebssysteme", wrong: ["Programmiersprachen", "Anwenderprogramme"] },
    { u: "B", q: "Welche Firma stellt macOS her?", a: "Apple", wrong: ["Microsoft", "Samsung"] },
    { u: "B", q: "Wahr oder falsch: Linux gehört einer einzigen Firma.", a: "Falsch", wrong: ["Wahr"], e: "Linux wird von vielen Menschen gemeinsam entwickelt." },
    { u: "B", q: "Welches Betriebssystem ist auf PCs und Laptops am weitesten verbreitet?", a: "Windows", wrong: ["macOS", "Linux"] },
    { u: "F", q: "Auf welcher Taste liegt der linke Zeigefinger in der Grundstellung?", a: "F", wrong: ["A","D"] },
    { u: "F", q: "Auf welcher Taste liegt der rechte Zeigefinger in der Grundstellung?", a: "J", wrong: ["K","H"] },
    { u: "F", q: "An welchen Tasten fühlst du kleine Erhebungen?", a: "An F und J", wrong: ["An A und Ö","An Q und P"] },
    { u: "F", q: "Welcher Finger drückt die Leertaste?", a: "Der Daumen", wrong: ["Der Zeigefinger","Der kleine Finger"] },
    { u: "F", q: "Welche Tasten gehören zur Grundstellung der linken Hand?", a: "A S D F", wrong: ["Q W E R","Y X C V"] },
    { u: "F", q: "Welche Tasten gehören zur Grundstellung der rechten Hand?", a: "J K L Ö", wrong: ["U I O P","N M , ."] },
    { u: "F", q: "Mit welchem Finger tippst du die Taste D?", a: "Linker Mittelfinger", wrong: ["Linker Ringfinger","Linker Zeigefinger"] },
    { u: "F", q: "Mit welchem Finger tippst du die Taste L?", a: "Rechter Ringfinger", wrong: ["Rechter Mittelfinger","Rechter kleiner Finger"] },
    { u: "F", q: "Mit welchem Finger tippst du die Taste A?", a: "Linker kleiner Finger", wrong: ["Linker Ringfinger","Linker Zeigefinger"] },
    { u: "F", q: "Mit welchem Finger tippst du die Taste E?", a: "Linker Mittelfinger", wrong: ["Linker Zeigefinger","Rechter Mittelfinger"] },
    { u: "F", q: "Mit welchem Finger tippst du die Taste U?", a: "Rechter Zeigefinger", wrong: ["Rechter Mittelfinger","Linker Zeigefinger"] },
    { u: "F", q: "Mit welchem Finger tippst du die Taste T?", a: "Linker Zeigefinger", wrong: ["Linker Mittelfinger","Rechter Zeigefinger"] },
    { u: "F", q: "Mit welchem Finger tippst du die Taste P?", a: "Rechter kleiner Finger", wrong: ["Rechter Ringfinger","Rechter Mittelfinger"] },
    { u: "F", q: "Wohin schaust du beim 10-Finger-Schreiben?", a: "Auf den Bildschirm oder die Vorlage", wrong: ["Auf die Tastatur","Auf die Finger"] },
    { u: "F", q: "Wahr oder falsch: Beim 10-Finger-Schreiben benutzt man alle zehn Finger.", a: "Wahr", wrong: ["Falsch"] }
  ],

  /* Lückentexte: ___ = Lücke */
  fill: [
    { u: "H", q: "Mit der ___ tippt man Buchstaben, Zahlen und Sonderzeichen ein.", a: "Tastatur" },
    { u: "H", q: "Der ___ ist das wichtigste Ausgabegerät.", a: "Bildschirm|Monitor" },
    { u: "H", q: "Mit der ___ kann man Dateien öffnen und schließen.", a: "Maus" },
    { u: "H", q: "Texte und Fotos druckt man mit dem ___ aus.", a: "Drucker" },
    { u: "H", q: "Im Grundgerät stecken zum Beispiel der Prozessor und die ___.", a: "Laufwerke|Laufwerk" },
    { u: "H", q: "Alle Geräte eines Computers, die man anfassen kann, nennt man ___.", a: "Hardware" },
    { u: "H", q: "Das Grundgerät ist durch ___ mit Tastatur, Maus und Drucker verbunden.", a: "Verbindungskabel|Kabel" },
    { u: "S", q: "Software besteht aus Daten und ___.", a: "Programmen|Programme" },
    { u: "S", q: "Ein geschriebener Brief und Fotos sind ___.", a: "Daten" },
    { u: "S", q: "Lazarus, Turbo Pascal und C++ sind ___.", a: "Programmiersprachen" },
    { u: "S", q: "Linux und Windows 10 sind ___.", a: "Betriebssysteme" },
    { u: "S", q: "Textverarbeitung und Tabellenkalkulation sind ___.", a: "Anwenderprogramme|Anwendungsprogramme" },
    { u: "S", q: "Hardware kann man anfassen, ___ nicht.", a: "Software" },
    { u: "B", q: "___ ist das Betriebssystem von Microsoft.", a: "Windows" },
    { u: "B", q: "Das Betriebssystem ___ gibt es auf den Computern von Apple.", a: "macOS|Mac OS" },
    { u: "B", q: "Das Maskottchen von ___ ist ein Pinguin.", a: "Linux" },
    { u: "B", q: "Windows, macOS und Linux sind ___.", a: "Betriebssysteme" },
    { u: "B", q: "Ein Betriebssystem steuert die ___ des Computers.", a: "Hardware" },
    { u: "B", q: "macOS wird von der Firma ___ hergestellt.", a: "Apple" },
    { u: "B", q: "Windows stammt von der Firma ___.", a: "Microsoft" },
    { u: "F", q: "Die Finger liegen in der ___ auf den Tasten ASDF und JKLÖ.", a: "Grundstellung" },
    { u: "F", q: "Die Daumen liegen auf der ___.", a: "Leertaste" },
    { u: "F", q: "Der linke Zeigefinger liegt auf der Taste ___.", a: "F" },
    { u: "F", q: "Der rechte Zeigefinger liegt auf der Taste ___.", a: "J" },
    { u: "F", q: "Beim 10-Finger-Schreiben schaut man nicht auf die ___.", a: "Tastatur" },
    { u: "F", q: "Mit dem linken Mittelfinger tippt man in der Grundreihe die Taste ___.", a: "D" }
  ],

  /* Tipp-Training: k = erlaubte Buchstaben, nw = neue Buchstaben (kommen häufiger vor), words = echte Wörter */
  lessons: [
    { h: "Grundreihe: A S D F  J K L Ö", k: "asdfjklö", nw: "" },
    { h: "Neu: G und H", k: "asdfjklögh", nw: "gh" },
    { h: "Neu: E und I", k: "asdfjklöghei", nw: "ei" },
    { h: "Neu: R und U", k: "asdfjklögheiru", nw: "ru" },
    { h: "Neu: T und Z", k: "asdfjklögheirutz", nw: "tz" },
    { h: "Neu: O, N und M", k: "asdfjklögheirutzonm", nw: "onm" },
    { h: "Neu: W, C und P", k: "asdfjklögheirutzonmwcp", nw: "wcp" },
    { h: "Wörter aus der Informatik", words: ["tastatur", "maus", "bildschirm", "drucker", "kabel", "laufwerk", "hardware", "software", "programm", "daten", "windows", "linux", "apple", "prozessor", "speicher", "computer", "datei", "ordner", "fenster"] }
  ]
};

FD.cfg.awards = [[100, "Anfänger", "🌱"], [250, "Klick-Entdecker", "🖱️"], [500, "Tasten-Flitzer", "⌨️"], [1000, "Computer-Profi", "💻"], [1500, "Programmierexperte", "🏆"]];
