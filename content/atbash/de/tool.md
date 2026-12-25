# Atbasch kurz erklärt

Atbasch spiegelt das {{term:alphabet}}: A tauscht mit Z, B mit Y, C mit
X, und so weiter bis zur Mitte. Das Verfahren begann als Chiffre
hebräischer Schreiber und kommt im Buch Jeremia und im Talmud vor.
Schon der Name setzt sich aus dem ersten, letzten, zweiten und
vorletzten hebräischen Buchstaben zusammen. Es gibt keinen Schlüssel,
also ist Atbasch eine feste {{term:substitution}}. Zweimal angewandt
ergibt es wieder den Ausgangstext. Deshalb verschlüsselt und
entschlüsselt diese Seite Atbasch in einem.

## So benutzt du das Werkzeug

- Tippe oder füge deinen Text in {{control:message-input}} ein. Der
  gespiegelte Text erscheint in {{control:output}}.
- Wähle in {{control:alphabet-selector}} das Alphabet, das gespiegelt
  wird: standardmäßig Lateinisch, oder Deutsch, Französisch, Russisch,
  Ukrainisch, Hebräisch oder Griechisch. Bei Hebräisch bietet
  {{control:variant-selector}} auch die Schwesterchiffren Albam und
  Atbach an.
- Setze {{control:keep-spaces}} oder {{control:keep-case}}, um
  Wortgrenzen und Großbuchstaben zu behalten. Ziffern, Satzzeichen und
  Buchstaben außerhalb des gewählten Alphabets fallen weg.
- Verschlüsseln und Entschlüsseln sind derselbe Schritt.
  {{control:swap}} ändert nur die Beschriftung. Behalte zum
  Entschlüsseln das Alphabet des Absenders.

## Ein kurzes Beispiel

`REVERSEME` wird zu `IVEVIHVNV`. R ist der 18. Buchstabe und landet
auf I, dem 9. von hinten. E landet auf V. Gib `IVEVIHVNV` wieder ein,
und `REVERSEME` kommt zurück.

## Die Spiegeltabelle von Atbasch

Die Tabelle ist schon die ganze Chiffre. Such deinen Buchstaben in der
ersten Zeile, sein Partner im Geheimtext steht darunter.

|A|B|C|D|E|F|G|H|I|J|K|L|M|
|---|---|---|---|---|---|---|---|---|---|---|---|---|
|Z|Y|X|W|V|U|T|S|R|Q|P|O|N|

|N|O|P|Q|R|S|T|U|V|W|X|Y|Z|
|---|---|---|---|---|---|---|---|---|---|---|---|---|
|M|L|K|J|I|H|G|F|E|D|C|B|A|

## Hebräisches Atbasch bei Jeremia und in der jüdischen Tradition

Atbasch begann mit dem hebräischen Alphabet. Seine 22 Buchstaben
falten sich zu 11 Paaren: א mit ת, ב mit ש, ג mit ר. Wähle Hebräisch
in {{control:alphabet-selector}}, dann spiegelt das Werkzeug
hebräischen Text genau wie lateinischen.

### Scheschach und Leb-Kamai im Buch Jeremia

Jeremia 25,26 und 51,41 nennen ein Reich namens Scheschach (ששך).
Spiegle בבל, Babel, und du erhältst ששך. Jeremia 51,1 spricht vom Volk
von Leb-Kamai (לב קמי). Gespiegelt steht da כשדים, Kasdim: die
Chaldäer.

Der aramäische Targum liest Scheschach als Babel. Die Kommentatoren
Raschi (1040–1105) und Radak (etwa 1160–1235) sehen es genauso. Ein
Geheimnis war das kaum: Vers 51,41 nennt Babel ein paar Wörter später
offen beim Namen. Viele Fachleute sehen darin eher ein Wortspiel der
Schreiber als eine Tarnung.

### Atbasch und Albam im Talmud

Der Babylonische Talmud (Schabbat 104a) geht das Alphabet Paar für
Paar durch, א״ת ב״ש ג״ר ד״ק, und zieht aus jedem Paar eine Lehre.
Danach wechselt dieselbe Seite zu Albam (א״ל ב״ם): Das Alphabet wird
in der Mitte geteilt.

Sanhedrin 22a erzählt von der Schrift an der Wand Belsazars im Buch
Daniel. Die Weisen des Königs konnten sie nicht lesen, sagt Rav, weil
sie in Atbasch geschrieben war. Spiegle מנא מנא תקל ופרסין, und du
erhältst `יטת יטת אדך פוגחמט`, genau die Buchstaben, die der Talmud
zitiert.

### Albam, Atbach und Kabbala

Atbasch hat zwei Schwesterchiffren. Das Werkzeug bietet beide an,
sobald du Hebräisch wählst:

- **Albam** (אלב״ם) teilt das Alphabet in der Mitte: א gehört zu ל, ב
  zu מ.
- **Atbach** (את״ח) paart Buchstaben, deren Zahlenwerte zusammen 10
  oder 100 ergeben: א (1) mit ט (9), י (10) mit צ (90). In der hier
  genutzten Form mit 22 Buchstaben gehört ק zu ת und ר zu ש. ה und נ
  bleiben ohne Partner und tauschen miteinander.

Kabbalisten zählen diese Tauschverfahren zur Temura, dem „Austausch“.
Sie stehen neben der Gematrie, in der jeder Buchstabe auch eine Zahl
ist.

### Die Baphomet-These

1984 schlug der Qumran-Forscher Hugh Schonfield vor, „Baphomet“ sei
ein Atbasch-Code. Den Templern warf man vor, ein Idol dieses Namens
anzubeten. Auf Hebräisch geschrieben wird בפומת gespiegelt zu שופיא.
Schonfield las das als Sophia, griechisch für „Weisheit“. Die meisten
Historiker widersprechen: Der Name kommt eher von der altfranzösischen
Form von „Mohammed“. Gib בפומת ins Werkzeug ein und urteile selbst.

### Die hebräische Spiegeltabelle

Jede Spalte ist ein Paar. Beide Buchstaben tauschen miteinander.

|א|ב|ג|ד|ה|ו|ז|ח|ט|י|כ|
|---|---|---|---|---|---|---|---|---|---|---|
|ת|ש|ר|ק|צ|פ|ע|ס|נ|מ|ל|

Die Endbuchstaben ך ם ן ף ץ zählen als כ מ נ פ צ. Das Werkzeug faltet
sie und entfernt die Nikkud vor dem Spiegeln, also klappt auch
punktierter Text. Mit {{control:final-forms}} erscheinen Buchstaben am
Wortende in ihrer Endform, wie in Jeremias ששך.

## Fragen

### Ist Verschlüsseln mit Atbasch dasselbe wie Entschlüsseln?

Ja. Der Spiegel ist seine eigene Umkehrung: Wendest du ihn zweimal auf
eine Nachricht an, kommt der Ausgangstext zurück. Ein Schritt erledigt
beide Aufgaben.

### Braucht Atbasch einen Schlüssel?

Nein. Ein Alphabet lässt sich nur auf genau eine Weise umdrehen. Die
Zuordnung ist also fest und öffentlich. Die einzige Einstellung ist
das Alphabet, das das Werkzeug spiegelt.

### Was bedeutet „Atbasch“?

Der Name buchstabiert die Methode mit hebräischen Buchstaben: Aleph,
Taw, Bet, Schin. Aleph und Taw sind der erste und der letzte Buchstabe
des Alphabets, Bet und Schin der zweite und der vorletzte.

### Kommt Atbasch in der Bibel vor?

Ja. Kommentatoren finden es in drei Versen bei Jeremia: in 25,26 und
51,41, wo Scheschach für Babel steht, und in 51,1, wo Leb-Kamai für
Kasdim steht, die Chaldäer.

### Kann ich Atbasch mit hebräischen oder griechischen Buchstaben nutzen?

Ja. Wähle Hebräisch oder Griechisch in der Alphabetauswahl. Hebräisch
hat 22 Buchstaben, also tauscht א mit ת. Griechisch hat 24, also
tauscht Α mit Ω.

### Wie entschlüssele ich eine Atbasch-Nachricht?

Genauso, wie du sie verschlüsselst. Füge den Geheimtext in das Werkzeug
ein, und der Spiegel liefert den Klartext. Behalte das Alphabet des
Absenders, sonst landen die Buchstaben an den falschen Stellen.

## Mehr erfahren

Ohne jeden Schlüssel heißt Atbasch „knacken“ nur: es erkennen.
Probier den Spiegel einmal aus. Entweder ergibt sich Sinn, oder es ist
etwas anderes.

- [So funktioniert Atbasch](/encoder/atbash/learn), mit der
  vollständigen Spiegeltabelle
- [Die Geschichte von Atbasch](/encoder/atbash/history), vom Buch
  Jeremia bis zu Rätselbüchern
- [Übungsaufgaben zu Atbasch](/encoder/atbash/practice)
