## Was die Familie verbindet

[Vigenère](/encoder/vigenere/learn), [Beaufort](/encoder/beaufort/learn) und [Autokey](/encoder/autokey/learn) teilen sich eine Tafel mit 26 × 26 Feldern. Sie heißt {{term:tabula-recta}}: Jede Zeile ist das Alphabet, um eine Stelle mehr verschoben. Ein Schlüsselbuchstabe wählt die Zeile, der Buchstabe der Nachricht die Spalte. Das Feld, in dem sie sich treffen, ist der Geheimtext. Die drei Chiffren unterscheiden sich nur darin, wie sie die Tafel lesen und woher ihr Schlüssel kommt.

## So funktionieren Tabula-recta-Chiffren

Schlüssel LEMON über ATTACK: A unter L ergibt L, T unter E ergibt X, T unter M ergibt F und so weiter. Aus ATTACK wird LXFOPV. Der Schlüssel wiederholt sich so oft wie nötig. Beaufort zieht die Nachricht vom Schlüssel ab, statt sie zu addieren. Dadurch sind Verschlüsseln und Entschlüsseln dieselbe Operation. Autokey nutzt einen kurzen Startschlüssel und danach die Nachricht selbst als Rest des Schlüssels. So wiederholt sich der Schlüssel nie.

## So knackt man sie

Ein wiederholter Schlüssel wiederholt seine Muster. Der {{term:kasiski-examination}} findet die Abstände zwischen wiederholten Bruchstücken. Zusammen mit dem {{term:index-of-coincidence}} liefert er die Schlüssellänge. Danach fällt jede Spalte der einfachen Häufigkeitsanalyse zum Opfer. Der [Knacker für die Vigenère-Verschlüsselung](/encoder/vigenere/cryptanalysis) und der [Knacker für die Beaufort-Chiffre](/encoder/beaufort/cryptanalysis) führen durch beide Schritte. Autokey hat keine Periode, doch sein Schlüssel besteht aus Sprache. Geratene Wörter und der Startschlüssel knacken ihn deshalb. Mehr zeigt der [Knacker für die Autokey-Verschlüsselung](/encoder/autokey/cryptanalysis).

## Geschichte

Johannes Trithemius druckte die Tafel 1508 in seiner *Polygraphia*. 1553 veröffentlichte Giovan Battista Bellaso die Chiffre mit Schlüssel, die die Welt später nach Blaise de Vigenère benannte. Vigenère beschrieb 1586 eine Autokey-Fassung. Charles Babbage knackte den wiederholten Schlüssel um 1854 und behielt es für sich. Kasiski veröffentlichte die Methode 1863.
