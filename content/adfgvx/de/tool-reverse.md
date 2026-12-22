# So entschlüsselst du die ADFGVX-Chiffre

Um eine ADFGVX-Nachricht zu entschlüsseln, brauchst du die Variante
und beide Schlüsselwörter. Die Entschlüsselung läuft die zwei Schritte
rückwärts. Zuerst baut das Werkzeug die Spalten aus dem
Transpositionsschlüssel und der Länge der Nachricht wieder auf. Dann
liest es die Buchstabenpaare zeilenweise ab. Zum Schluss macht das
Quadrat mit Schlüssel aus jedem Paar wieder ein Zeichen.

## So benutzt du das Entschlüsselungswerkzeug

- Füge den Geheimtext in {{control:message-input}} ein. Der Klartext
  erscheint in {{control:output}}.
- Wähle die Variante des Absenders: ADFGX (5×5, nur Buchstaben) oder
  ADFGVX (6×6, Buchstaben und Ziffern).
- Gib das Schlüsselwort für das Gitter in {{control:square-key}} ein
  und das Schlüsselwort für die Spalten in
  {{control:transposition-key}}.
- Nur die Buchstaben A, D, F, G, V und X werden gelesen, groß oder
  klein. Alles andere wird ignoriert.
- Das Gitter des Absenders wurde mit X aufgefüllt. Der Klartext kann
  also mit einem überzähligen Zeichen enden. `ATTACKAT` wird mit
  denselben Schlüsseln zu `ATTACKAT9` entschlüsselt.
- J wurde zu I, also kommt es als I zurück.
- Um eine Antwort zu verschlüsseln, klicke auf {{control:swap}}.

## Ein kurzes Beispiel

`AFDAXXXXAAAAVDVVVAFAADAG` ergibt mit dem Quadratschlüssel `NIGHT` und
dem Transpositionsschlüssel `GERMAN` den Klartext `ATTACKATDAWN`. Die
24 Buchstaben füllen 6 Spalten zu je 4. In der Reihenfolge von
`GERMAN` zurückgelegt, lautet die erste Zeile `AXAVAV`. Das sind die
Paare `AX`, `AV`, `AV`, also A, T, T.

Jeder Schlüssel scheitert auf seine Weise. Ein falscher
Quadratschlüssel behält das Muster, benennt aber die Buchstaben um:
`DAY` ergibt `ECCEGLECHEVD`. Tauschst du die letzten zwei Buchstaben
von `GERMAN` zu `GERMNA`, kommt `ATYACGATLAWN` heraus. Die meisten
Buchstaben stimmen, aber die Buchstaben 3, 6 und 9 sind falsch.

## Kein Schlüssel?

- [Eine ADFGVX-Chiffre ohne Schlüssel knacken](/encoder/adfgvx/cryptanalysis):
  Finde die Schlüssellänge, ordne die Spalten, dann löse das Quadrat
- [So funktioniert die ADFGVX-Chiffre](/encoder/adfgvx/learn): Quadrat
  und Spaltentausch
- [Die Geschichte der ADFGVX-Chiffre](/encoder/adfgvx/history), von
  Nebel bis Painvin
- [Übungsaufgaben zur ADFGVX-Chiffre](/encoder/adfgvx/practice) zum
  Entschlüsseln
- [Eine unbekannte Chiffre bestimmen](/identify), falls die Nachricht
  nicht nur aus ADFGVX-Buchstaben besteht
