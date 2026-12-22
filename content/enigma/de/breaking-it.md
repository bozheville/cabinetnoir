# Die Enigma-Maschine knacken

Die Enigma selbst wurde nie so „geknackt“ wie Caesar oder Vigenère.
Ihre Mathematik lag pro Nachricht jenseits dessen, was jemand auf
Papier rechnen konnte. Geknackt wurde das **System um sie herum**:
Gewohnheiten, Verfahren und wahrscheinliche Wörter. Diese Seite
erzählt davon, denn es ist die größte Lektion der Kryptoanalyse
überhaupt.

{{challenge:enigma-demo}}

## Die Schwachstelle: eine starke Maschine in undichten Händen

Drei Geschenke der Verfahren brachten die Enigma zu Fall:

1. **Der doppelte Spruchschlüssel.** Die Funker verschlüsselten den
   dreibuchstabigen Schlüssel jeder Nachricht zweimal am Anfang des
   Funkspruchs. Das ergab sechs Buchstaben mit festen Beziehungen:
   *der erste und vierte, der zweite und fünfte, der dritte und
   sechste*. Genau diese Struktur nutzte Marian Rejewski 1932. Er
   rekonstruierte die Walzen mathematisch, ohne je eine Maschine
   anzufassen.
2. **Floskeln als {{term:crib}}.** Feste Formeln lieferten Bletchley
   für fast jeden Tag ein Stück wahrscheinlichen Klartext: Wetterberichte
   (`WETTER…`), Grußformeln, `ANX`-Köpfe und vorhersehbare Füllwörter.
3. **Von Menschen gewählte Schlüssel.** Regeln gegen wiederholte oder
   benachbarte Buchstaben verboten Schlüssel wie AAA und QWE. Damit
   machten sie die Schlüssel der Funker *schwächer*. Bequeme Schlüssel
   tauchten trotzdem auf, etwa drei aufeinanderfolgende Tasten einer
   Tastaturreihe.

## Die Bombe: eine Maschine für Widersprüche, keine Schlüsselsuche

Die britische **Bombe** entwarf Alan Turing nach dem Vorbild der
polnischen `bomba`. Gordon Welchman steuerte entscheidende
Verbesserungen bei. Die Bombe probierte keine Schlüssel durch.
Ausgehend von einem wahrscheinlichen Wort suchte sie nach
Walzeneinstellungen, die *unmöglich* waren:

- Ein wahrscheinliches Wort wie `WETTER` sagt: Der Klartextbuchstabe
  W wird an Position 1 zum Geheimtextbuchstaben X, E→Y an Position 2
  und so weiter.
- Für jede mögliche Einstellung prüfte die Bombe, ob diese Zuordnung
  zur Verdrahtung der Maschine passte. Viele wahrscheinliche Wörter
  erzeugen **Schleifen**: Ketten von Buchstabenpaaren, die zu sich
  selbst zurückführen. Eine Schleife macht eine ganze Klasse von
  Einstellungen logisch widersprüchlich.
- Jeder Widerspruch schied Tausende Einstellungen auf einmal aus. Die
  wenigen Überlebenden wurden an einer echten Maschine darauf geprüft,
  ob verständliches Deutsch herauskam.

Das ist Logik mit Randbedingungen, keine Brute-Force-Methode. Sie ist
die Vorläuferin der Lösungsstrategien, die die Informatik heute
überall nutzt.

## Warum dieses Werkzeug keinen Knacker hat

Eine Bombe nachzubauen braucht ein wahrscheinliches Wort, eine
Maschine für Widersprüche und eine Suche über Walzenlage,
Ringstellung und Steckerbrett. Das wäre ein eigenes Projekt, weit
über den Schlüsselsuchen dieser Seite. Die Aufgabe oben funktioniert
so, wie es der Gegner eines echten Funkers erlebte: Mit einem
erbeuteten oder erratenen Schlüssel ist das Entschlüsseln ein
Einfügen. Der *schwere* Teil war immer, an diesen Schlüssel zu
kommen. Und dieser Teil gehört in die Geschichte, nicht in dieses
Werkzeug.

## Das Urteil

Der Historiker Harry Hinsley schätzte, dass die Erkenntnisse aus der
Enigma (Ultra) den Zweiten Weltkrieg um **zwei bis vier Jahre**
verkürzten. Für keine andere geknackte Chiffre lässt sich Ähnliches
behaupten. Die Maschine, die verlor, war nicht schwach. Schwach war
das Verfahren um sie herum. Dieser Unterschied ist die tiefste Lehre
auf dieser Seite: Kryptografie ist ein System, und Systeme brechen an
ihrer schwächsten Gewohnheit.

## Wie es weitergeht

- Vergleiche mit der Seite zur Vigenère-Verschlüsselung: Vigenère fiel
  durch Statistik, die Enigma durch Verfahren. Beide Angriffe zielen
  auf das *System*.
- Die polnische `bomba` und die britische Bombe sind zwei verschiedene
  Maschinen mit einem Namen und einem gemeinsamen Vorfahren. Die
  Geschichtsseite entwirrt sie.
