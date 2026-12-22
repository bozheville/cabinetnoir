# So funktioniert die Nihilisten-Chiffre

## Die Idee in einem Satz

Nimm das Polybios-Quadrat, schreib jeden Klartextbuchstaben als seine
Koordinatenzahl und **addiere die Zahlen eines sich wiederholenden
Schlüssels Ziffer für Ziffer ohne Übertrag**. Der Geheimtext ist eine
Zahlenfolge, die wie Koordinaten aussieht, aber aus dem Quadrat
herausgerutscht ist.

## Das Rezept

1. Leg das Quadrat fest, einfach oder mit Schlüssel. Jeder Buchstabe
   hat jetzt eine Zahl von `11` bis `55` (I und J teilen sich ein
   Feld).
2. Wandle das Schlüsselwort auf dieselbe Weise in Zahlen um. Mit dem
   Schlüssel `RUSSIA` sind das `42 45 43 43 24 11`. Sie wiederholen
   sich über die ganze Nachricht. Das ist der {{term:additive-key}}.
3. Addiere jede Klartextzahl zur Schlüsselzahl darüber, **Ziffer für
   Ziffer, ohne Übertrag**. `44 + 42` ergibt `86`. `15 + 45` ergibt
   `60`: Die Zeilenziffern ergeben `1 + 4 = 5`, die Spaltenziffern
   `5 + 5 = 10`. Eine Summe von 10 rutscht als eigene Stelle hinüber.
   Deshalb können Nihilisten-Zahlen bis `110` reichen. Und deshalb
   bedeutet `60` hier `5|10`, nicht `6|0`.
4. Der Geheimtext sind die Summen, meist mit Leerzeichen geschrieben:
   `86 68 58 …`.

## Ein Rechenbeispiel

{{example:nihilist-basic}}

Jede Zeile ist ein Klartextbuchstabe: seine Koordinatenzahl, die
Schlüsselzahl, die dazukommt, und die Summe. Beobachte, wie die
Schlüsselspalte `42 45 43 43 24 11` umläuft. Genau auf diese
Periodizität achtet der Knacker.

## Entschlüsselung

Zieh die Ziffern des Schlüssels von jeder Geheimtextzahl ab und schlag
das entstandene Paar im Quadrat nach. Weil die Addition nie einen
Übertrag hatte, muss die Subtraktion nie borgen. Jede Ziffer der Summe
ist genau Klartextziffer plus Schlüsselziffer.

{{try:nihilist-basic}}

## Was die Zahlen verraten

Jede Summe enthält noch das Quadrat. Ziehst du eine Schlüsselzahl ab,
müssen beide Ziffern zwischen 1 und 5 liegen, sonst ist die Vermutung
falsch. Und weil sich der Schlüssel wiederholt, teilen Summen an
derselben Schlüsselposition dieselbe Verzerrung. Die Folge schwingt
mit einer Periode, und genau die misst der Reiter „Kryptoanalyse“.
