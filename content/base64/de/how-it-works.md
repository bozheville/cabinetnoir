# So funktioniert Base64

## Eine Kodierung, keine Chiffre

Base64 ist die zweite klassische Kodierung auf dieser Seite. Das nennt
man eine {{term:encoding}}: Jeder kann sie dekodieren, sie verbirgt
nichts, und sie ist keine Verschlüsselung. Ihr Zweck ist der
Transport. Sie macht aus beliebigen Bytes Text, der durch Kanäle
kommt, die nur Text verstehen, etwa E-Mail-Texte, URLs und JSON-Dateien.

## Die Idee in einem Satz

Je drei Eingabebytes (24 Bit) werden in vier Gruppen zu sechs Bit neu
geschnitten. Jeder Sechs-Bit-Wert von 0 bis 63, daher „Base64“, wird
als ein Zeichen eines festen Alphabets aus 64 Zeichen geschrieben:
`A–Z`, `a–z`, `0–9`, `+` und `/`.

## Das Rezept

1. Nimm drei Bytes: 24 Bit.
2. Schneide sie in vier 6-Bit-Zahlen (0–63) neu.
3. Schlage jede Zahl in der Tabelle mit 64 Zeichen nach und schreibe
   das Zeichen.
4. Ist die Eingabe kein Vielfaches von drei, hat die letzte Gruppe
   weniger Bytes. Die fehlenden Plätze werden als Auffüllung mit `=`
   geschrieben.

## Ein Rechenbeispiel

{{example:base64-basic}}

M ist `01001101`, E ist `01000101`, das zweite E wieder `01000101`.
Hänge die 24 Bit aneinander und schneide sie in Sechsergruppen: 19,
20, 21, 5 → `TUVF`. Sieh dir die letzte Zeile an: Ein einzelnes N wird
zu `Tg==`. Das sind zwei Nutzzeichen und zwei Füllzeichen. Ein Byte
plus Auffüllung ergibt 12 Bit und füllt nur zwei 6-Bit-Plätze.

## Die Mathematik

```
3 bytes  = 24 bits = 4 × 6 bits → 4 characters
length grows by exactly 4/3 (plus padding)
```

Die Ausgabe wird also um ein Drittel länger als die Eingabe, egal was
darin steht. Deshalb sehen Base64-Blöcke so verdächtig gleichförmig
aus: Jeder Buchstabe jeder Sprache landet in denselben 64 Zeichen.

## Wofür es taugt und wofür nicht

Base64 macht Binärdaten druckbar und sicher für den Versand. Als
Versteck taugt es dagegen nichts. Kodierte Zeichenketten lassen sich
in einem Schritt ohne Schlüssel dekodieren. „Sieht unlesbar aus“
heißt also nicht „ist geschützt“. Reist ein Passwort, ein API-Schlüssel
oder eine „geheime“ Nachricht als Base64, dann reist sie offen. Bis
zum Klartext ist es nur ein Klick, wie der Reiter „Üben“ zeigt.
