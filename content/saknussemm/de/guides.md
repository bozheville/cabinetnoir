# Saknussemm-Chiffre: Schritt-für-Schritt-Anleitungen

## Deine erste Nachricht verschlüsseln

1. Tippe deine Nachricht in {{control:message-input}} ein. Buchstaben,
   Satzzeichen und Großschreibung sind willkommen. Die Chiffre behält
   nur die Buchstaben.
2. Wähle die Form: {{control:cluster-width-picker}} legt fest, wie
   viele Buchstaben jede Gruppe enthält.
   {{control:clusters-per-line-picker}} bestimmt, wie viele Gruppen
   jede Zeile zeigt. Das Pergament hat die Form 7 und 3, das sind die
   Standardwerte.
3. Lies das Feld {{control:output}}. Die Gruppen erscheinen Zeile für
   Zeile, durch Leerzeichen getrennt. Die Festbreitenschrift hält die
   Lücken sichtbar.

## Eine empfangene Nachricht entschlüsseln

1. Klicke auf {{control:swap}}, um zum Entschlüsseln zu wechseln.
2. Füge das Kryptogramm in {{control:message-input}} ein. Leerzeichen
   zwischen den Gruppen gelten als Gruppengrenze, behalte sie also nach
   Möglichkeit. Ein Block ohne Lücken geht auch: Das Werkzeug
   zerschneidet ihn nach der eingestellten Form.
3. Stelle die Form des Absenders mit {{control:cluster-width-picker}}
   und {{control:clusters-per-line-picker}} ein. Eine falsche Form
   verwürfelt die Zeilen. Alle Buchstaben sind da, nur im falschen
   Gitter.
4. Lies den {{term:plaintext}} in {{control:output}}. Die letzte
   Umkehrung macht das Werkzeug automatisch.

## Das Pergament nachspielen

1. Klicke beim Verschlüsseln auf {{control:load-parchment}}. Die Seite
   füllt sich mit der lateinischen Nachricht, die Axel entschlüsselt:
   „Steig hinab in den Krater des Yoculis am Sneffels…“
2. Sieh zu, wie das Werkzeug Saknussemms verwürfelte Gruppen erzeugt.
   Klicke dann auf {{control:swap}}. Die Gruppen wandern in die
   Eingabe, und die Ausgabe zeigt wieder das Latein. Der Hin- und
   Rückweg ist exakt.
3. Klicke jetzt beim Entschlüsseln auf {{control:load-parchment}}.
   Dieselbe Taste lädt das Diktat aus dem Roman: „mm.rnlls esruel
   seecJde…“. Das Werkzeug liest es mit der Form 7 mal 3 und gewinnt
   die lateinische Nachricht zurück, bis auf die Eigenheiten des
   Pergaments. Die Abschrift im Roman führt die Satzzeichen als
   Gitterfelder und lässt einen zerfressenen Buchstaben aus.
