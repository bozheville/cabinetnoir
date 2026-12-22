# Die Beaufort-Chiffre knacken

Der sich wiederholende {{term:key}} macht die Chiffre knackbar. Der
Angriff ist der Vigenère-Angriff mit einer Spiegelung. Diese Seite
erklärt ihn. Zu jedem Schritt gibt es einen passenden Schritt im
geführten Knacker des Werkzeugs. So kannst du beim Lesen mitmachen.

{{challenge:beaufort-demo}}

## Die Schwachstelle: Der Schlüssel wiederholt sich

Beim Verschlüsseln wird Buchstabe *i* des Klartexts von
Schlüsselbuchstabe *i* abgezogen. Der Schlüssel ist aber kurz. Bei
einem Schlüssel aus 5 Buchstaben wird Buchstabe *i+5* deshalb wieder
von *demselben* Schlüsselbuchstaben abgezogen. Der {{term:ciphertext}}
ist periodisch. Diese Periode verrät die {{term:key-length}} genau wie
bei Vigenère.

## Schritt 1: die Schlüssellänge finden

Beide klassischen Hinweise funktionieren unverändert:

- **Wiederholte Folgen.** Das ist der {{term:kasiski-examination}}:
  Suche Buchstabengruppen, die mehrmals vorkommen, und miss ihre
  Abstände. Dann suchst du Längen, die viele dieser Abstände teilen.
- **Der {{term:index-of-coincidence}}.** Für eine mögliche Länge N
  teilst du den Text in N Teiltexte (jeden N-ten Buchstaben). Dann misst
  du, wie englisch jeder Teiltext aussieht. Die Richtung der Subtraktion
  sieht dieses Maß nicht. Es misst nur, wie *ungleich* die Buchstaben
  verteilt sind. Deshalb funktioniert es für Beaufort genauso wie für
  Vigenère.

## Schritt 2: Jeder Teiltext ist eine gespiegelte Caesar-Verschlüsselung

Kennst du die Schlüssellänge, ist jeder Teiltext mit einem festen
Schlüsselbuchstaben verschlüsselt. Seine Buchstaben wurden aber vor
(oder nach) der Verschiebung *gespiegelt*. Praktisch heißt das: Legt
das Werkzeug die Buchstabenzählung eines Teiltexts neben die englische
Häufigkeitstabelle, passen die hohen Balken zu den Vergleichsbalken *in
umgekehrter Richtung*. Dreh das Diagramm, bis die umgekehrte Kurve
passt. Der angezeigte Buchstabe ist dann der Schlüsselbuchstabe dieses
Teiltexts. Wer die Spiegelung vergisst, bekommt Buchstabensalat. Das
Diagramm im Knacker zeichnet die gespiegelte Kurve einfach selbst.

(Bei der **Beaufort-Variante** gibt es gar keine Spiegelung. Ihre
Teiltexte verhalten sich genau wie Vigenère-Teiltexte. Deshalb sind die
beiden statistisch nicht zu unterscheiden.)

## Wenn auch das Alphabet gemischt ist

Ein gemischtes Alphabet macht das Diagramm bei Beaufort genauso nutzlos
wie bei Vigenère. Es fällt auch auf dieselbe Weise: Ordne Buchstaben
zweier Teiltexte einander zu, die für denselben Klartextbuchstaben
stehen. Die Paare greifen ineinander und ergeben den Alphabetring. Die
Spiegelung ändert daran nichts, denn zwei Teiltexte zeigen denselben
Klartextbuchstaben immer noch in festem Abstand. Der Alphabetschritt
des Knackers funktioniert deshalb für beide Varianten unverändert.

Auch die Häufigkeiten überstehen beide Schichten aus demselben Grund.
Innerhalb eines Teiltexts sind Alphabet und Schlüsselbuchstabe fest.
Der Teiltext ist also ein einziger Buchstabentausch: Er benennt
Buchstaben um, behält aber ihre Anzahl.

## Eine Abkürzung: wahrscheinliche Wörter

Ein geratenes Wort hilft auch hier, nur mit umgedrehter Subtraktion:
Jeder Geheimtextbuchstabe *plus* der geratene Klartextbuchstabe ergibt
einen Schlüsselbuchstaben. Bei der Variante rechnest du geratenen
Buchstaben *minus* Geheimtextbuchstaben. Das Feld für das
wahrscheinliche Wort im Werkzeug rechnet passend zur Variante, die du
gerade knackst.

## Die Grenzen

- **Kurze Texte täuschen.** Mit wenigen Buchstaben pro Teiltext wird die
  Häufigkeitsanalyse zum Raten. Deshalb warnt dich der Knacker, und
  deshalb hilft ein wahrscheinliches Wort.
- **Die Variante geht in der Menge unter.** Geheimtexte der
  Beaufort-Variante sind genau Vigenère-Geheimtexte mit negiertem
  Schlüssel. Wer sie abfängt, kann nicht einmal sagen, welche der beiden
  Chiffren du benutzt hast. Ein schwacher Trost, denn beide fallen
  demselben Angriff zum Opfer.
- **Lange Schlüssel tun weh.** Ein Schlüssel so lang wie der Text, nur
  einmal benutzt, ist das Ideal des One-Time-Pads. Diese Eigenschaft
  erbt Beaufort von Vigenère.
