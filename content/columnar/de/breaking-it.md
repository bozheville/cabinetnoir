# Die Spaltentransposition knacken

Eine Transposition verbirgt die *Reihenfolge* der Buchstaben, nicht die
Buchstaben selbst. Die Häufigkeiten, an denen Substitutionen scheitern,
helfen hier also nicht weiter. Stattdessen greift eine andere Schwäche:
die Struktur. Der Assistent im Reiter „Kryptoanalyse“ führt dich durch
den Angriff. Diese Seite erklärt, was jeder Schritt tut und warum er
funktioniert.

{{challenge:columnar-demo}}

## Die Schwäche: Das Gitter hat eine Form

Der Geheimtext besteht aus ganzen Spalten eines Gitters, aneinander
gehängt. Rätst du die Spaltenzahl richtig, zerfällt der Geheimtext in
genau diese Spalten. Das sind echte, ununterbrochene senkrechte Stücke
des Klartextgitters. Rätst du falsch, schneidest du Spalten an
beliebigen Stellen durch und mischst Buchstaben, die nichts miteinander
zu tun haben. An diesem Hebel setzt der ganze Angriff an.

## Der Assistent Schritt für Schritt

1. **Spaltenzahl.** Bei einem aufgefüllten (vollständigen) Gitter muss
   die Länge des Geheimtexts durch die Breite teilbar sein. Nur die
   Teiler kommen infrage. Sie werden danach geordnet, wie englisch die
   beste Anordnung ihrer Spalten aussieht. Der Wert ist ein Hinweis,
   keine Antwort. Bei kurzen Texten kann eine falsche Breite vor der
   richtigen landen. Der eigentliche Test ist Schritt 2.
2. **Spalten ordnen.** Der Geheimtext steht aufrecht in Spalten. Du
   ziehst sie nebeneinander, bis sich die Zeilen wie Englisch lesen.
   Das nennt man {{term:anagramming}}. Jedes Nachbarpaar wird nach den
   Bigrammen bewertet, die seine Zeilen zusammen bilden: TH, HE und IN
   leuchten auf, QX nicht. Achte auf die Marken und schiebe
   vielversprechende Partner zusammen. Vertraue dabei deinem Gefühl für
   die Sprache mehr als den Zahlen. Das Werkzeug verschiebt nie selbst
   eine Spalte.
3. **Fertig.** Lesen sich die Zeilen, ist der Klartext gefunden. Ganz
   am Ende können Füllbuchstaben stehen. „Ergebnis übernehmen“ bringt
   die Spaltenreihenfolge in den Reiter „Werkzeug“. Dort wird die ganze
   Nachricht entschlüsselt.

## Warum das funktioniert: Bigramme merken sich die Reihenfolge

Englische Buchstaben sind nicht unabhängig voneinander. Manche Paare
sind häufig, die meisten selten. Zwei echte Nachbarspalten verbinden
ihre Zeilen zu echten englischen Bigrammen. Zwei fremde Spalten ergeben
nur Rauschen. Diese eine Statistik reicht, um den Schlüssel Entscheidung
für Entscheidung wieder aufzubauen. Nach demselben Prinzip arbeitet der
ADFGVX-Knacker in seiner zweiten Stufe. Dort sind die Spalten genau
dasselbe Objekt.

## Was die doppelte Transposition ändert

Die {{term:column-order}} einer einfachen Transposition lässt sich Paar
für Paar zurückgewinnen. Wendest du die Chiffre zweimal an, ist kein
Paar von Geheimtextstücken mehr ein echtes Paar von Klartextnachbarn.
Jede einfache Statistik wird flach. Wer eine doppelte Transposition von
Hand knackt, schreibt wahrscheinliche Wörter auf Karopapier und schiebt
Formen hin und her. Das ist herrliche Handarbeit, aber nichts für
dieses Werkzeug.
