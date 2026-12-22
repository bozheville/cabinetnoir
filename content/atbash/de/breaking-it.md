# Atbasch knacken

Atbasch ist die Chiffre auf dieser Seite, die am schnellsten fällt.
Das liegt nicht an klugen Kryptoanalytikern, sondern daran, dass die
Chiffre nie ein Geheimnis zu schützen hatte. Diese Seite zeigt, warum,
und was man daraus lernt.

## Die Schwäche: kein Schlüssel, keine Sicherheit

Eine Chiffre ist nur so stark wie ihr Schlüsselraum. Der Schlüsselraum
von Atbasch umfasst genau eins: Ein Alphabet lässt sich nur auf eine
Weise spiegeln. Der Angreifer sucht nicht. Er kennt die Zuordnung
einfach, so wie jeder das Alphabet kennt. Ein einziger Versuch ist
eine {{term:brute-force}} mit dem Aufwand eins.

## Der Angriff: einmal spiegeln

1. Schalte das Werkzeug in den Entschlüsselungsmodus und füge den
   {{term:ciphertext}} ein. Die Zuordnung ist öffentlich, also ist
   „Entschlüsseln“ ein einziger Klick.
2. Ergibt der Text keinen Sinn, war die Nachricht kein Atbasch.
   Probier die benachbarten Ideen: eine Caesar-Verschiebung oder eine
   allgemeine {{term:substitution}}.
3. Eine {{term:frequency-analysis}} brauchst du hier nicht, obwohl sie
   funktionieren würde: Atbasch ist monoalphabetisch. Ohne Schlüssel
   ist selbst die klassische Statistik mehr Arbeit als nötig.

## Eine Chiffre, die sich selbst versteckt

Der einzige Schutz von Atbasch ist Unauffälligkeit. Wer gar keine
Chiffre vermutet, sieht nur Unsinn. Das ist derselbe Schutz wie bei
ROT13 im Internet. Er reicht, um einen Spoiler zu verbergen, aber nie,
um ein Geheimnis vor jemandem zu verbergen, der zweimal hinsieht.

## Die Familienähnlichkeit

Atbasch ist die Affine Chiffre mit `a` = `b` = 25. Die gespiegelte
Zuordnung lautet `y = (25·x + 25) mod 26`, vereinfacht `y = 25 − x`.
Vergleich die Familie: Caesar verschiebt das Alphabet, die Affine
Chiffre formt es mit einem gewählten Multiplikator um, Atbasch dreht
es ganz um. Alle drei sind monoalphabetisch und fallen derselben
Statistik zum Opfer. Nur der Schlüsselraum unterscheidet sich: 25
Schlüssel, 312 Schlüssel, dann 1.

## Warum man es trotzdem lehrt

Atbasch ist der Grenzfall. Jede Frage zur Stärke einer Chiffre hat
hier eine sofortige, sichtbare Antwort. Wie groß ist der
Schlüsselraum? Lässt sich die Zuordnung umkehren? Wird derselbe
Klartextbuchstabe immer gleich verschlüsselt? Wer erklären kann,
*warum* Atbasch wertlos ist, kann auch erklären, was eine Substitution
braucht, um etwas wert zu sein.
