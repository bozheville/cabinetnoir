# Die Bifid-Chiffre kurz erklärt

Die Bifid-Chiffre ist ein französisches Handverfahren, das Félix
Delastelle 1895 zuerst veröffentlichte. Sie schreibt jeden Buchstaben
als seine Zeile und Spalte in einem {{term:polybius-square}} und
mischt diese Zahlen dann innerhalb kurzer Blöcke. Jeder
Geheimtextbuchstabe besteht am Ende aus Hälften von zwei
Klartextbuchstaben. Diesen Schritt nennt man {{term:fractionation}}.
Er verbirgt die üblichen Buchstabenhäufigkeiten.

## So benutzt du das Werkzeug

- Gib deinen Text in {{control:message-input}} ein oder füge ihn ein.
  Der Geheimtext erscheint in {{control:output}}.
- Der Schalter **Chiffre** wählt Bifid mit seinem 5×5-Quadrat oder
  die {{term:trifid}} mit einem 3×3×3-Würfel.
- **Schlüsselwort** ist optional. Seine Buchstaben füllen die ersten
  Felder, der Rest des Alphabets folgt. Lass es leer für das einfache
  Quadrat.
- **Periode** legt die Länge jedes Abschnitts fest, von 2 bis 15
  Buchstaben. Einen solchen Abschnitt nennt man {{term:block}}.
  **Ganze Nachricht** macht
  den ganzen Text zu einem Block. Voreingestellt ist 5.
- Das Quadrat oder der Würfel unter den Einstellungen zeigt das
  Gitter, mit dem das Werkzeug arbeitet. Bei Bifid teilen sich I und J
  ein Feld, also kommt J als I zurück.
- Hat der erste Block höchstens 15 Buchstaben, zeigt eine Tabelle die
  Rechnung: Zeile und Spalte jedes Buchstabens, die quer gelesenen
  Zahlen und die neuen Buchstaben.
- Nur Buchstaben werden verschlüsselt. Leerzeichen, Ziffern und
  Satzzeichen fallen weg. Trifid behält außerdem das Zeichen `+`, sein
  27. Feld.
- Klicke auf {{control:swap}}, um mit demselben Schlüsselwort und
  derselben Periode zu entschlüsseln.

## Ein kurzes Beispiel

Nimm `FLEE AT ONCE`, das Schlüsselwort `DELASTELLE` und die Periode 5.
Das Quadrat beginnt mit `DELAS TBCFG`, also steht F in Zeile 2,
Spalte 4. Der Geheimtext ist `TDAIFFIDSI`.

Mit **Ganze Nachricht** statt Periode 5 ergibt derselbe Text
`TDEQTQBOSI`. Die Periode gehört zum Schlüssel.

## Weiterlesen

- [So funktioniert die Bifid-Chiffre](/encoder/bifid/learn), mit einem
  Rechenbeispiel, Block für Block
- [Bifid-Chiffre: Schritt-für-Schritt-Anleitungen](/encoder/bifid/learn#guides)
  für deine erste Nachricht und den Trifid-Würfel
- [Eine Bifid-Chiffre ohne Schlüssel knacken](/encoder/bifid/cryptanalysis):
  erst die Periode finden, dann das Quadrat
- [Geschichte der Bifid-Chiffre](/encoder/bifid/history): der
  Lagerverwalter aus Saint-Malo und sein Buch
- [Übungsaufgaben zur Bifid-Chiffre](/encoder/bifid/practice) zum
  Selberlösen
