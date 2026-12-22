# So entschlüsselst du die Schlüsselwort-Chiffre

Zum Entschlüsseln brauchst du das Schlüsselwort oder das ganze
Geheimtextalphabet, das daraus gebaut wurde. Du liest die beiden
Alphabete dann andersherum: Suche den Geheimtextbuchstaben in der
unteren Leiste und nimm den Buchstaben darüber. Ein falsches
Schlüsselwort ergibt ein anderes Alphabet. Dann kommen einige oder
alle Buchstaben falsch heraus.

## So benutzt du das Entschlüsselungswerkzeug

- Füge den Geheimtext in {{control:message-input}} ein. Der Klartext
  erscheint in {{control:output}}.
- Gib das Schlüsselwort in {{control:keyword-input}} ein.
  Groß- und Kleinschreibung spielen keine Rolle: `kryptos` und
  `KRYPTOS` ergeben dasselbe.
- Kreuze {{control:free-alphabet-toggle}} an, wenn du statt eines
  Schlüsselworts das ganze Geheimtextalphabet hast. „Ergebnis
  übernehmen“ auf dem Reiter Kryptoanalyse trägt es für dich ein.
- Kreuze {{control:continuation-toggle}} nur an, wenn der Absender das
  Alphabet beim letzten Buchstaben des Schlüsselworts fortgesetzt hat.
- Sieh dir {{control:alphabet-strip}} an: Beim Entschlüsseln liest du
  sie von der unteren Zeile nach oben.
- Leerzeichen und Großbuchstaben bleiben immer erhalten. Ziffern und
  Satzzeichen fallen weg.
- Um eine Antwort zu verschlüsseln, klicke auf {{control:swap}}.

## Ein kurzes Beispiel

`KNNKYDKNPKVG` mit dem Schlüsselwort `KRYPTOS` ergibt `ATTACKATDAWN`.
In der Leiste steht K unter A und N unter T.

Ein knapp danebenliegendes Wort zeigt genau, welche Buchstaben es
trifft. `KRYPTON` ergibt `AGGACKAGDAWN`: Nur die Ts sind falsch, denn
N steht jetzt unter einem anderen Klartextbuchstaben. Kreuzt du beim
richtigen Schlüsselwort {{control:continuation-toggle}} an, kommt
`AYYACPAYDAIS` heraus.

## Kein Schlüssel?

- [Eine Schlüsselwort-Chiffre ohne Schlüssel knacken](/encoder/keyword/cryptanalysis):
  Baue das Alphabet Buchstabe für Buchstabe mit
  {{term:frequency-analysis}} neu auf
- [So funktioniert die Schlüsselwort-Chiffre](/encoder/keyword/learn),
  mit den beiden Alphabetleisten
- [Die Geschichte der Schlüsselwort-Chiffre](/encoder/keyword/history)
  und wie Maria Stuart gegen das Buchstabenzählen verlor
- [Übungsaufgaben zur Schlüsselwort-Chiffre](/encoder/keyword/practice)
  zum Entschlüsseln
