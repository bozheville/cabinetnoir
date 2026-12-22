# So funktioniert die Affine Chiffre

## Die Idee in einem Satz

Die Affine Chiffre ist eine {{term:substitution}}, die einer Geraden
folgt. Jeder Buchstabe wird erst mit einem Multiplikator gestreckt und
dann verschoben. Dabei gilt {{term:modular-arithmetic}}: Die Rechnung
beginnt bei 26 wieder von vorn.

## Die Anleitung

1. Wähle den Schlüssel: einen Multiplikator `a` und eine Verschiebung
   `b`.
2. Der Multiplikator muss zur Länge des Alphabets teilerfremd sein.
   Beim Alphabet mit 26 Buchstaben bleiben zwölf Werte (1, 3, 5, 7, 9,
   11, 15, 17, 19, 21, 23, 25). Jeder Wert mit einem gemeinsamen Teiler
   mit 26 würde mehrere Buchstaben auf einen zusammenquetschen. Ein
   solches Alphabet baut das Werkzeug nicht.
3. Nummeriere die Buchstaben ab 0 (A = 0). Verschlüssle Buchstabe
   Nummer `x` zu Buchstabe Nummer `(a·x + b) mod 26`.
4. Lies den neuen Buchstaben im Alphabet ab.

## Ein Rechenbeispiel

{{example:affine-basic}}

Mit Multiplikator 3 und Verschiebung 7 landet **S** (Buchstabe 18) auf
(3·18 + 7) mod 26 = 9, also **J**. **E** (Buchstabe 4) landet auf 19,
also **T**. Die mittlere Spalte ist das ehrliche Herz der Chiffre: eine
Multiplikation und eine Addition, die bei 26 wieder von vorn beginnen.

## Die Formel

```
encrypt: y = (a·x + b) mod 26
decrypt: x = a⁻¹·(y − b) mod 26
```

Zum Entschlüsseln brauchst du das Inverse des Multiplikators. Das ist
die Zahl, die mit `a` multipliziert 1 mod 26 ergibt. Für `a` = 3 ist
das Inverse 9, denn 3·9 = 27 ≡ 1 (mod 26). Nur Multiplikatoren, die zu
26 teilerfremd sind, haben ein Inverses. Genau deshalb umfasst der
Schlüsselraum 12 × 26 = 312 Schlüssel.

## Warum zwei Zahlen besser sind als eine

Eine reine Verschiebung (Caesar, `a` = 1) schiebt das Alphabet, behält
aber die Abstände zwischen den Buchstaben. Das Muster A-B-C bleibt bei
jeder Verschiebung sichtbar. Der Multiplikator formt die Abstände um:
B ist nicht mehr „ein Schritt nach A“. Jede Lücke ändert sich mit der
Multiplikation. Deshalb braucht dieselbe Häufigkeitsanalyse, die
Caesar zu Fall bringt, hier mehr Arbeit.

{{try:affine-basic}}
