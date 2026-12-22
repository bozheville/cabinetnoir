# Die Caesar-Verschlüsselung kurz erklärt

Die Caesar-Verschlüsselung ersetzt jeden Buchstaben durch den
Buchstaben, der eine feste Zahl von Stellen weiter im {{term:alphabet}}
steht. Sie ist eine {{term:substitution}} mit einem einzigen Schlüssel,
der {{term:shift}}. Gaius Iulius Caesar nutzte sie mit einer
Verschiebung um 3 für seine militärischen Briefe.

## So benutzt du das Werkzeug

- Tippe oder füge deinen Text in {{control:message-input}} ein. Das
  Ergebnis erscheint schon beim Tippen in {{control:output}}.
- Stelle die Verschiebung mit dem Schieberegler ein, von 1 bis 25. Zum
  Entschlüsseln brauchst du dieselbe Verschiebung wie der Absender.
- Wähle das Alphabet: Lateinisch, Deutsch, Französisch, Russisch oder
  Ukrainisch. Der Bereich des Reglers richtet sich nach der Länge des
  Alphabets.
- Setze {{control:keep-spaces}} oder {{control:keep-case}}, um
  Wortgrenzen und Großbuchstaben zu behalten. Ziffern, Satzzeichen und
  Buchstaben außerhalb des gewählten Alphabets fallen weg.
- Nutze {{control:swap}}, um zwischen Verschlüsseln und Entschlüsseln
  zu wechseln.

## Ein kurzes Beispiel

Mit einer Verschiebung um 3 wird `MEETATNOON` zu `PHHWDWQRRQ`. Aus M
wird P, aus E wird H, aus T wird W. Nach Z beginnt das Alphabet wieder
bei A.

## Mehr erfahren

Eine Verschiebung hat nur 25 mögliche Werte. Deshalb fällt eine
Caesar-Nachricht der {{term:brute-force}} in wenigen Minuten zum Opfer.

- [So funktioniert die Caesar-Verschlüsselung](/encoder/caesar/learn),
  Schritt für Schritt
- [Die Geschichte der Caesar-Verschlüsselung](/encoder/caesar/history),
  von Sueton bis al-Kindi
- [Übungsaufgaben zur Caesar-Verschlüsselung](/encoder/caesar/practice)
  zum Entschlüsseln
