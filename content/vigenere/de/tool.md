# Die Vigenère-Verschlüsselung kurz erklärt

Die Vigenère-Verschlüsselung verschlüsselt jeden Buchstaben mit einer
anderen [Caesar-Verschiebung](/encoder/caesar/learn). Die Verschiebungen
kommen der Reihe nach aus den Buchstaben eines Schlüsselworts. Das nennt
man {{term:polyalphabetic}}: Derselbe Klartextbuchstabe kann zu
verschiedenen Geheimtextbuchstaben werden. Drei Jahrhunderte lang hieß
sie „le chiffre indéchiffrable“, die unknackbare Chiffre.

## So benutzt du das Werkzeug

- Gib deinen Text in {{control:message-input}} ein oder füge ihn dort
  ein. Das Ergebnis zeigt {{control:output}}.
- Trag ein Schlüsselwort in {{control:key}} ein. Jeder Schlüsselbuchstabe
  ergibt eine Verschiebung: A = 0, B = 1 und so weiter. Der Schlüssel
  wiederholt sich über die ganze Nachricht. Lange Schlüssel, die in
  keinem Wörterbuch stehen, sind schwerer zu knacken.
- Über {{control:alphabet}} legst du das Alphabet fest, mit dem die
  Chiffre arbeitet. Lass es bei A–Z oder tippe eine eigene Reihenfolge für eine
  Variante mit Schlüsselalphabet.
- Verschlüsselt werden nur Buchstaben dieses Alphabets. Leerzeichen,
  Ziffern und Satzzeichen fallen weg, die Ausgabe steht in
  Großbuchstaben.
- Zum Entschlüsseln nutzt du {{control:swap}} und denselben Schlüssel.

## Ein kurzes Beispiel

`ATTACKATDAWN` mit dem Schlüssel `LEMON` ergibt `LXFOPVEFRNHR`. Das
erste A trifft auf L und rückt um 11 Stellen weiter. Die beiden T
hintereinander bekommen verschiedene Verschiebungen (E und M) und werden
zu X und F.

## Weiterlesen

- [So funktioniert die Vigenère-Verschlüsselung](/encoder/vigenere/learn),
  mit der vollständigen Tabelle Buchstabe für Buchstabe
- [Eine Vigenère-Nachricht ohne Schlüssel knacken](/encoder/vigenere/cryptanalysis):
  Schlüssellänge, {{term:frequency-analysis}} und Schlüsselsuche
- [Die Geschichte der Vigenère-Verschlüsselung](/encoder/vigenere/history),
  von Bellaso bis Babbage und Kasiski
- [Übungsaufgaben zur Vigenère-Verschlüsselung](/encoder/vigenere/practice)
