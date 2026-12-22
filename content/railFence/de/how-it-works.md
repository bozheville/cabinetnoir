# So funktioniert die Gartenzaun-Chiffre

## Die Idee in einem Satz

Die Gartenzaun-Chiffre ist die anschaulichste
{{term:transposition}}: Die Buchstaben laufen diagonal über einen Zaun
und pendeln zwischen oberer und unterer Schiene. Der Geheimtext sind
die Schienen, nacheinander von oben nach unten gelesen.

## Das Rezept

1. Wähle eine Zahl von Schienen, zum Beispiel 3, und schreibe den
   Klartext diagonal: `A` auf Schiene 1, `T` auf Schiene 2, `T` auf
   Schiene 3, `A` zurück auf Schiene 2 und so weiter. Dieses Muster
   heißt {{term:zigzag}}.
2. Mit `ATTACKATDAWN` füllt sich der Zaun so:
   Schiene 1: `A · C · D`, Schiene 2: `T · A · K · T · A · N`,
   Schiene 3: `T · A · W`.
3. Lies die Schienen von oben nach unten: `ACD`, dann `TAKTAN`, dann
   `TAW`.
4. Der Geheimtext lautet `ACDTAKTANTAW`. Beim Entschlüsseln gehst du
   denselben Weg rückwärts. Zähle, wie viele Buchstaben jede Schiene
   hat, schneide den Geheimtext entsprechend und lauf den Zaun erneut
   ab.

## Ein Rechenbeispiel

{{example:railFence-basic}}

Jede Zeile verfolgt einen Klartextbuchstaben. Sie zeigt, auf welcher
Schiene er sitzt und an welcher Stelle des Geheimtexts er landet. Die
ersten drei Buchstaben des Geheimtexts sind einfach die obere Schiene.
Der Zaun zeigt seine ganze Form offen her.

## Die Variante mit Versatz

Der klassische Zaun beginnt immer auf der oberen Schiene. Der erste
Buchstabe des Geheimtexts ist also immer der erste des Klartexts, ein
Geschenk für den Angreifer. Der Versatz verschiebt die Startschiene.
Mit 3 Schienen und Versatz 1 beginnt das Zickzack auf der mittleren
Schiene und läuft nach unten. Derselbe Zaun, nur eine Möglichkeit mehr
zum Durchprobieren.

## Warum sie ein Einstieg ist und keine Festung

Der Schlüssel besteht aus zwei kleinen Zahlen. Selbst die größte
Einstellung hier, zehn Schienen, ergibt nur zehnmal eine Handvoll
Versuche. Jeden Versuch prüfst du daran, ob sich der Text liest.
Deshalb ist die Gartenzaun-Chiffre die ideale erste Transposition zum
Knacken von Hand. Der geführte Knacker macht daraus einen einzigen
Schieberegler.
