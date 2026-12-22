# So funktioniert die ADFGVX-Chiffre

## Die Idee in einem Satz

ADFGVX macht aus jedem Buchstaben (und jeder Ziffer) des
{{term:plaintext}} ein Koordinatenpaar aus den sechs Buchstaben
**A D F G V X** und mischt die entstandene Folge dann nach Spalten.
Ein Klartextbuchstabe wird also erst in zwei Teile zerlegt, und jede
Hälfte wandert für sich. Chiffren, die Buchstaben so zerlegen, nutzen
die {{term:fractionation}}.

## Das Rezept

1. Baue ein 6×6-{{term:polybius-square}} und fülle es mit einem
   gemischten {{term:alphabet}}. Erst kommen die Buchstaben des
   Quadratschlüssels ohne Wiederholung, dann der Rest des Alphabets,
   dann die Ziffern 0–9. Jedes Feld enthält ein Zeichen. Das Wort, das
   das Quadrat mischt, ist der {{term:key}}.
2. Ersetze jedes Klartextzeichen durch die zwei Koordinaten seines
   Felds: den Zeilenbuchstaben und den Spaltenbuchstaben. Aus N
   Buchstaben werden 2N Buchstaben aus der Menge A D F G V X.
3. Schreib die fraktionierte Folge zeilenweise in ein Gitter, so breit
   wie der Transpositionsschlüssel. Ist die letzte Zeile zu kurz, wird
   das Gitter zu einem vollen Rechteck aufgefüllt.
4. Lies das Gitter Spalte für Spalte aus, in der alphabetischen
   Reihenfolge der Buchstaben des Transpositionsschlüssels. Dieses
   spaltenweise Lesen ist die {{term:transposition}}. Das Ergebnis ist
   der fertige Geheimtext.

## Ein Rechenbeispiel

{{example:adfgvx-basic}}

Lies die ersten Zeilen: **A** steht im Quadrat in Zeile **A**, Spalte
**A** und wird zu `AA`. **T** landet in Zeile **A**, Spalte **G** und
wird zu `AG`. Die dritte Spalte zeigt, wie die fraktionierte Folge
wächst. Genau diese Folge mischt später die Transposition.

## Die Entschlüsselung läuft rückwärts

Kennst du die Schlüssel, ist die Entschlüsselung reine Mechanik:

1. Teile den Geheimtext wieder in seine Spalten. Das sind gleich lange
   Stücke, weil das Gitter ein volles Rechteck war. Leg sie in der
   Reihenfolge der Schlüsselbuchstaben zurück ins Gitter.
2. Lies das Gitter zeilenweise. Die fraktionierte Folge ist wieder da.
3. Nimm die Koordinaten paarweise und schlag jedes Paar im Quadrat
   nach. Das Feld enthält das Klartextzeichen.

Das Werkzeug erledigt alle drei Schritte, wenn du mit beiden
Schlüsseln auf „Entschlüsseln“ gehst.

## Zwei Varianten, eine Idee

Das deutsche Heer setzte zuerst die 5×5-Version **ADFGX** ein (nur
Buchstaben, I und J in einem Feld). Wenige Wochen später kam eine
sechste Zeile für die Ziffern hinzu: **ADFGVX**. Das Werkzeug kann
beides. Wechselst du die Variante über den Schlüsselfeldern, ändern
sich Quadrat, Fraktionierungsalphabet und erlaubte Zeichen mit.

{{try:adfgvx-basic}}
