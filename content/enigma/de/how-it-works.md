# So funktioniert die Enigma-Maschine

## Die Idee in einem Satz

Die Enigma ist eine elektromechanische Maschine, und ihre
Verschlüsselung nennt man {{term:polyalphabetic}}. Ihr Herzstück ist
die {{term:rotor}}: Drei davon mischen das {{term:alphabet}} bei jedem
Tastendruck neu. Eine {{term:reflector}} schickt das Signal durch die
Walzen zurück. Darum wird derselbe Buchstabe fast nie zweimal gleich
verschlüsselt.

## Die Maschine auf dieser Seite

Das Werkzeug bildet eine Enigma I in fester Konfiguration nach:

- **Walzen I, II und III**, von links nach rechts. Sie starten bei dem
  Schlüssel, den du eingibst: drei Buchstaben A–Z, die
  *Grundstellung*, also die Startpositionen.
- **Umkehrwalze B**;
- **kein Steckerbrett** und eine gerade verdrahtete Eintrittswalze.

Sei ehrlich mit dem Wort *Schlüssel*: Auf der echten Maschine stand
auf der Schlüsseltafel auch die Walzenlage (drei aus fünf Walzen), die
Ringstellung und bis zu zehn Steckerpaare für das
{{term:plugboard}}. Die drei Buchstaben hier sind nur die
Startpositionen, der kleinste Teil eines echten Enigma-Schlüssels.

## Das Rezept

1. Stelle die drei Walzen auf den Schlüssel, zum Beispiel `AAA`.
2. Tippe einen Buchstaben. **Zuerst drehen sich die Walzen**: Die
   rechte Walze rückt bei jedem Tastendruck eine Stelle weiter.
3. Dann läuft das Signal durch die Eintrittswalze und von rechts nach
   links durch die drei Walzen. Die Umkehrwalze schickt es von links
   nach rechts durch dieselben Walzen zurück und wieder hinaus durch
   die Eintrittswalze.
4. Über der Tastatur leuchtet eine Lampe auf. Das ist der Buchstabe
   des Geheimtexts.

## Ein Rechenbeispiel

{{example:enigma-basic}}

Das ist die bekannteste Gegenprobe der Kryptologie: Enigma I, Walzen
I-II-III, Umkehrwalze B, Grundstellung `AAA`. Wer `AAAAA` tippt,
bekommt **BDZGO**. Achte auf die mittlere Spalte: Das Walzenfenster
rückt beim Tippen weiter, `AAB, AAC, AAD…`. Jedes A wird bei einer
anderen Walzenstellung verschlüsselt. Darum unterscheiden sich die
Ergebnisse.

## Das rollende Alphabet

- Die **rechte Walze** rückt bei jedem Tastendruck weiter. Nach 26
  Schritten nimmt sie die mittlere Walze mit.
- Jede Walze hat eine **Kerbe**. Dreht sie sich *über* ihre Kerbe
  hinaus, rückt auch die Walze links von ihr weiter. Walze I nimmt
  zum Beispiel nach Q mit.
- Die mittlere Walze hat die berühmte Eigenheit des
  **Doppelschritts**. Steht sie auf ihrer eigenen Kerbe, rückt sie bei
  zwei Tastendrücken hintereinander weiter. Die linke Walze dreht sich
  deshalb früher, als es ein sauberer Kilometerzähler vermuten ließe.

## Warum dieselbe Maschine ver- und entschlüsselt

Die Umkehrwalze verbindet Buchstaben paarweise (A↔Y, C↔U…) und bildet
nie einen Buchstaben auf sich selbst ab. Das Signal durchläuft jede
Stufe erst hin und dann in gespiegelter Reihenfolge zurück. Deshalb
ist die ganze Maschine selbstinvers. Stelle dieselben
Startpositionen ein und tippe den Geheimtext: Dann leuchten die
Lampen des Klartexts. Darum hat das Werkzeug keinen echten
Entschlüsselungsmodus. Die Tauschtaste ist ein Entgegenkommen, keine
Notwendigkeit.

{{try:enigma-basic}}
