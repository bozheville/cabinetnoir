# Geschichte von Base64

## Das Problem: E-Mails konnten keine Bytes tragen

Die E-Mail der 1980er Jahre beruhte auf dem Text der ältesten
Protokolle. Erlaubt waren Zeilen aus druckbaren Zeichen, keine Bytes
über 127 und keine rohen Binärdaten. Anhänge wie Bilder, Programme
oder Archive kamen einfach nicht durch. Die Lösung musste die Sprache
des Kanals sprechen: jedes Byte als druckbaren Text neu schreiben.

## MIME liefert die Antwort (1992–1996)

Nathaniel Borenstein entwarf den MIME-Standard, damit E-Mails reiche
Inhalte tragen konnten. MIME legte eine Familie von
Transportkodierungen fest („content-transfer encodings“). Die Wahl fiel
auf 64 Zeichen als guten Mittelweg. Das war groß genug für wenig
Mehraufwand und klein genug, um jedes Zeichen zu meiden, das Gateways
verstümmelten. Die MIME-Spezifikation von 1996 (RFC 2045) legte das
genaue Alphabet fest. Danach füllten Base64-Anhänge die Postfächer.

## Von der E-Mail in alle Bereiche

Einmal standardisiert, verließ Base64 das Postfach. Data-URLs betten
Bilder in Stylesheets ein. JWT-Tokens tragen ihre JSON-Inhalte als
Base64-Abschnitte. Datenbanken, Logs und APIs speichern Binärdaten
als Text. RFC 4648 (2006) fasste die Familie der Base-Kodierungen
zusammen und legte die Varianten fest. Dazu gehört die URL-sichere
Schwester, die `+` und `/` durch `-` und `_` ersetzt.

## Die Lehre, die an Base64 hängen blieb

Jede Generation macht denselben Fehler neu: Sie sieht Base64 und hält
es für Verschlüsselung. Base64 ist eine Kuriersuniform, keine
Schutzweste. Die Kodierung sorgt dafür, dass Daten die Reise
überstehen, und am Ziel löst sie sich genauso leicht wieder auf. Diese
Seite stellt sie bewusst neben echte Chiffren, damit niemand den
Unterschied übersieht.

{{timeline:base64}}
