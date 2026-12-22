# Die Alberti-Chiffre knacken

Die Chiffrierscheibe war ein Sprung nach vorn. Eine
{{term:substitution}}, die sich beim Schreiben ändert, besiegt das
einfache Buchstabenzählen, an dem Caesar scheiterte. Doch Albertis
Verfahren dreht die Scheibe in *festen* Abständen. Diese Regelmäßigkeit
hinterlässt einen Fingerabdruck. Diese Seite zeigt, wie der
Fingerabdruck den Schlüssel verrät.

{{challenge:alberti-demo}}

## Die Schwäche: Die Scheibe dreht sich wie ein Uhrwerk

Nach jedem Abschnitt aus `period` Buchstaben springt die innere
Scheibe um genau `increment` Positionen. Buchstabe Nummer 1 jedes
Abschnitts wurde also immer mit einer Stellung gelesen, Buchstabe
Nummer 2 mit einer anderen, und so weiter. Teilst du den Text nach der
Position im Abschnitt, bekommst du `period` Stapel. Jeder Stapel ist
wieder eine einfache monoalphabetische Chiffre, genau wie die
Teiltexte beim späteren Angriff auf Vigenère.

## Angriff 1: nach Position im Abschnitt teilen

1. Rate die Periode (2 oder 3 sind typisch) und zerschneide den
   Geheimtext in Abschnitte dieser Länge.
2. Sammle Buchstaben derselben Position: den ersten Buchstaben jedes
   Abschnitts auf Stapel 1, den zweiten auf Stapel 2…
3. Wende auf jeden Stapel {{term:frequency-analysis}} an. Ein Stapel
   ordnet Klartextbuchstaben Positionen auf einem *gemischten* Alphabet
   zu. Er verrät also Buchstabenpaare statt einer Verschiebung. Zwei
   oder drei gelöste Paare legen aber die Stellung der Scheibe fest.
4. Setze den Schlüssel zusammen: Stellung, Periode und Schrittweite.
   Gib sie ins Werkzeug ein und entschlüssele.

## Angriff 2: sanftes Durchprobieren

Alles ist klein: eine Periode von 1–4, eine Schrittweite von 1–10, 24
Stellungen. Bleibt eine Nachricht hartnäckig, geh die Kombinationen
durch:

1. Lege Periode und Schrittweite fest und wechsle mit einem Klick auf
   {{control:swap}} zum Entschlüsseln.
2. Dreh die Scheiben mit den Pfeilen, bis der {{term:ciphertext}} etwas
   sagt. Die Stellung ist der empfindlichste Teil: Ein Schritt ändert
   jeden Buchstaben.
3. Immer noch nichts? Ändere die Periode und fang von vorn an. Das
   nennt man {{term:brute-force}}. Ein paar Hundert Kombinationen
   durchzugehen war für Albertis Gegner nicht machbar. Dich kostet es
   Sekunden.

## Was Alberti wirklich gelöst hat

Vor der Scheibe hatte Al-Kindis {{term:frequency-analysis}} jede
Chiffre mit nur einem Alphabet durchschaubar gemacht. Albertis Antwort
war, das Alphabet beim Schreiben zu wechseln. Das ist die Grundidee
aller polyalphabetischen Kryptografie. Seine Nachfolger behielten die
Idee und machten sie regelmäßig. Statt einer gemischten Scheibe, von
Hand gedreht, nahmen sie eine Tabula recta, gedreht von einem
Schlüsselbuchstaben. Dieser regelmäßige Nachfahre ist die
Vigenère-Verschlüsselung: leichter zu benutzen und leichter zu
knacken, aber auf derselben Drehung gebaut.

## Der Zusatznutzen des gemischten Alphabets

Die innere Scheibe trägt kein verschobenes, sondern ein *gemischtes*
Alphabet (**mqihfdbacegklnprtuz&xyso**). Die Mischung verhindert in
jedem Stapel die Abkürzung über den „Abstand zu E“. Der Angreifer muss
echte Substitutionen lösen, keine Verschiebungen. Hier taucht ein
Trick zum ersten Mal auf, den spätere Chiffren wieder nutzen, darunter
Playfair. Und es erinnert daran: Albertis eigentliche Erfindung war die
Gestaltung des Schlüssels, nicht seine Länge.
