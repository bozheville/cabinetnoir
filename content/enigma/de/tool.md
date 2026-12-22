# Die Enigma-Maschine kurz erklärt

Die Enigma war eine elektromechanische Chiffriermaschine. Die
deutschen Streitkräfte nutzten sie von den späten 1920er-Jahren bis
zum Ende des Zweiten Weltkriegs. Jeder Tastendruck schickt Strom durch
drei Walzen und eine {{term:reflector}}. Jede {{term:rotor}} ist eine
drehbare Scheibe, und die Walzen drehen sich nach jedem Buchstaben
weiter. So ändert sich das Geheimtextalphabet mit jedem Zeichen. Polnische Kryptologen knackten
sie zuerst, Bletchley Park las sie dann in großem Umfang.

## So benutzt du das Werkzeug

- Gib deine Nachricht in {{control:message-input}} ein. Das Ergebnis
  erscheint in {{control:output}}. Nur die Buchstaben A–Z werden
  verarbeitet. Leerzeichen, Ziffern und Satzzeichen fallen weg, wie
  auf der echten Maschine, die keine Leertaste hatte.
- Gib die dreibuchstabige Grundstellung in {{control:key}} ein, zum
  Beispiel `AAA` (die Voreinstellung). Alles andere als genau drei
  Buchstaben liefert keine Ausgabe.
- Die Maschine ist fest eingestellt: eine Enigma I mit den Walzen I,
  II und III, Umkehrwalze B und ohne Steckerbrett. Auf einer echten
  Schlüsseltafel war die Grundstellung nur ein Teil des Schlüssels.
- Die Enigma ist selbstinvers: Mit derselben Grundstellung
  verschlüsselt sie den Geheimtext wieder zum Klartext. Ein Klick auf
  {{control:swap}} ändert nur die Beschriftung.

## Ein kurzes Beispiel

`AAAAA` mit der Grundstellung `AAA` ergibt `BDZGO`. Derselbe Buchstabe
kommt auf fünf verschiedene Arten heraus. Die rechte Walze dreht sich
nämlich vor jedem Tastendruck weiter. Und kein Buchstabe wird je zu
sich selbst verschlüsselt.

## Weiterlesen

- [So funktioniert die Enigma-Maschine](/encoder/enigma/learn): Walzen,
  Fortschaltung und Umkehrwalze
- [Die Geschichte der Enigma](/encoder/enigma/history), von Scherbius
  über die polnische Bomba bis Bletchley Park
- [Übungsaufgaben zur Enigma](/encoder/enigma/practice)
