# Die Autokey-Verschlüsselung knacken

Die Autokey-Verschlüsselung hat keinen sich wiederholenden
{{term:key}}, den man finden könnte. Der Vigenère-Angriff findet hier
also nichts. Dafür hat sie eine schwächere Stelle: Der Schlüssel *ist*
Klartext. Diese Seite erklärt den Angriff, bei dem du ein
wahrscheinliches Wort am Text entlangschiebst. Ein solches Wort heißt
{{term:crib}}. Zu jedem Schritt gibt es einen passenden Schritt im
geführten Knacker des Werkzeugs. So kannst du beim Lesen mitmachen.

{{challenge:autokey-demo}}

## Warum der klassische Angriff scheitert

Die Periode ist weg. Der Schlüsselstrom besteht aus Startschlüssel und
danach Klartext. Zwei gleiche Klartextbuchstaben werden deshalb fast
nie zweimal gleich verschlüsselt. Wiederholte Folgen versiegen, und
die Häufigkeitsanalyse findet keine Teiltexte, auf die sie bauen kann.
Der Kasiski-Test und der {{term:index-of-coincidence}} gehen beide
leer aus.

## Die Schwachstelle: Der Schlüssel ist die Nachricht

Jeder Buchstabe des Schlüsselstroms nach dem Startschlüssel ist ein
Klartextbuchstabe, der eine Startschlüssellänge früher steht. Ein
geratenes Klartextwort erfüllt deshalb eine doppelte Aufgabe:

1. **Schieb das Wort.** Leg deine Vermutung an jede Position des
   {{term:ciphertext}}. An Position *p* ergeben sich daraus
   Schlüsselbuchstaben K = C − Vermutung. Bei Autokey *sind* diese
   Schlüsselbuchstaben Klartext von einer Startschlüssellänge früher.
   Eine falsche Lage liefert Buchstabensalat, die richtige lesbares
   Englisch.
2. **Roll ab.** Stimmt die Lage, setzen sich die bekannten
   Klartextbuchstaben von selbst fort. Ein gewonnener Buchstabe an
   Position *p* wird zum Schlüssel an *p + L* und verrät dort den
   Klartext. Rückwärts zeigt sich der Buchstabe an *p − L* auf dieselbe
   Weise. Nach ein paar Durchgängen decken die Ketten alles ab, was die
   Positionsklassen des Worts erreichen.
3. **Lies den Startschlüssel ab.** Die ersten *L* Buchstaben des
   Schlüsselstroms sind der Startschlüssel: K(i) = C(i) − P(i) für jeden
   von ihnen. Wo das Wort nie hinkam, bleiben Buchstaben des
   Startschlüssels leer. Im letzten Schritt des Assistenten tippst du
   sie von Hand ein, nach dem, was wie Englisch aussieht.

Statistik braucht es dafür nicht. Ein geratenes Wort und eine
Subtraktionsregel genügen, den Rest des Abrisses erledigt die Chiffre
selbst.

## Die Grenzen

- **Das geratene Wort entscheidet alles.** Enthält der Klartext kein
  Wort, das du erraten kannst, kommt der Angriff nicht weiter. Keine
  Rangliste rettet ein falsches Wort.
- **Kurze Startschlüssel sind anfällig.** Ein Startschlüssel aus 1–3
  Buchstaben ist fast eine Caesar-Verschlüsselung mit Zusatzschritten.
  Die abgerollten Ketten decken fast alles auf einmal ab.
- **Lange Startschlüssel wirken wie ein One-Time-Pad.** Ein
  Startschlüssel so lang wie die Nachricht nutzt nichts doppelt. Er ist
  unknackbar wie jeder Schlüssel, der nur einmal dient. Die Schwäche von
  Autokey besteht nur, weil der Startschlüssel kurz ist.
