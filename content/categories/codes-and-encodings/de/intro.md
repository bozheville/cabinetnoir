## Was die Familie verbindet

Codes und Kodierungen übertragen Text nach einer öffentlichen Regel in ein anderes Alphabet. Es gibt keinen Schlüssel: Wer die Tabelle kennt, kann die Nachricht lesen. Das ist also eine {{term:encoding}}, keine Verschlüsselung. Das Ziel ist, Text durch einen Kanal zu bringen, der Buchstaben nicht so aufnehmen kann, wie sie sind. Beispiele sind ein Telegrafendraht oder ein altes E-Mail-System.

## So funktionieren Codes und Kodierungen

Der [Morsecode](/encoder/morse/learn) gibt jedem Buchstaben ein Muster aus kurzen und langen Signalen: SOS sind drei Punkte, drei Striche, drei Punkte. Häufige Buchstaben bekommen kurze Muster, E ist ein einzelner Punkt und T ein einzelner Strich. Das machte das Senden von Hand schnell. [Base64](/encoder/base64/learn) zerlegt Daten in 6-Bit-Stücke und schreibt jedes als eines von 64 sicheren Zeichen. Aus dem Wort Hi wird SGk=, mit einem Gleichheitszeichen als Auffüllung am Ende.

Bald kommen die Bacon-Chiffre und der Klopfcode. Die Bacon-Chiffre schreibt jeden Buchstaben als fünf Zeichen A oder B, der Klopfcode klopft Zeile und Spalte.

## So knackt man sie

Hier muss nichts geknackt werden: Du schlägst die Zeichen nach. Die eigentliche Kunst ist das Erkennen. Ein Text nur aus Punkten, Strichen und Leerzeichen ist Morsecode. Eine Kette aus Buchstaben, Ziffern, Plus- und Schrägstrichen ist fast sicher Base64, wenn ihre Länge ein Vielfaches von vier ist. Oft endet sie auf = oder ==. Die Bestimmung im Kabinett erkennt beide auf einen Blick. Unter einer Kodierung kann trotzdem eine echte Chiffre stecken. Dekodiere also zuerst und sieh dir dann an, was herauskommt.

## Geschichte

Am 24. Mai 1844 schickte Samuel Morse „What hath God wrought“ über eine Telegrafenleitung von Washington nach Baltimore. Base64 bekam seine heutige Form in den MIME-Standards von 1992 bis 1996. So konnten E-Mails, die für reinen Text gedacht waren, Bilder und Dateien tragen.
