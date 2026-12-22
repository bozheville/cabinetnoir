# Die Schlüsselwort-Chiffre knacken

Ein Schlüsselwortalphabet wirkt persönlich und ist leicht zu merken.
Trotzdem bleibt es eine monoalphabetische {{term:substitution}}, und
die klassische Statistik greift unverändert. Der Assistent im Reiter
„Kryptoanalyse“ führt dich durch den Angriff. Diese Seite erklärt, was
jeder Schritt tut und warum er funktioniert.

{{challenge:keyword-demo}}

## Die Schwäche: eine feste Zuordnung

Egal, welche Form das Alphabet hat: Schlüsselwort, fortgesetztes
Schlüsselwort oder freie Permutation. Jeder Klartextbuchstabe wird in
der ganzen Nachricht zum selben Geheimtextbuchstaben. Davon lebt die
{{term:frequency-analysis}}. Die Zählung der Geheimtextbuchstaben ist
die Zählung der Klartextbuchstaben in Verkleidung.

## Der Assistent Schritt für Schritt

1. **Buchstaben zählen.** Die Tafel sortiert die Zeichen des
   Geheimtexts nach Häufigkeit und zeichnet jede Zahl als Balken.
   Vergleiche die Form mit Englisch, wo E, T, A, O vorne liegen. Prüfe
   auch, ob der Text lang genug ist. Unter 100 Buchstaben warnt das
   Werkzeug.
2. **Offensichtliche zuordnen.** Klicke auf das häufigste Feld und wähle
   den Buchstaben, für den es deiner Meinung nach steht. Der Vorschlag
   unter einem Feld ist nur ein Hinweis. Nach jedem Klick aktualisiert
   sich der Teiltext. Eine falsche Vermutung fällt also sofort auf:
   Nimm sie zurück und probiere die zweitbeste.
3. **Wörter finden.** Sind ein paar Buchstaben platziert, werden ganze
   Wörter sichtbar. Die Liste zeigt Geheimwörter, deren Form zu einem
   häufigen englischen Wort passt. Das nennt man {{term:pattern-word}}:
   THE hat die Form ABC, THAT die Form ABCA. Es erscheinen nur
   Kandidaten, die zu deinen Zuordnungen passen. Ein Klick auf einen
   Kandidaten setzt das ganze Wort ein. Auch Doppelbuchstaben und
   Wörter aus einem Buchstaben helfen, im Englischen gibt es nur A
   und I.
4. **Lücken füllen.** Seltene Zeichen kommen zuletzt. Lass dich vom
   Teiltext leiten und ordne zu, bis jedes Feld belegt ist.
5. **Fertig.** Das gefundene Alphabet erscheint. Folgt es einem
   Schlüsselwort, nennt der Assistent das versteckte Wort. „Ergebnis
   übernehmen“ bringt das Alphabet in den Reiter „Werkzeug“. Dort wird
   der Rest entschlüsselt.

Das Werkzeug ordnet nie selbst einen Buchstaben zu. Jeder Klick ist
deiner, und jeder Klick lässt sich zurücknehmen. Das ist Absicht: Die
Chiffre selbst zu knacken ist die eigentliche Lektion.

## Was das Schlüsselwort bringt und was nicht

Ein Schlüsselwort verringert, was sich der Absender merken muss. Es
verringert nicht, was ein Angreifer prüfen muss. Der
Häufigkeitsanalyse ist egal, wie die Permutation aufgeschrieben wurde.
Das Schlüsselwort zählt erst hinterher: Ein gefundenes Alphabet kann
das passwortartige Wort verraten, aus dem es gebaut wurde. Das ist
befriedigend und zugleich eine Warnung, keine Schlüssel zu wählen, die
dein Geheimtext ausplaudern kann.
