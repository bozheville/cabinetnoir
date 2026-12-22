## Was die Familie verbindet

Eine polygrafische Chiffre ersetzt Buchstaben in Gruppen statt einzeln. Hinein geht ein Paar oder ein längerer Block, heraus kommt ein Paar oder Block. Ein Buchstabenpaar heißt {{term:digraph}}. Ein einzelner Klartextbuchstabe hat also keinen festen Partner im Geheimtext. Dasselbe E wird je nach Nachbarn zu verschiedenen Buchstaben.

## So funktioniert polygrafische Substitution

Die [Playfair-Verschlüsselung](/encoder/playfair/learn) schreibt Buchstaben in ein 5×5-Quadrat, in dem sich I und J ein Feld teilen. Die Nachricht wird in Paare zerlegt. Aus HELLO wird HE LX LO: Ein X trennt das doppelte L. Jedes Paar wird durch die beiden anderen Ecken seines Rechtecks ersetzt. Stehen beide Buchstaben in einer Zeile oder Spalte, nimmt man die Buchstaben rechts daneben oder darunter. Mit dem Quadrat ohne Schlüssel wird aus HE LX LO dann KC NV MP. Ein Schlüsselwort am Anfang des Quadrats bildet den Schlüssel.

Die Hill-Chiffre kommt bald ins Kabinett und geht noch weiter. Sie multipliziert Buchstabenblöcke mit einer Schlüsselmatrix, sodass jeder Ausgabebuchstabe vom ganzen Block abhängt.

## So knackt man sie

Paare verbergen die Häufigkeit einzelner Buchstaben. Doch auch Paare haben in der Sprache ihre Häufigkeiten: TH, HE und IN verraten so viel wie E. Mit rund 600 möglichen Paaren statt 26 Buchstaben braucht die Zählung mehr Text, aber sie gelingt. Ein Paar und seine Umkehrung, etwa ER und RE, werden außerdem zu umgekehrten Paaren. Auch das grenzt das Quadrat ein. Der [Knacker für die Playfair-Verschlüsselung](/encoder/playfair/cryptanalysis) baut das Quadrat aus der Paarstatistik wieder auf.

## Geschichte

Charles Wheatstone erfand die Chiffre 1854. Sie trägt aber den Namen seines Freundes Lord Playfair, der für sie warb. Das Foreign Office hielt sie für zu schwierig für seine Schreiber. Britische Truppen nutzten sie als Feldchiffre im Zweiten Burenkrieg von 1899 und während des ganzen Ersten Weltkriegs.
