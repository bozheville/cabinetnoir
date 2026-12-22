# Alberti-Chiffre: Schritt-für-Schritt-Anleitungen

## Deine erste Nachricht verschlüsseln

1. Tippe deine Nachricht in {{control:message-input}} ein. Nur die 20
   Buchstaben der Scheibe werden verschlüsselt. H, J, K, U, W und Y
   fallen weg, genau wie auf Albertis lateinischer Scheibe.
2. Lege die Länge der Abschnitte mit dem Schieberegler
   {{control:period}} fest. Den Sprung der Scheibe bestimmt der
   Schieberegler {{control:increment}}.
3. Willst du eine andere Startstellung, dreh die innere Scheibe mit den
   Pfeilen: {{control:rotate-left}} und {{control:rotate-right}}.
4. Lies das verschlüsselte Ergebnis in {{control:output}}. Es steht in
   Kleinbuchstaben, wie auf der inneren Scheibe.

## Eine empfangene Nachricht entschlüsseln

1. Füge das Kryptogramm in {{control:message-input}} ein.
2. Klicke auf {{control:swap}}, um zum Entschlüsseln zu wechseln.
3. Stelle {{control:period}} und {{control:increment}} so ein wie der
   Absender. Bring die Scheiben mit den Pfeilen in dieselbe
   Startstellung. Du brauchst alle drei, Periode, Schrittweite und
   Stellung, um die Verschlüsselung rückgängig zu machen.
4. Lies die ursprüngliche Nachricht in {{control:output}}.

## Eine Nachricht ohne Schlüssel knacken

Die Scheibe dreht sich in festen Abständen. Buchstaben an derselben
Stelle jedes Abschnitts werden also mit derselben Substitution
verschlüsselt. Diese Regelmäßigkeit ist der Einstieg:

1. Rate die Periode. Zerschneide den Geheimtext in Abschnitte dieser
   Länge (fang mit 2 oder 3 an). Leg Buchstaben an derselben Stelle auf
   einen Stapel.
2. Jeder Stapel ist eine einfache {{term:substitution}}. Wende darauf
   {{term:frequency-analysis}} an. Das innere Alphabet ist gemischt.
   Ein Stapel liefert dir also Buchstabenpaare statt einer einfachen
   Verschiebung. Doch schon zwei oder drei gelöste Buchstaben verraten
   die Stellung.
3. Stell die Scheiben mit den Pfeilen auf diese Stellung, gib
   {{control:period}} und {{control:increment}} ein und entschlüssele.
   Falsch geraten? Probier die nächste Periode. Bei einer kurzen
   Nachricht brauchst du vielleicht mehrere Versuche.
