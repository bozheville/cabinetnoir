# Geschichte der Autokey-Verschlüsselung

## Bellasos Idee von 1553

1553 veröffentlichte Giovan Battista Bellaso die Chiffre, die die Welt
später nach Vigenère benannte. Sie bestand aus einer Tafel gemischter
Alphabete, vereinbart über ein Schlüsselwort, und einem leicht zu
merkenden Schlüsselsatz. Bellaso schlug außerdem einen stärkeren Kniff
vor: Die Nachricht selbst setzt den Schlüssel fort. Diese Variante ist
der älteste bekannte Autokey. Der Schlüssel wiederholt sich nie, weil er
mit dem Text wächst, den er verschlüsselt.

## Vigenères Fassung von 1586

1586 beschrieb Blaise de Vigenère in seinem *Traicté des chiffres* eine
Autokey-Konstruktion. Ein Startbuchstabe beginnt den Schlüsselstrom,
der Klartext selbst setzt ihn fort. Die Ironie der Geschichte: Die
Chiffre mit Vigenères Namen, das einfache Verfahren mit wiederholtem
Schlüssel, ist *nicht* die, die er beschrieb. Seine eigene, der
Autokey, trägt überhaupt keinen Namen. Die ganze Geschichte der
falschen Zuschreibung steht auf der Geschichtsseite zu Vigenère.

## Warum sie sich nicht durchsetzte

Gegen die Angriffe über die Periode, die das Verfahren mit wiederholtem
Schlüssel zu Fall brachten, ist Autokey wirklich stärker. Im Feld ist
es aber zerbrechlich. Jeder Übertragungsfehler verdirbt den Schlüssel
ab dieser Stelle. Absender und Empfänger müssen genau im Takt bleiben.
Und ein einziges geratenes Wort entwirrt die Nachricht von innen.
Diplomaten und Armeen des 19. Jahrhunderts zogen meist Systeme vor, die
bei Fehlern nur wenig Schaden nahmen.

## Das Nachleben

Die Idee hielt sich. Schlüsselströme, die aus der Nachricht gespeist
werden, tauchten in der Maschinenkryptographie wieder auf. Dasselbe
gilt für die verwandte Form, die den Geheimtext nutzt (*ciphertext
autokey*), und für den Entwurf moderner Stromchiffren. Das allgemeine
Prinzip lautet: Der Schlüsselstrom soll unvorhersehbar sein und sich nie
wiederholen. Genau darauf stieß Bellaso 1553, vier Jahrhunderte zu
früh.

{{timeline:autokey}}
