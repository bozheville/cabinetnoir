# Die Freimaurer-Chiffre kurz erklärt

Die Freimaurer-Chiffre ersetzt jeden Buchstaben durch eine kleine
Zeichnung: ein Stück eines Tic-Tac-Toe-Gitters oder eines X, mit oder
ohne Punkt. Sie ist eine {{term:substitution}} mit Symbolen statt
Buchstaben. Berühmt wurde sie im 18. Jahrhundert durch die Freimaurer,
daher ihr Name. Auf Englisch heißt sie Pigpen, also „Schweinestall“.
Ihr Aufbau ist weithin bekannt. Sie schützt Nachrichten vor einem
flüchtigen Blick, nicht vor einem Rätselfreund.

## So benutzt du das Werkzeug

- Tippe deine Nachricht in {{control:message-input}} ein. Jeder
  Buchstabe erscheint als Symbol in der Leiste unter den Einstellungen.
  Groß- und Kleinschreibung spielen keine Rolle.
- Wähle einen Symbolsatz mit {{control:variant-selector}}: Freimaurer
  (Standard), Rosenkreuzer oder Templer. Sie setzen dieselbe Idee mit
  anderen Feldern und Punkten um. Der Templer-Satz hat kein J.
- Leerzeichen, Ziffern und Satzzeichen werden nicht gezeichnet. Sie
  bleiben unverändert stehen.
- In {{control:output}} bekommst du eine Textlegende der Variante
  (A→┘, B→⊔ …), denn Symbole überstehen Kopieren und Einfügen nicht.
- Klicke auf {{control:swap}}, um zu entschlüsseln. Dann erscheint
  {{control:glyph-keyboard}}, und jedes angeklickte Symbol fügt seinen
  Buchstaben zur Nachricht hinzu. Du kannst die Buchstaben auch direkt
  eintippen.

## Ein kurzes Beispiel

`SOS` wird im Freimaurer-Satz zu drei Symbolen. S liegt auf dem X ohne
Punkt und ist eine V-Form. O liegt im Gitter mit Punkten und ist ein
offenes Kästchen mit einem Punkt darin.

{{example:pigpen-basic}}

## Weiterlesen

- [So funktioniert die Freimaurer-Chiffre](/encoder/pigpen/learn): die
  Gitter, die X-Formen und die Punkte
- [Die Geschichte der Freimaurer-Chiffre](/encoder/pigpen/history), von
  Agrippa bis zu Freimaurer-Grabsteinen
- [Übungsaufgaben zur Freimaurer-Chiffre](/encoder/pigpen/practice)
