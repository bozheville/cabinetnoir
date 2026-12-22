# So entschlüsselst du die Beaufort-Chiffre

Um eine Beaufort-Nachricht zu entschlüsseln, brauchst du das
Schlüsselwort und die Variante des Absenders. Klassisches Beaufort ist
selbstinvers: Entschlüsseln ist derselbe Vorgang wie Verschlüsseln,
`P = K − C`. Diese Seite und die Verschlüsselungsseite liefern deshalb
für denselben Text und Schlüssel dieselbe Ausgabe. Ein falscher
Schlüssel ergibt Buchstabensalat.

## So benutzt du das Entschlüsselungswerkzeug

- Füge den Geheimtext in {{control:message-input}} ein. Den Klartext
  zeigt {{control:output}}.
- Trag das Schlüsselwort in {{control:key}} ein. Groß- und
  Kleinschreibung spielen keine Rolle: `lemon` und `LEMON` ergeben
  dasselbe.
- Prüfe die Auswahl „Variante“. Klassisches Beaufort entschlüsselt genau
  so, wie es verschlüsselt. Die Beaufort-Variante entschlüsselt mit
  `P = C + K` und muss deshalb zur Wahl des Absenders passen.
- Prüfe {{control:alphabet}}. Eine Tafel mit Schlüsselalphabet
  entschlüsselt nur mit genau der Buchstabenfolge des Absenders.
- Leerzeichen, Ziffern und Satzzeichen im Geheimtext fallen weg. Der
  Klartext kommt als eine Reihe Großbuchstaben heraus. Die Wortgrenzen
  setzt du selbst.

## Ein kurzes Beispiel

`LLTOLBETLNPR` mit dem Schlüssel `LEMON` ergibt `ATTACKATDAWN`. Das
erste L trifft auf den Schlüsselbuchstaben L: L − L = A. Gibst du
denselben Geheimtext auf der Verschlüsselungsseite ein, kommt dort
ebenfalls `ATTACKATDAWN` heraus.

Eine falsche Einstellung fällt schnell auf. `LIMON` ergibt
`AXTACKETDAWR`: Nur die Buchstaben 2, 7 und 12 stimmen nicht, also die
unter dem falschen Schlüsselbuchstaben. Der richtige Schlüssel mit
eingestellter Beaufort-Variante ergibt `WPFCYMIFZAAV`, falsch ab dem
ersten Buchstaben.

## Kein Schlüssel?

- [Eine Beaufort-Nachricht ohne Schlüssel knacken](/encoder/beaufort/cryptanalysis):
  erst die Schlüssellänge finden, dann jeden Schlüsselbuchstaben
- [So funktioniert die Beaufort-Chiffre](/encoder/beaufort/learn), mit
  der umgekehrten {{term:tabula-recta}}
- [Die Geschichte der Beaufort-Chiffre](/encoder/beaufort/history), von
  der Karte des Admirals bis zur M-209
- [Übungsaufgaben zur Beaufort-Chiffre](/encoder/beaufort/practice) zum
  Entschlüsseln
- [Eine unbekannte Chiffre bestimmen](/identify), wenn du nicht sicher
  bist, ob es Beaufort ist
