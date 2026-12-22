# So funktioniert die Caesar-Verschlüsselung

## Die Idee in einem Satz

Caesar verschiebt jeden Buchstaben im {{term:plaintext}} um denselben
festen Betrag. Diesen Betrag nennt man {{term:shift}}: Das ganze
{{term:alphabet}} rutscht auf einmal zur Seite. Das Verfahren ist also
eine {{term:substitution}} mit nur einem Alphabet. Jedes A wird etwa zu
D, jedes B zu E, und so weiter für die ganze Nachricht.

## Die Anleitung

1. Schreib deine Nachricht auf und behalte nur die Buchstaben. Das
   Werkzeug entfernt Leerzeichen und Satzzeichen, wenn du sie nicht
   ausdrücklich behalten willst.
2. Wähle die Verschiebung: eine Zahl von 1 bis 25. Caesar nahm die 3.
3. Rücke jeden Buchstaben um so viele Stellen im {{term:alphabet}} vor.
   Am Ende geht es von vorn weiter: Nach Z kommt A.
4. Lies die Buchstaben ab, auf denen du gelandet bist. Das ist der
   Geheimtext.

## Ein Rechenbeispiel

{{example:caesar-basic}}

Bei einer Verschiebung um 3 landet der Klartextbuchstabe **A** auf
**D** und **B** auf **E**. Das Ende des Alphabets springt an den
Anfang: **X**, **Y** und **Z** werden zu **A**, **B** und **C**. Eine
einzige Verschiebung für die ganze Nachricht macht Caesar leicht zu
benutzen. Sie macht das Verfahren aber auch leicht zu knacken.

## Die Formel

Mit A=0 … Z=25 addiert die Verschlüsselung die Verschiebung und
springt am Ende des Alphabets zurück an den Anfang:

```
cipher = (plain + shift) mod 26
plain  = (cipher - shift + 26) mod 26
```

Die Entschlüsselung ist derselbe Schritt rückwärts: Du ziehst die
Verschiebung ab, statt sie zu addieren. Genau das macht die Tauschtaste
im Werkzeug. Sie schickt den Geheimtext durch die zweite Formel statt
durch die erste.

## Ein anderes Alphabet

Das Werkzeug startet mit dem englischen Alphabet. Das Verfahren
funktioniert aber mit jeder geordneten Buchstabenreihe. Wähle eine
Vorlage oder füge dein eigenes Alphabet in das Feld „Alphabet“ ein. Die
Rechnung bleibt gleich, nur die Länge des Alphabets ändert sich. Die
Formel springt dann bei dieser Länge zurück statt bei 26.

{{try:caesar-basic}}
