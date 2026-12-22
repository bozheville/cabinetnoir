# Affine Chiffre: Schritt-für-Schritt-Anleitungen

## Die erste Nachricht verschlüsseln

1. Gib deine Nachricht in {{control:message-input}} ein.
2. Stelle den Multiplikator in {{control:multiplier}} ein. Probier 3,
   eine klassische Wahl, die zu 26 teilerfremd ist.
3. Stelle die Verschiebung in {{control:shift}} ein. Sie ist der
   Zusatz nach Caesar-Art, mit einem Wert von 0 bis 25.
4. Lies das Ergebnis in {{control:output}}. Derselbe
   Klartextbuchstabe wird immer zum selben Geheimtextbuchstaben. Die
   Zuordnung ist aber kein einfaches Verschieben mehr.

## Eine erhaltene Nachricht entschlüsseln

1. Füge das Kryptogramm in {{control:message-input}} ein und klicke auf
   {{control:swap}}.
2. Gib denselben Multiplikator in {{control:multiplier}} und dieselbe
   Verschiebung in {{control:shift}} ein wie der Absender. Das
   Werkzeug berechnet die umgekehrte Multiplikation für dich. Modulare
   Rechnung brauchst du dafür nicht.
3. Lies die ursprüngliche Nachricht in {{control:output}}.

## Eine Nachricht ohne Schlüssel knacken

Die Affine Chiffre ist immer noch eine einzige feste
{{term:substitution}}. Sie fällt also dem klassischen Angriff zum
Opfer, und noch besser einer Abkürzung:

1. Kennst du zwei Buchstabenpaare aus Klartext und Geheimtext, kannst
   du die Gerade direkt lösen. Zieh die beiden Gleichungen
   voneinander ab, damit `b` wegfällt. Teile dann, also multipliziere
   mit dem modularen Inversen, und du erhältst `a`.
2. Mit bekanntem `a` gewinnst du `b` aus einem der beiden Paare.
3. Gib beide Zahlen in {{control:multiplier}} und {{control:shift}}
   ein, wechsle in den Entschlüsselungsmodus und lies die Nachricht.
4. Keine bekannten Buchstaben? Dann greif auf die
   {{term:frequency-analysis}} zurück. Der häufigste
   Geheimtextbuchstabe sollte E sein (oder T, oder A). Jede Vermutung
   für ein Paar von Kandidaten legt einen möglichen Schlüssel fest.
