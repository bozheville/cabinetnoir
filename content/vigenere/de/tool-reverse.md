# So entschlüsselst du die Vigenère-Verschlüsselung

Um eine Vigenère-Nachricht zu entschlüsseln, brauchst du das
Schlüsselwort, mit dem sie verschlüsselt wurde. Jeder Schlüsselbuchstabe
schiebt seinen Geheimtextbuchstaben um so viele Stellen zurück, wie der
Absender ihn vorgerückt hat. Mit dem richtigen Schlüssel kommt der
Klartext Buchstabe für Buchstabe zurück. Mit einem falschen bekommst du
Buchstabensalat.

## So benutzt du das Entschlüsselungswerkzeug

- Füge den Geheimtext in {{control:message-input}} ein. Den Klartext
  zeigt {{control:output}}.
- Trag das Schlüsselwort in {{control:key}} ein. Groß- und
  Kleinschreibung spielen keine Rolle: `lemon` und `LEMON` ergeben
  dasselbe.
- Prüfe {{control:alphabet}}. Es muss dasselbe Alphabet sein, das der
  Absender benutzt hat. Ein Schlüsselalphabet entschlüsselt nur mit
  genau dieser Buchstabenfolge.
- Leerzeichen, Ziffern und Satzzeichen im Geheimtext fallen weg. Der
  Klartext kommt als eine Reihe Großbuchstaben heraus. Die Wortgrenzen
  setzt du selbst.
- Für eine verschlüsselte Antwort klickst du auf {{control:swap}} und
  schaltest so zurück.

## Ein kurzes Beispiel

`LXFOPVEFRNHR` mit dem Schlüssel `LEMON` ergibt `ATTACKATDAWN`. Das
erste L rückt 11 Stellen zurück, die Verschiebung des
Schlüsselbuchstabens L, und wird zu A.

Ein falscher Schlüssel zeigt, wo er falsch ist. `LIMON` ergibt
`APTACKWTDAWJ`: Nur die Buchstaben 2, 7 und 12 stimmen nicht. Genau sie
stehen unter dem falschen zweiten Schlüsselbuchstaben. `LEMONS` ergibt
`ATTACDTBFZUZ`: Die ersten fünf Buchstaben stimmen, danach passt der
Schlüssel nicht mehr.

## Kein Schlüssel?

- [Eine Vigenère-Nachricht ohne Schlüssel knacken](/encoder/vigenere/cryptanalysis):
  erst die Schlüssellänge finden, dann jeden Schlüsselbuchstaben per
  {{term:frequency-analysis}}
- [So funktioniert die Vigenère-Verschlüsselung](/encoder/vigenere/learn),
  mit der vollständigen Tabelle Buchstabe für Buchstabe
- [Die Geschichte der Vigenère-Verschlüsselung](/encoder/vigenere/history)
  und wie Babbage und Kasiski sie zuerst knackten
- [Übungsaufgaben zur Vigenère-Verschlüsselung](/encoder/vigenere/practice)
  zum Entschlüsseln
