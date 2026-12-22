# Playfair-Verschlüsselung: Schritt-für-Schritt-Anleitungen

## Deine erste Nachricht verschlüsseln

1. Tippe deine Nachricht in {{control:message-input}} ein.
2. Gib ein Schlüsselwort in {{control:key}} ein, kurz und leicht zu
   merken, etwa SHADOW. Doppelte Buchstaben fallen weg, der Rest bildet
   den Anfang des Quadrats.
3. Lies die verschlüsselten Paare in {{control:output}}. Das Werkzeug
   trennt sie durch Leerzeichen. Diese Leerzeichen sind nur Zierde:
   Beim Entschlüsseln werden sie ignoriert.

## Eine erhaltene Nachricht entschlüsseln

1. Füge das Kryptogramm in {{control:message-input}} ein, mit oder ohne
   Leerzeichen zwischen den Paaren. Beides funktioniert. Klicke dann
   auf {{control:swap}}.
2. Gib in {{control:key}} genau das Schlüsselwort ein, das der Absender
   benutzt hat. Das Quadrat ist der ganze Schlüssel. Ein falsches
   Schlüsselwort ergibt ein anderes Quadrat und reines Rauschen.
3. Lies den Klartext in {{control:output}}. Achte auf zwei Spuren des
   Verfahrens: Ein I kann dort stehen, wo ein J geschrieben wurde. Und
   ein X kann ein Füllbuchstabe sein statt eines echten Buchstabens.

## Eine Playfair-Nachricht von Hand angreifen

1. Zähle die Buchstaben. Playfair braucht Masse: Die Statistik der
   Bigramme wird erst ab einigen hundert Buchstaben aussagekräftig.
2. Ist der Schlüssel bekannt oder zu erraten (ein Name, eine Einheit,
   ein Codewort), baust du einfach das Quadrat und entschlüsselst. Wie
   das geht, zeigen die Anleitungen oben.
3. Wenn nicht, ist das ein Lehrbuchfall für Häufigkeitsanalyse mit
   Bigrammen. TH, HE, AN, RE, ER und ON beherrschen die englischen
   Paare. Jedes vermutete Bigramm im Quadrat schränkt viele andere ein.
   Dieser Angriff ist stark, verlangt aber Geduld. Die Aufgaben im
   Reiter „Üben“ geben dir deshalb alle das Schlüsselwort vor.
