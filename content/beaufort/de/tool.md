# Die Beaufort-Chiffre kurz erklärt

Die Beaufort-Chiffre ist eng mit [Vigenère](/encoder/vigenere/learn)
verwandt. Jeder Buchstabe wird mit einem Buchstaben eines sich
wiederholenden Schlüsselworts verschlüsselt. Der Schlüssel wird aber
nicht addiert, sondern es wird von ihm abgezogen. Beim klassischen
Beaufort ist der Geheimtextbuchstabe `key − plaintext`. Dadurch ist die
Chiffre selbstinvers: Derselbe Vorgang verschlüsselt und entschlüsselt.
Ihren Namen hat sie von Admiral Sir Francis Beaufort, bekannt durch die
Windstärkenskala.

## So benutzt du das Werkzeug

- Gib deinen Text in {{control:message-input}} ein oder füge ihn dort
  ein. Das Ergebnis zeigt {{control:output}}.
- Trag ein Schlüsselwort in {{control:key}} ein. Es wiederholt sich über
  die ganze Nachricht. Längere Schlüssel sind schwerer zu knacken.
- Wähle unter „Variante“ die Spielart. Klassisches Beaufort ist
  `C = K − P` und funktioniert in beide Richtungen gleich.
  Die Beaufort-Variante ist `C = P − K`, also eine
  Vigenère-Entschlüsselung. Zum Entschlüsseln braucht sie deshalb die
  Tauschtaste.
- Über {{control:alphabet}} legst du das Alphabet fest, mit dem die
  Chiffre arbeitet. Standard ist A–Z, für eine Tafel mit
  Schlüsselalphabet tippst du eine eigene Reihenfolge.
- Verschlüsselt werden nur Buchstaben dieses Alphabets. Leerzeichen,
  Ziffern und Satzzeichen fallen weg, die Ausgabe steht in
  Großbuchstaben.

## Ein kurzes Beispiel

`ATTACKATDAWN` mit dem Schlüssel `LEMON` ergibt im klassischen Beaufort
`LLTOLBETLNPR`. Das erste A trifft auf L: L − A = L. Gib
`LLTOLBETLNPR` mit demselben Schlüssel noch einmal ins Werkzeug, und
`ATTACKATDAWN` kommt zurück.

## Weiterlesen

- [So funktioniert die Beaufort-Chiffre](/encoder/beaufort/learn), mit
  der umgekehrten {{term:tabula-recta}}
- [Eine Beaufort-Nachricht ohne Schlüssel knacken](/encoder/beaufort/cryptanalysis):
  erst die Schlüssellänge, dann die Schlüsselbuchstaben
- [Die Geschichte der Beaufort-Chiffre](/encoder/beaufort/history), von
  der Karte des Admirals bis zur M-209
- [Übungsaufgaben zur Beaufort-Chiffre](/encoder/beaufort/practice)
