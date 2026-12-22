# Die Bifid-Chiffre knacken

Bifid hat eine Schwachstelle, und sie steckt in jedem Block. Zwei
Geheimtextbuchstaben im Abstand von etwa einem halben Block entstehen
aus demselben Paar von Klartextbuchstaben. Diese Buchstabenpaare
folgen also englischen Buchstabenpaaren, nur verkleidet. Das verrät
die Periode, und das Quadrat folgt durch Ausprobieren. Der Assistent
im Reiter „Kryptoanalyse“ führt dich in drei Schritten durch diesen
Angriff.

{{challenge:bifid-demo}}

## Die Schwachstelle: Buchstabenpaare im Abstand eines halben Blocks

Nimm einen Block aus 10 Buchstaben. Geheimtextbuchstabe 1 entsteht aus
den Zeilen der Klartextbuchstaben 1 und 2. Geheimtextbuchstabe 6
entsteht aus ihren Spalten. Das Paar (1, 6) steht also für das
Klartextpaar (1, 2). Dasselbe gilt für (2, 7), (3, 8) und so weiter.

Häufige englische Paare wie TH oder HE werden deshalb in diesem
Abstand zu häufigen Geheimtextpaaren. Im falschen Abstand sehen die
Paare zufällig aus. Bei einer ungeraden Periode sind die Hälften um
einen Buchstaben versetzt. Das Signal ist dann schwächer und braucht
mehr Text.

## Der Assistent Schritt für Schritt

1. **Periode.** Der Assistent sammelt die Buchstabenpaare, die jede
   Blocklänge verbinden würde, und misst, wie ungleich sie verteilt
   sind. Jede Karte ist eine Periode. Auf „Leicht“ sind die Karten
   geordnet, die beste zuerst, mit einem Balken für jeden Wert. Auf
   „Mittel“ und „Schwer“ kommen sie ohne Balken in schlichter
   Reihenfolge. Wähle eine aus. Kommt die Quadratsuche nicht weiter,
   geh zurück und probiere eine andere.
2. **Quadrat.** Jetzt fehlen nur noch die 25 Felder. Gib ein
   Schlüsselwort ein, wenn du eine Vermutung hast, oder starte mit
   einem Zufallsquadrat. Klicke dann auf **Besseres Quadrat suchen**.
   Die Suche tauscht etwa eine Viertelsekunde lang zufällig Felder. Sie
   behält Änderungen, mit denen sich die Vorschau englischer liest.
   **Einen Schritt verbessern** probiert alle 300 Tausche von zwei
   Feldern und behält den besten. Du kannst auch auf zwei Felder
   klicken, um sie von Hand zu tauschen.
3. **Fertig.** Liest sich die Vorschau wie Englisch, geht das
   gefundene Quadrat mit **Ergebnis übernehmen** in den Reiter
   „Werkzeug“. Beginnt das Quadrat mit einem Schlüsselwort, nennt der
   Assistent es.

**Analyse überspringen** verlässt den Assistenten bei jedem Schritt.
Nichts ändert sich, bis du das Ergebnis übernimmst.

## Wie viel Text du brauchst

Die Suche braucht etwa 200 Buchstaben, um beim richtigen Quadrat zu
landen. Bei kürzeren Texten bleibt sie oft bei einem Quadrat stehen,
das sich fast, aber nicht ganz wie Englisch liest. Der Assistent
warnt dich, wenn der Text unter 200 Buchstaben hat. Die Rätsel der
American Cryptogram Association haben 125 bis 150 Buchstaben und sind
bewusst schwer.

Ist die Vorschau halb lesbar, klicke noch einmal auf die Suchtaste.
Jeder Durchlauf startet beim aktuellen Quadrat, gute Treffer bleiben
also erhalten.

## Blöcke über die ganze Nachricht

Mit **Ganze Nachricht** als Periode ist der Text ein einziger langer
Block. Es gibt dann noch ein Paarsignal im Abstand der halben
Nachrichtenlänge. Es erfasst aber jedes Klartextpaar nur einmal. In
der Praxis findet die Suche das Quadrat daraus fast nie. Wer Bifid
wirklich nutzte, wählte kurze Perioden, und genau für sie ist der
Assistent gebaut.

## Warum es keinen Trifid-Knacker gibt

Die {{term:trifid}} teilt jeden Buchstaben in drei Zahlen statt in
zwei. Ein Geheimtextbuchstabe mischt Drittel von drei
Klartextbuchstaben. Kein einzelner Abstand verbindet ihn also mit
einem englischen Paar. Der Würfel hat außerdem 27 statt 25 Felder, und
die Zahl möglicher Würfel ist weit größer. Deshalb kann der Assistent
nur Bifid.

## Kurz gesagt

Bifid verbirgt die Buchstabenhäufigkeiten gut. Seine Blöcke halten
englische Paare aber in einem festen Abstand. Findest du diesen
Abstand, fällt das Quadrat einer geduldigen Suche zum Opfer.
