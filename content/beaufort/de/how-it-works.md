# So funktioniert die Beaufort-Chiffre

## Die Idee in einem Satz

Die Beaufort-Chiffre ist der spiegelbildliche Zwilling von Vigenère. Sie
nutzt denselben sich wiederholenden {{term:key}} und dieselbe Idee der
{{term:tabula-recta}}, zieht aber andersherum ab. Vigenère rechnet
cipher = plaintext + key, Beaufort rechnet cipher = key − plaintext.
Dieses eine umgedrehte Vorzeichen macht die Chiffre selbstinvers:
Derselbe Vorgang verschlüsselt und entschlüsselt.

## Das Rezept

1. Schreib deine Nachricht auf und behalte nur die Buchstaben. Das
   Werkzeug streicht Leerzeichen und Satzzeichen genauso.
2. Schreib den Schlüssel Buchstabe für Buchstabe unter die Nachricht.
   Wiederhole ihn, bis beide Zeilen gleich lang sind.
3. Zieh bei jedem Paar die Position des Klartextbuchstabens von der
   Position des Schlüsselbuchstabens ab. Der Schlüsselbuchstabe wählt
   die Zeile, der Klartextbuchstabe zählt die Spalten rückwärts.
4. Lies die Buchstaben ab, bei denen du gelandet bist. Das ist der
   Geheimtext.

## Ein Rechenbeispiel

{{example:beaufort-basic}}

Lies die erste Zeile: Unter dem Schlüsselbuchstaben **L** landet der
Klartextbuchstabe **A** wieder auf **L** (L − A = L). Der zweite
Buchstabe wird von **E** abgezogen, der dritte von **M**. Nach dem
fünften Buchstaben beginnt der Schlüssel von vorn. Das ist genau der
Rhythmus der {{term:key-length}}, den auch Vigenère hat.

## Die Formel

Mit A=0 … Z=25 subtrahiert die Verschlüsselung. Reicht das
{{term:alphabet}} nicht, geht es am anderen Ende weiter:

```
cipher = (key − plain) mod 26
```

Dieselbe Formel mit vertauschten Rollen entschlüsselt
(`plain = key − cipher`). Das nennt man {{term:reciprocal}}: Ein
Nachschlagen in der Tafel dient beiden Richtungen. Das Werkzeug bleibt
in einem Modus. Verschlüssle eine Nachricht mit einem Schlüssel,
verschlüssle das Ergebnis noch einmal mit demselben Schlüssel, und der
Klartext kommt zurück.

## Die Beaufort-Variante

Die **Beaufort-Variante** dreht die Subtraktion in die andere Richtung:
`cipher = plain − key`. Sie entschlüsselt mit plain = cipher + key. Das
ist dieselbe Rechnung wie Vigenère, nur mit negiertem
Schlüsselbuchstaben. Für die {{term:cryptanalysis}} hat das eine
wichtige Folge: Statistisch ist die Variante nicht von Vigenère zu
unterscheiden. Klassisches Beaufort hinterlässt dagegen einen eigenen
Fingerabdruck, denn seine Teiltexte passen zu *gespiegelten*
Häufigkeitskurven. Die Variantenauswahl im Werkzeug schaltet zwischen
beiden um, der Knacker zieht mit.

## Ihr Platz in der Familie

Vigenère, Beaufort und die Beaufort-Variante laufen mit demselben
Antrieb: ein kurzer, sich wiederholender Schlüssel über einer
verschobenen oder gespiegelten {{term:tabula-recta}}. Kennst du eine,
kennst du alle drei. Der Unterschied liegt nur in der Richtung der
Subtraktion.
