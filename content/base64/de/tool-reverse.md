# So dekodierst du Base64

Um Base64 zu dekodieren, brauchst du weder Schlüssel noch
Einstellungen. Je 4 Zeichen werden wieder zu 3 Bytes, und das
Werkzeug zeigt diese Bytes als Text. Ein Tippfehler verstümmelt nur
die Buchstaben in seiner Nähe. Ein Zeichen außerhalb des Alphabets
bricht das Dekodieren ab.

## So nutzt du das Dekodierwerkzeug

- Füge die Base64-Zeichenkette in {{control:message-input}} ein. Der
  dekodierte Text erscheint in {{control:output}}.
- Groß- und Kleinschreibung zählt. `T` und `t` sind verschiedene
  Werte. Eine in Kleinbuchstaben abgetippte Zeichenkette ergibt
  Unsinn.
- Leerzeichen und Zeilenumbrüche in der Zeichenkette werden
  übergangen. Auch eine fehlende Auffüllung mit `=` am Ende stört
  nicht.
- Das Dekodieren scheitert an einem Zeichen außerhalb von
  `A–Z a–z 0–9 + /` oder an einer falschen Zahl von `=`, etwa einem
  `=`, wo zwei hingehören.
- Jedes Byte erscheint als ein lateinisches Zeichen. Text mit
  Kyrillisch oder Emoji wird zu seltsamen Buchstaben wie `Ð` und `Ñ`.
- Um eine Antwort zu kodieren, wechsle mit einem Klick auf
  {{control:swap}} zurück.

## Ein kurzes Beispiel

`TUVFVEFUTk9PTg==` ergibt `MEETATNOON`. Die ersten 4 Zeichen, `TUVF`,
werden zu den ersten 3 Buchstaben, `MEE`.

Ein Tippfehler bleibt örtlich begrenzt. Ändere das `P` kurz vor dem
Ende in `O`, und `TUVFVEFUTk9OTg==` ergibt `MEETATNONN`. Nur ein
Buchstabe ist falsch: Der neunte Buchstabe, ein O, ist zum N geworden.

## Bist du nicht sicher, ob es Base64 ist?

Hier gibt es keinen Schlüssel zu finden. Lässt sich eine Zeichenkette
sauber dekodieren, hast du sie gelesen.

- [Eine unbekannte Chiffre bestimmen](/identify), falls die
  Zeichenkette etwas anderes sein könnte
- [So funktioniert Base64](/encoder/base64/learn), Bit für Bit
- [Die Geschichte von Base64](/encoder/base64/history), von der frühen
  E-Mail bis zum Web
- [Übungsaufgaben zu Base64](/encoder/base64/practice) zum Dekodieren
