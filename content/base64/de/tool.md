# Base64 kurz erklärt

Base64 ist eine {{term:encoding}}, keine Chiffre. Es macht aus Bytes
eine Zeichenkette aus 64 sicheren Zeichen. So kommen Binärdaten
unbeschädigt durch E-Mail, URLs, JSON oder HTML. Base64 hat keinen
Schlüssel, also kann jeder es dekodieren. Es verbirgt nichts.

## So nutzt du das Werkzeug

- Gib Text in {{control:message-input}} ein oder füge ihn dort ein.
  Die kodierte Zeichenkette erscheint in {{control:output}}.
- Es gibt keine Einstellungen. Das Alphabet ist immer
  `A–Z a–z 0–9 + /`, dazu ein oder zwei `=` als Auffüllung am Ende.
- Auch Leerzeichen, Ziffern und Satzzeichen werden kodiert, nichts
  fällt weg. Am besten funktioniert einfacher lateinischer Text.
  Zeichen wie Kyrillisch oder Emoji kodiert dieses Werkzeug nicht.
- Klicke auf {{control:swap}}, um zu dekodieren. Schlägt das fehl,
  such nach Zeichen außerhalb des Alphabets, fehlender Auffüllung mit
  `=` oder Leerraum, der beim Kopieren hineingeraten ist.

## Ein kurzes Beispiel

Aus `MEETATNOON` wird `TUVFVEFUTk9PTg==`. Je 3 Eingabebytes werden zu
4 Ausgabezeichen. Der letzte Abschnitt enthält nur ein Byte, daher
die beiden `=`.

## Weiterlesen

Eine Zeichenkette, deren Länge ein Vielfaches von 4 ist, die nur aus
Buchstaben, Ziffern, `+` und `/` besteht und auf `=` oder `==` endet,
ist fast sicher Base64.

- [So funktioniert Base64](/encoder/base64/learn), Bit für Bit
- [Die Geschichte von Base64](/encoder/base64/history), von der frühen
  E-Mail bis zum Web
- [Übungsaufgaben zu Base64](/encoder/base64/practice)
