# So funktioniert die Saknussemm-Chiffre

## Die Idee in einem Satz

Die Saknussemm-Chiffre ist eine {{term:transposition}} in zwei Zügen:
Die ganze Nachricht wird rückwärts geschrieben, dann wird die
umgedrehte Buchstabenfolge in spaltenförmige Gruppen zerlegt. So sieht
das Runenpergament aus, das Arne Saknussemm in Jules Vernes „Reise zum
Mittelpunkt der Erde“ hinterlassen hat.

## Das Rezept

1. Nimm den {{term:plaintext}}, behalte nur die Buchstaben und dreh die
   Folge um: Aus DESCENDE wird EDNECSED. An diesem Schritt scheitert
   der Professor im Roman. Er brütet tagelang über den Runen, bis Axel
   vorschlägt, die Nachricht „rückwärts, wie die Leute von Thule“ zu
   lesen.
2. Wähle die Form: wie viele Buchstaben jede Gruppe enthält (beim
   Pergament 7) und wie viele Gruppen jede Zeile zeigt (beim Pergament
   3). Die Zahl der Zeilen ist unbegrenzt. Der Text läuft einfach über
   so viele Zeilen, wie er braucht.
3. Schreibe die umgedrehte Folge zeilenweise in ein Gitter, dessen
   Spalten die Gruppen sind. Buchstabe Nummer k der umgedrehten Folge
   landet in Gruppe k mod W, Zeile k div W. Dabei ist W die
   Gesamtzahl der Gruppen.
4. Lies das Gitter spaltenweise und schreib auf, was du siehst:
   `clustersPerLine` Gruppen pro Zeile, durch Leerzeichen getrennt. Der
   {{term:ciphertext}} von DESCENDE lautet in der Form des Pergaments
   `EEE DCD NS`: drei Gruppen, alle in einer Zeile.

## Ein Rechenbeispiel

{{example:saknussemm-basic}}

Jede Zeile fügt eine Gruppe in Druckreihenfolge hinzu. SNEFFELS
rückwärts ist SLEFFENS. Die Form 3 mal 2 braucht vier Gruppen. Gruppe
Nummer 1 nimmt jeden 4. Buchstaben der umgedrehten Folge, beginnend
beim ersten: S, dann F. Gruppe 2 nimmt L und E, Gruppe 3 nimmt E und
N, Gruppe 4 nimmt F und S. Das gedruckte Kryptogramm lautet
`SF LE EN FS`: vier Gruppen, zwei pro Zeile.

## Die Mechanik

Alles folgt aus einer Beziehung: **Gruppe k enthält die Buchstaben
S[k], S[k+W], S[k+2W], …** Dabei ist S die umgedrehte Nachricht und W
die Zahl der Gruppen. Legst du die Gruppen nebeneinander, entstehen
wieder die Zeilen des Gitters. Quer gelesen ergeben sie S, und eine
weitere Umkehrung ergibt den Klartext. Kein Buchstabe wird je
verändert, verdoppelt oder weggelassen. Der Geheimtext ist immer ein
Anagramm der Nachricht. Das ist der Reiz der Chiffre und zugleich ihre
Schwäche.

## Hinweise zum Werkzeug

- Die Eingabe wird vor dem Verschlüsseln in Großbuchstaben umgewandelt
  und auf Buchstaben reduziert. Satzzeichen und Leerzeichen kommen nie
  ins Gitter. Das lateinische Pergament wird samt Kommas zu einer Folge
  aus 133 Buchstaben.
- Die Ausgabe enthält absichtlich Leerzeichen und Zeilenumbrüche. Sie
  markieren die Grenzen der Gruppen. Beim Entschlüsseln geht beides:
  durch Leerzeichen getrennte Gruppen oder ein Block ohne Lücken, den
  das Werkzeug nach derselben Form zerschneidet.
- Die Standardform ist die des Pergaments, 7 und 3. Jede andere Form
  verschlüsselt genauso, aber nur 7 mal 3 bildet das Diktat aus dem
  Roman nach.

{{try:saknussemm-basic}}
