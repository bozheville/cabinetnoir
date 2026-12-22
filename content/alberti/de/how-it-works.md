# So funktioniert die Alberti-Chiffre

## Die Idee in einem Satz

Albertis Chiffrierscheibe ist die erste Chiffre, die man
{{term:polyalphabetic}} nennt. Zwei Scheiben übereinander tragen zwei
verschiedene Alphabete. Ein solches {{term:alphabet}} steht außen,
eines innen. Die innere Scheibe dreht sich alle paar Buchstaben. So
wechselt die {{term:substitution}} beim Schreiben ständig, und
derselbe Klartextbuchstabe wird zu verschiedenen Buchstaben im
{{term:ciphertext}}.

## Das Rezept

1. Schreib deine Nachricht und behalte nur die Buchstaben, die auf der
   Scheibe stehen. Albertis Ring trägt 20 lateinische Buchstaben (kein
   H, J, K, U, W, Y) und die Ziffern 1–4. Den Rest lässt das Werkzeug
   weg.
2. Lege die Periode fest: wie viele Buchstaben verschlüsselt werden,
   bevor sich die Scheibe dreht.
3. Lege die Schrittweite fest: um wie viele Positionen die innere
   Scheibe bei jeder Drehung springt.
4. Lies für jeden Abschnitt aus `period` Buchstaben den
   Geheimtextbuchstaben gegenüber auf der inneren Scheibe ab. Dreh
   dann die innere Scheibe um die Schrittweite und mach mit dem
   nächsten Abschnitt weiter.

## Ein Rechenbeispiel

{{example:alberti-basic}}

Die Spalte „Scheibenstellung“ zeigt das Prinzip bei der Arbeit. Am Anfang
steht das äußere **A** über dem inneren **m**. So wird **S** zu **r**
und **E** zu **f**. Nach dem Abschnitt aus zwei Buchstaben springt die
Scheibe um drei Positionen. Jetzt steht **A** über **h**, und **C**
wird zu **d**. Jede neue Stellung mischt das Alphabet frisch. Das ist
die polyalphabetische Idee im Kleinen.

## Die Formel

Jeder Abschnitt ist eine Substitution, und die Substitution wechselt
zwischen den Abschnitten. Mit Positionszählung auf den Scheiben:

```
cipher = target[(index of plain) ]        # within one chunk
target = rotate(target, increment)        # after every chunk
```

Beim Entschlüsseln läuft alles rückwärts: Lies jeden Abschnitt durch
die aktuelle Stellung und dreh die Scheibe nach jedem Abschnitt um die
Schrittweite. Der Empfänger braucht Periode, Schrittweite *und*
Startstellung. Das gemeinsame Geheimnis hat also drei Teile.

## Die Scheiben des Werkzeugs

Das Werkzeug bildet Albertis Ringe genau nach. Die feste äußere
Scheibe (Stabilis) trägt das lateinische Großbuchstabenalphabet
**ABCDEFGILMNOPQRSTVXZ** und die Ziffern **1234**. Alberti nutzte sie
für einen zweiten, numerischen Code. Die drehbare innere Scheibe
(Mobilis) trägt ein gemischtes Kleinbuchstabenalphabet
**mqihfdbacegklnprtuz&xyso**. Die Mischung ist Albertis eigene
zusätzliche Verwürfelung, über das Drehen hinaus. Mit den Pfeilen
drehst du die innere Scheibe von Hand, wenn du nicht in der
Standardstellung beginnen willst.

{{try:alberti-basic}}
