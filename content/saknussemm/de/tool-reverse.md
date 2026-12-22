# So entschlüsselst du die Saknussemm-Chiffre

Zum Entschlüsseln brauchst du die Form der Nachricht: Buchstaben pro
Gruppe und Gruppen pro Zeile. Das Werkzeug legt die Gruppen als
Spalten nebeneinander, liest die Zeilen quer und dreht das Ergebnis
um. Die Buchstaben ändern sich nie. Ein Fehler bringt also nur ihre
Reihenfolge durcheinander.

## So benutzt du das Entschlüsselungswerkzeug

- Füge die Gruppen in {{control:message-input}} ein. Der Klartext
  erscheint in {{control:output}} als durchgehende Folge von
  Großbuchstaben.
- Behalte die Leerzeichen zwischen den Gruppen, wenn du sie hast. Dann
  nimmt das Werkzeug jede Gruppe als Spalte, und die Formeinstellungen
  spielen keine Rolle.
- Bei einem Block ohne Lücken stellst du die Form des Absenders mit
  {{control:cluster-width-picker}} und
  {{control:clusters-per-line-picker}} ein. Das Werkzeug zerschneidet
  den Block nach dieser Form.
- Ziffern und Satzzeichen fallen weg. Die Wortgrenzen gehen verloren,
  setze sie also selbst.
- Klicke auf {{control:load-parchment}}, um den verwürfelten Text zu
  laden, den Lidenbrock im Roman diktiert. Heraus kommt die lateinische
  Nachricht, mit ein paar verrutschten oder fehlenden Buchstaben wie im
  gedruckten Text.
- Um eine Antwort zu verschlüsseln, klicke auf {{control:swap}}.

## Ein kurzes Beispiel

`SF LE EN FS` mit 3 Buchstaben pro Gruppe und 2 Gruppen pro Zeile
ergibt `SNEFFELS`. Die Zeilen lauten `SLEF` und `FENS`. Umgedreht
ergeben sie den Namen des Vulkans.

Füge dieselben Buchstaben als einen Block ein, `SFLEENFS`, und behalte
die Standardform 7 mal 3. Das Werkzeug schneidet den Block an den
falschen Stellen und liefert `NLSEFFES`. Vertauschst du die ersten
beiden Gruppen, `LE SF EN FS`, bekommst du `SNFEFESL`: dieselben
Buchstaben, falsche Reihenfolge.

## Form vergessen?

- [So funktioniert die Saknussemm-Chiffre](/encoder/saknussemm/learn)
  und wie du eine verlorene Form von Hand findest
- [Die Geschichte der Saknussemm-Chiffre](/encoder/saknussemm/history),
  von Vernes Roman bis zu Rätselbüchern
- [Übungsaufgaben zur Saknussemm-Chiffre](/encoder/saknussemm/practice)
  zum Entschlüsseln
- [Eine unbekannte Chiffre bestimmen](/identify), wenn du nicht sicher
  bist, ob es eine Transposition ist
