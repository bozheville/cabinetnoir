# Die Vigenère-Verschlüsselung knacken

Der sich wiederholende {{term:key}} macht die Chiffre knackbar. Diese
Seite erklärt den Angriff. Zu jedem Schritt gibt es einen passenden
Schritt im geführten Knacker des Werkzeugs. So kannst du beim Lesen
mitmachen.

{{challenge:vigenere-demo}}

## Die Schwachstelle: Der Schlüssel wiederholt sich

Beim Verschlüsseln rückt Buchstabe *i* des Klartexts um
Schlüsselbuchstabe *i* vor. Der Schlüssel ist aber kurz. Bei einem
Schlüssel aus 5 Buchstaben rückt Buchstabe *i+5* deshalb wieder um
*denselben* Schlüsselbuchstaben vor. Steht im Klartext derselbe
Buchstabe an zwei Stellen, deren Abstand ein Vielfaches der
Schlüssellänge ist, zeigt auch der {{term:ciphertext}} dort denselben
Buchstaben. Lange Texte wiederholen häufige Buchstabengruppen (the, and,
tion …). Diese Wiederholungen verraten die {{term:key-length}}.

## Schritt 1: die Schlüssellänge finden

Es gibt zwei unabhängige Hinweise. Beide zeigt der Knacker auf seinen
Karten mit den Schlüssellängen:

- **Wiederholte Folgen.** Das ist der {{term:kasiski-examination}}:
  Suche Buchstabengruppen, die mehrmals vorkommen, und miss ihre
  Abstände. Dann suchst du Längen, die viele dieser Abstände teilen.
  Sind die Abstände 12 und 18, teilt die Schlüssellänge beide. 6 ist
  also ein besserer Tipp als 36.
- **Der {{term:index-of-coincidence}}.** Für eine mögliche Länge N
  teilst du den Text in N Teiltexte (jeden N-ten Buchstaben). Dann misst
  du, wie englisch jeder Teiltext aussieht. Englisch kommt auf etwa
  0,067, zufällige Buchstaben auf etwa 0,038. Ist N die richtige
  Schlüssellänge, wurde jeder Teiltext um *einen einzigen* Buchstaben
  verschoben. Er sieht dann immer noch wie Englisch aus.

## Schritt 2: Jeder Teiltext ist eine Caesar-Verschlüsselung

Kennst du die Schlüssellänge, ist jeder Teiltext mit einem festen
Schlüsselbuchstaben verschlüsselt. Er ist also nur noch eine
Caesar-Verschlüsselung, wie sie jedes Schulkind knackt. Das Diagramm im
Werkzeug legt die Buchstabenzählung eines Teiltexts neben die englische
Häufigkeitstabelle. Dreh es, bis die hohen Balken über den hohen
Vergleichsbalken stehen. Der angezeigte Buchstabe ist dann der
Schlüsselbuchstabe dieses Teiltexts. Eine Drehung pro Teiltext, und der
ganze Schlüssel liegt offen. In der Vorschau wird der Text dabei Schritt
für Schritt lesbar.

## Wenn auch das Alphabet gemischt ist

Alles bisher setzt voraus, dass du das Alphabet kennst, entlang dessen
die Teiltexte verschoben sind. Ein vorsichtiger Absender mischt es.
Meist nimmt er ein Schlüsselwortalphabet (KRYPTOSABCDEFGHIJLMN …). Dann
passt keine Drehung des Diagramms zu Englisch: Die Balken stehen in
falscher Reihenfolge und sind nicht nur verschoben. Der Knacker prüft
das gleich nach der Schlüssellänge. Er vergleicht jeden Teiltext bei
seiner besten Verschiebung mit Englisch. Passt selbst die beste
Verschiebung schlecht, schlägt er vor, das Alphabet zu rekonstruieren.

Warum überstehen die Häufigkeiten zwei Verschlüsselungsschichten? Weil
der Text zuerst nach der Schlüssellänge in Teiltexte zerlegt wurde.
Innerhalb eines Teiltexts sind das geheime Alphabet und die
Verschiebung für jeden Buchstaben gleich. Zusammen wirken sie wie ein
fester Buchstabentausch: Jedes E in Teiltext 1 wird zum selben
Geheimtextbuchstaben. Ein Tausch benennt Buchstaben um, behält aber ihre
Anzahl. Jeder Teiltext hat also noch sein „E“, nur unter anderem Namen.
Würdest du die Teiltexte mischen, ginge das verloren, denn E würde zu
mehreren Buchstaben. Deshalb kommt die Schlüssellänge zuerst.

Die Rekonstruktion klappt, weil jeder Teiltext entlang *desselben*
Alphabets verschoben wurde. Nimm das Klartext-E: In Teiltext 1 wurde es
etwa zu X, in Teiltext 2 zu Q. Dann liegen X und Q im geheimen Alphabet
einen festen Abstand auseinander. Dieser Abstand entspricht dem
Abstand der beiden Schlüsselbuchstaben. Jeder andere Klartextbuchstabe
zeigt zwischen diesen beiden Teiltexten denselben Abstand. Ordne also
Buchstaben zweier Teiltexte einander zu, die für denselben
Klartextbuchstaben stehen. Häufige gehören zu häufigen, die
Partnerhinweise im Werkzeug helfen dabei. Jedes Paar setzt zwei
Buchstaben auf einen Ring mit 26 Plätzen.

Paare greifen ineinander: Steht Q fest, landet auch sein Partner in
einem dritten Teiltext. Ein paar Dutzend Paare rekonstruieren den ganzen
Ring. Ein falsches Paar widerspricht dem Ring und wird sofort markiert.
Eine Anzeige zeigt, wie englisch alle Teiltexte aussehen, wenn du sie
am Ring neu ausrichtest.

Der Ring ist nur bis auf zwei Dinge bekannt: wo er beginnt und in
welchen Schritten er läuft. Jede solche Lesart entschlüsselt den Text,
nur mit einem anderen Schlüssel. Ist eine dieser Lesarten ein
Schlüsselwortalphabet, zeigt das Werkzeug sie an. Damit kennst du auch
das Alphabet-Schlüsselwort des Absenders. Danach läuft Schritt 2 wie
gewohnt, nur mit dem rekonstruierten Alphabet. Das ist dasselbe
Prinzip „Teile und herrsche“ wie beim Quadrat der Nihilisten-Chiffre:
Erst den Schlüssel abziehen, dann ergibt sich das Alphabet.

{{challenge:vigenere-mixed-demo}}

## Eine Abkürzung: wahrscheinliche Wörter

Manchmal kannst du ein Wort erraten, das im Klartext stehen muss: eine
Grußformel, einen Namen, „attack“. Ein solches Wort heißt
{{term:crib}}. Leg es an eine Stelle und ziehe ab: Jeder
Geheimtextbuchstabe minus der geratene Klartextbuchstabe ergibt einen
Schlüsselbuchstaben. Ein richtiger Tipp verrät mehrere
Schlüsselbuchstaben auf einmal. Ein falscher fällt durch, weil er sich
selbst widerspricht.

## Die Grenzen

- **Kurze Texte täuschen.** Mit wenigen Buchstaben pro Teiltext wird die
  Häufigkeitsanalyse zum Raten. Deshalb warnt dich der Knacker, und
  deshalb hilft ein wahrscheinliches Wort.
- **Lange Schlüssel tun weh.** Ein Schlüssel so lang wie der Text, nur
  einmal benutzt, ist das Ideal ohne jede {{term:substitution}}: das
  One-Time-Pad. Es ist die einzige Chiffre, deren Sicherheit bewiesen
  ist. Vigenère mit einem Einmalschlüssel *ist* ein One-Time-Pad.
- **Der Rest ist Buchhaltung.** Steht die Schlüssellänge fest, läuft der
  Rest mechanisch. Genau deshalb übernimmt der geführte Knacker das
  Rechnen, während du die Entscheidungen triffst.
