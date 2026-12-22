# So entschlüsselst du die Autokey-Verschlüsselung

Um eine Autokey-Nachricht zu entschlüsseln, brauchst du nur den
Startschlüssel, mit dem der Absender begonnen hat. Er öffnet die ersten
paar Buchstaben. Jeder zurückgewonnene Buchstabe wird dann zum Schlüssel
für den Buchstaben eine Startschlüssellänge später. So entschlüsselt
sich der Klartext Stück für Stück selbst. Ein falscher Startschlüssel
verdirbt jeden Buchstaben, der von ihm abhängt.

## So benutzt du das Entschlüsselungswerkzeug

- Füge den Geheimtext in {{control:message-input}} ein. Den Klartext
  zeigt {{control:output}}.
- Trag den Startschlüssel in {{control:key}} ein. Groß- und
  Kleinschreibung spielen keine Rolle, die Länge aber schon: Der
  Startschlüssel muss genau so viele Buchstaben haben wie der des
  Absenders.
- Die Zeile mit dem Schlüsselstrom unter den Bedienelementen zeigt den
  Startschlüssel markiert. Danach folgt der Klartext, während das
  Werkzeug ihn zurückgewinnt.
- Leerzeichen, Ziffern und Satzzeichen im Geheimtext fallen weg. Der
  Klartext kommt als eine Reihe Großbuchstaben heraus. Die Wortgrenzen
  setzt du selbst.
- Für eine verschlüsselte Antwort klickst du auf {{control:swap}} und
  schaltest so zurück.

## Ein kurzes Beispiel

`QNXEPVYTWTWP` mit dem Startschlüssel `QUEENLY` ergibt `ATTACKATDAWN`.
Die ersten sieben Buchstaben werden mit Q, U, E, E, N, L, Y
zurückgerechnet. Der achte Buchstabe wird mit dem ersten
zurückgewonnenen zurückgerechnet, also mit A.

Ein falscher Buchstabe im Startschlüssel wiederholt seinen Schaden.
`KUEENLY` ergibt `GTTACKANDAWN`: Buchstabe 1 ist falsch und ebenso
Buchstabe 8, sieben Stellen später. Ein Startschlüssel mit falscher
Länge zerreißt die Kette: `QUEEN` ergibt `ATTACVFAWRBK`, fünf Buchstaben
richtig, danach Rauschen.

## Kein Schlüssel?

- [Eine Autokey-Nachricht ohne Schlüssel knacken](/encoder/autokey/cryptanalysis),
  indem du ein geratenes Wort ({{term:crib}}) am Geheimtext
  entlangschiebst
- [So funktioniert die Autokey-Verschlüsselung](/encoder/autokey/learn),
  Buchstabe für Buchstabe
- [Die Geschichte der Autokey-Verschlüsselung](/encoder/autokey/history),
  von Bellaso bis Vigenère
- [Übungsaufgaben zur Autokey-Verschlüsselung](/encoder/autokey/practice)
  zum Entschlüsseln
- [Eine unbekannte Chiffre bestimmen](/identify), wenn du nicht sicher
  bist, ob es Autokey ist
