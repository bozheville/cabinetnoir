# Enigma-Maschine: Schritt-für-Schritt-Anleitungen

## Deine erste Nachricht verschlüsseln

1. Gib deine Nachricht in {{control:message-input}} ein. Nur die
   Buchstaben A–Z kommen durch. Leerzeichen, Ziffern und Satzzeichen
   fallen stillschweigend weg, genau wie auf der echten Maschine. Sie
   hatte keine Leertaste.
2. Stelle den dreibuchstabigen Schlüssel in {{control:key}} ein, also
   die Startpositionen der Walzen, zum Beispiel `AAA`.
3. Lies das Ergebnis in {{control:output}}. Die Walzen drehen sich von
   selbst weiter, sonst musst du nichts einstellen.

## Eine empfangene Nachricht entschlüsseln

1. Füge das Kryptogramm in {{control:message-input}} ein. Lass es als
   reine Buchstabenfolge stehen, alles andere ignoriert das Werkzeug.
2. Stelle in {{control:key}} **denselben** dreibuchstabigen Schlüssel
   ein, den der Absender benutzt hat. Ein falscher Schlüssel ergibt
   reines Rauschen, nicht etwa einen halb lesbaren Text.
3. Klicke auf {{control:swap}}, oder lass es. Die Enigma ist
   selbstinvers, Ver- und Entschlüsseln sind also derselbe Vorgang.
   Die Tauschtaste gibt es nur, damit das Werkzeug zu den anderen auf
   dieser Seite passt.

## Wie ein Schlüsselbeamter arbeiten

1. Echte Funksprüche liefen in zwei Teilen. Der Absender wählte einen
   zufälligen *Spruchschlüssel* und verschlüsselte damit die
   Nachricht. Den Spruchschlüssel sendete er am Anfang des Funkspruchs
   mit, und zwar zweimal. Diese Gewohnheit wurde tödlich.
2. So spielst du das nach: Verschlüssele den Text mit einer Einstellung
   in {{control:key}} und notiere den Geheimtext. Starte dann einen
   neuen Durchlauf mit dem Spruchschlüssel und verschlüssele die drei
   Buchstaben des Schlüssels selbst. Der Empfänger ging die Schritte
   in umgekehrter Reihenfolge durch.
3. Verschlüssele dieselbe Nachricht mit zwei verschiedenen Schlüsseln
   und vergleiche die Geheimtexte. Kein sichtbarer Zusammenhang
   bleibt übrig. Genau dafür ist die Drehung der Walzen da.
