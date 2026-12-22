# Die Affine Chiffre knacken

Die Affine Chiffre ist eine monoalphabetische {{term:substitution}}
mit mathematischem Gerüst. Genau dieses Gerüst verrät sie: Zwei
bekannte Buchstaben legen den ganzen Schlüssel offen. Diese Seite
zeigt beide Wege.

{{challenge:affine-demo}}

## Die Schwäche: Eine Gerade hinterlässt Spuren

Zwei Parameter, eine lineare Regel: `y = (a·x + b) mod 26`. Jedes
Buchstabenpaar des Schlüssels liegt auf derselben Geraden. Zwei Punkte
legen eine Gerade fest, also legen zwei bekannte Buchstabenpaare den
Schlüssel fest.

## Angriff 1: Zwei bekannte Buchstaben lösen es

1. Errate oder beschaffe zwei Paare aus Klartext und Geheimtext, etwa
   `x₁ → y₁` und `x₂ → y₂`.
2. Zieh sie voneinander ab: `y₁ − y₂ ≡ a·(x₁ − x₂) (mod 26)`. Teile
   durch `x₁ − x₂`, um `a` zu erhalten. Hier gilt
   {{term:modular-arithmetic}}: Teilen heißt, mit dem modularen
   Inversen zu multiplizieren.
3. Setz `a` wieder ein, um `b` zu erhalten.
4. Gib den Schlüssel ein und entschlüssle. Ein {{term:crib}}, etwa ein
   bekannter Briefanfang, liefert dir die Paare umsonst.

## Angriff 2: Häufigkeitsanalyse wie immer

Auch ohne bekannte Buchstaben bleibt die Chiffre eine feste
{{term:substitution}}. Der häufigste Geheimtextbuchstabe entspricht E,
der zweithäufigste T oder A. Jede vermutete Entsprechung ist eine
Hypothese über `(a, b)`, die du an den nächsten Buchstaben prüfen
kannst. Es gibt keine Periode zu finden und keine Struktur außer der
Zuordnung selbst. Die {{term:frequency-analysis}} funktioniert genau
wie gegen Caesar, nur sind die möglichen Alphabete weniger ordentlich.

## Warum die Teilerfremdheit wichtig ist

Der Multiplikator muss zu 26 teilerfremd sein. Sonst fallen zwei
Klartextbuchstaben auf einen Geheimtextbuchstaben, und die Nachricht
lässt sich nicht eindeutig entschlüsseln. Diese Bedingung verkleinert
den Schlüsselraum von 676 auf 312 Kombinationen. Hier begegnet ein
Anfänger zum ersten Mal der Idee, die moderne Kryptographie trägt:
Umkehrbarkeit in der modularen Arithmetik. Dieselbe Rechnung, nur
ungleich ernster genommen, sichert heute den Austausch öffentlicher
Schlüssel.

## Von Caesar über die Affine Chiffre zu RSA

Caesars Verschiebung ist die Affine Chiffre mit `a` = 1. Die Affine
Chiffre fügt eine Multiplikation hinzu und damit den Begriff des
modularen Inversen. Erhöhst du den Einsatz weiter, mit Potenzieren
statt Multiplizieren, landest du bei der Mathematik der
Public-Key-Verfahren wie RSA. Die Spielzeugchiffre und das System auf
Bankniveau sprechen dieselbe Grammatik.
