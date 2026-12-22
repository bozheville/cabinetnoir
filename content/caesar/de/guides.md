# Caesar-Verschlüsselung: Schritt-für-Schritt-Anleitungen

## Die erste Nachricht verschlüsseln

1. Gib deine Nachricht in {{control:message-input}} ein.
2. Stelle mit dem Schieberegler {{control:key}} die Verschiebung ein.
   Eine Verschiebung um 3 ist die klassische Wahl.
3. Entscheide dich bei den beiden Kästchen: {{control:keep-spaces}}
   erhält die Wortgrenzen, {{control:keep-case}} die Großbuchstaben.
   Alles andere entfernt das Werkzeug.
4. Lies das verschlüsselte Ergebnis in {{control:output}}.

## Eine erhaltene Nachricht entschlüsseln

1. Füge das Kryptogramm in {{control:message-input}} ein.
2. Klicke auf {{control:swap}}, um in den Entschlüsselungsmodus zu
   wechseln.
3. Stelle den Schieberegler {{control:key}} auf die Verschiebung des
   Absenders. Du brauchst genau dieselbe Zahl.
4. Lies die ursprüngliche Nachricht in {{control:output}}.

## Eine Nachricht ohne Schlüssel knacken

Eine Verschiebung ist eine Zahl von 1 bis 25. Eine
{{term:brute-force}} braucht also höchstens 25 Versuche, meist viel
weniger:

1. Füge das Kryptogramm in {{control:message-input}} ein. Klicke auf
   {{control:swap}}, um in den Entschlüsselungsmodus zu wechseln.
2. Schiebe den Regler {{control:key}} durch die Werte und beobachte
   {{control:output}}: Unsinn, Unsinn … bis plötzlich ein lesbares Wort
   auftaucht.
3. Wenn dir das Durchprobieren wie Schummeln vorkommt, nimm den
   klügeren Weg: die {{term:frequency-analysis}}. Such den häufigsten
   Buchstaben im Geheimtext, oft ist es das verschlüsselte E. Miss
   seinen Abstand zu E und stelle ihn als Verschiebung ein. Lies dann
   einen Satz zur Kontrolle.
