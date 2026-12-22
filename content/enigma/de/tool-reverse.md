# So entschlüsselst du eine Enigma-Nachricht

Um eine Enigma-Nachricht zu entschlüsseln, stellst du die Maschine
genau wie der Absender ein und tippst den Geheimtext. Die Enigma ist
selbstinvers: Wird A an einer Stelle zu B, dann wird B dort zu A.
Dieselben Einstellungen machen den Geheimtext also wieder zu Klartext.
In diesem Werkzeug wählst du nur die dreibuchstabige Grundstellung.
Jede andere Grundstellung ergibt Unsinn.

## So benutzt du das Entschlüsselungswerkzeug

- Füge den Geheimtext in {{control:message-input}} ein. Der Klartext
  erscheint in {{control:output}}.
- Gib die Grundstellung des Absenders in {{control:key}} ein, zum
  Beispiel `AAA`. Sie muss aus genau drei Buchstaben bestehen.
- Der Rest der Maschine ist fest: Walzen I, II und III, Umkehrwalze B,
  kein Steckerbrett. Für eine echte Nachricht brauchte man außerdem
  die Walzenlage, die Ringstellung und die Steckerverbindungen des
  Absenders.
- Leerzeichen, Ziffern und Satzzeichen fallen weg. Der Klartext kommt
  als durchgehende Folge von Großbuchstaben heraus. Die Wortgrenzen
  setzt du selbst.
- Ver- und Entschlüsseln sind hier dasselbe. Ein Klick auf
  {{control:swap}} ändert also nur die Beschriftung.

## Ein kurzes Beispiel

`BDZGO` mit der Grundstellung `AAA` ergibt `AAAAA`. Jeder Buchstabe
wird wieder zu A, weil die Walzen dieselben fünf Stellungen
durchlaufen wie beim Absender.

Eine falsche Grundstellung ergibt sofort Unsinn. `AAB` liefert
`JJJFK`: Rückt die rechte Walze um eine Stelle weiter, ändert sich
jeder Buchstabe.

## Kein Schlüssel?

Dieses Werkzeug hat keinen Knacker für die Enigma. Die Maschine
war nicht die Schwachstelle, die Verfahren um sie herum waren es.
Doppelt gesendete Spruchschlüssel, feste Floskeln ({{term:crib}}) und
bequeme Schlüssel öffneten polnischen und britischen Codeknackern die
Tür.

- [Die Enigma-Maschine knacken](/encoder/enigma/learn#breaking-it):
  der doppelte Spruchschlüssel, wahrscheinliche Wörter und die Bombe
- [So funktioniert die Enigma-Maschine](/encoder/enigma/learn): Walzen,
  Fortschaltung und Umkehrwalze
- [Die Geschichte der Enigma](/encoder/enigma/history), von Scherbius
  über die polnische Bomba bis Bletchley Park
- [Übungsaufgaben zur Enigma](/encoder/enigma/practice) zum
  Entschlüsseln
- [Eine unbekannte Chiffre bestimmen](/identify), wenn du nicht sicher
  bist, ob es eine Enigma ist
