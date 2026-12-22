## Was die Familie verbindet

Eine polyalphabetische Chiffre wechselt ihr Alphabet im Lauf der Nachricht. Ein solches Alphabet heißt {{term:cipher-alphabet}}. Derselbe Klartextbuchstabe wird an verschiedenen Stellen zu verschiedenen Geheimtextbuchstaben. So werden die Häufigkeiten flach, an denen ein einzelnes Alphabet scheitert. Der Schlüssel bestimmt, welches Alphabet bei jedem Schritt gilt.

## So funktioniert polyalphabetische Substitution

Nimm den Schlüssel BC und verschiebe die Buchstaben abwechselnd um B (eine Stelle) und C (zwei Stellen). Aus HELLO wird IGMNP: Die beiden L werden zu M und N. Der Doppelbuchstabe, der eine einfache Substitution verrät, ist verschwunden. Die Familie hat zwei Zweige. Im Zweig der Tabula recta lesen [Vigenère](/encoder/vigenere/learn), [Beaufort](/encoder/beaufort/learn) und [Autokey](/encoder/autokey/learn) jedes Alphabet aus einer quadratischen Tafel. Im Zweig der Scheiben und Walzen drehen [Albertis Scheibe](/encoder/alberti/learn) und die [Enigma-Maschine](/encoder/enigma/learn) Räder, die das Alphabet mechanisch wechseln.

## So knackt man sie

Wechselnde Alphabete helfen nur, wenn sich das Muster der Wechsel nicht wiederholt. Ein kurzer, wiederholter Schlüssel bringt dieselben Alphabete immer wieder. Der {{term:kasiski-examination}} misst die Abstände zwischen wiederholten Bruchstücken. Der {{term:index-of-coincidence}} bestätigt die Länge des Schlüssels, die {{term:key-length}}. Danach fällt jede Spalte der gewöhnlichen Häufigkeitsanalyse zum Opfer. Der [Knacker für die Vigenère-Verschlüsselung](/encoder/vigenere/cryptanalysis) macht genau das. Maschinen mit langen Perioden brauchten andere Werkzeuge, von wahrscheinlichen Wörtern bis zu den Bomben des Zweiten Weltkriegs.

## Geschichte

Um 1467 beschrieb Leon Battista Alberti eine Scheibe mit zwei Ringen und eine Regel, nach der man sie dreht. Das war die erste gedruckte polyalphabetische Chiffre. Trithemius, Bellaso und Vigenère verfeinerten die Tafel im folgenden Jahrhundert. 1863 veröffentlichte Friedrich Kasiski den Angriff auf wiederholte Schlüssel.
