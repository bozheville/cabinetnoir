# Base64: Schritt-für-Schritt-Anleitungen

## Beliebigen Text kodieren

1. Gib beliebigen Text in {{control:message-input}} ein oder füge ihn
   dort ein, mit Leerzeichen, Satzzeichen und Ziffern. Base64 hat
   keine Einstellungen und keinen Schlüssel.
2. Lies die kodierte Zeichenkette in {{control:output}}. Das Alphabet
   ist immer `A–Z a–z 0–9 + /`, am Ende füllt `=` auf.

## Eine Zeichenkette dekodieren

1. Füge die Base64-Zeichenkette in {{control:message-input}} ein und
   klicke auf {{control:swap}}. Es gibt keine Einstellungen, die du
   falsch setzen könntest.
2. Lies den dekodierten Text in {{control:output}}.
3. Schlägt das Dekodieren fehl, ist die Zeichenkette wohl kein
   gültiges Base64. Such nach Zeichen außerhalb des Alphabets, nach
   fehlender Auffüllung mit `=` oder nach Leerraum, der beim Kopieren
   hineingeraten ist.

## Base64 im Alltag erkennen

1. Die Länge ist durch 4 teilbar, es gibt nur Buchstaben, Ziffern,
   `+`, `/` und am Ende `=` als Auffüllung. Diese Kombination ist der
   Fingerabdruck.
2. Endet die Kette auf `==`, trug der letzte Abschnitt ein einzelnes
   Byte. Ein einzelnes `=` bedeutet zwei Bytes.
3. Merke dir die Lehre dieser Seite: Die Kodierung ist sofort
   erkannt und sofort dekodiert. Base64 ist eine Verpackung für den
   Transport, kein Schloss.
