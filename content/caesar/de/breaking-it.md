# Die Caesar-Verschlüsselung knacken

Die Caesar-Verschlüsselung ist kinderleicht zu knacken. Der Grund
lohnt einen Blick: Die Rechnung ist nicht schlecht, aber das Verfahren
lässt zu viel Struktur stehen. Für beide klassischen Angriffe unten
brauchst du nur das Werkzeug.

{{challenge:caesar-demo}}

## Die Schwäche: eine Verschiebung für alles

Jeder Buchstabe versteckt sich hinter derselben {{term:shift}}. Der
{{term:ciphertext}} behält die Statistik des Klartexts, nur in anderen
Buchstaben. Der häufigste Buchstabe der Nachricht bleibt der
häufigste, nur verschoben. Auch der Rhythmus wiederholter Wörter
bleibt erhalten. Eine einfache Substitution bewahrt alles am Text bis
auf die Buchstaben, die er benutzt.

## Angriff 1: Brute Force

Es gibt nur 25 mögliche Verschiebungen, 26, wenn du „keine
Verschlüsselung“ mitzählst. Geh sie der Reihe nach durch:

1. Klicke auf {{control:swap}}, um in den Entschlüsselungsmodus zu
   wechseln. Füge das Kryptogramm in {{control:message-input}} ein.
2. Zieh den Regler {{control:key}} von 1 bis 25 und lies jedes Mal
   {{control:output}}.
3. Ein lesbares Stück taucht genau einmal auf: wenn die Verschiebung
   zu der des Absenders passt. Den Rest erledigt dein Auge.

Eine {{term:brute-force}} braucht gar keine Statistik. Deshalb muss
jede moderne Chiffre einen Schlüsselraum haben, der viel zu groß zum
Durchprobieren ist.

## Angriff 2: Häufigkeitsanalyse

Die {{term:frequency-analysis}} spart dir das Raten. Zähl die
Buchstaben im Geheimtext und vergleiche die Zahlen mit dem bekannten
Profil der Sprache.

- Im Englischen ist E der häufigste Buchstabe, mit etwa 12 % eines
  langen Texts. Danach folgen T, A, O, I und N.
- Such den häufigsten Buchstaben im Geheimtext. Sein Abstand zu E ist
  die wahrscheinlichste Verschiebung.
- Entschlüssle mit dieser Verschiebung und lies. Ist der Text kurz und
  widerspenstig, probier stattdessen den Abstand zu T.

Der arabische Universalgelehrte al-Kindi beschrieb die
Häufigkeitsanalyse im 9. Jahrhundert. Sie knackt jede
Substitution mit nur einem Alphabet, und Caesar ist davon die
einfachste.

## Wo die Idee weiterlebt

Caesars Scheitern brachte der Kryptographie die erste große Lehre: Der
Schlüssel muss den Text unregelmäßig verändern. Spätere Verfahren
behielten das Verschieben, ließen die Verschiebung aber von Buchstabe
zu Buchstabe wechseln. Die Vigenère-Verschlüsselung ist buchstäblich
„viele Caesars“, einer pro Schlüsselbuchstabe. Gegen sie versagt die
{{term:frequency-analysis}} von oben, bis du zuerst die
Schlüssellänge findest.
