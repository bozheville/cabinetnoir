## What unites the family

A product cipher applies two different operations one after the other, usually a substitution and then a transposition. Each step covers the other's weakness: the substitution hides which letters are there, the transposition hides where they are. Breaking only one layer gives you nothing readable.

## How it works

Take HELLO in a plain Polybius square: 23 15 31 31 34. Now write those ten digits in rows under a two-letter key and read the columns in a fixed order: the two digits of each letter end up in different places. That is the idea behind [ADFGVX](/encoder/adfgvx/learn), which labels its square with the letters A, D, F, G, V and X and then shuffles the result with a columnar transposition.

The [Bifid cipher](/encoder/bifid/learn) needs no second key for this. It writes the rows of a block first and the columns after, then reads the numbers in pairs again. The [Nihilist cipher](/encoder/nihilist/learn) adds a repeating numeric key to the coordinates instead. The [VIC cipher](/encoder/vic/learn) turns letters into digits with a {{term:straddling-checkerboard}}, then runs them through two transpositions.

## How it is broken

Splitting each letter into two pieces, {{term:fractionation}}, stops frequency analysis from working on the ciphertext directly. Attacks therefore undo the second layer first. For ADFGVX that means finding the column order from many messages on the same key, then reading the square as a simple substitution; the [ADFGVX cracker](/encoder/adfgvx/cryptanalysis) follows that route. The [Nihilist cracker](/encoder/nihilist/cryptanalysis) finds the key length from the numbers, much like Vigenère.

The [Bifid cracker](/encoder/bifid/cryptanalysis) uses the blocks: letters about half a block apart pair up like English letters, which gives away the period. VIC was never broken by codebreaking. The FBI read it in 1957, after the spy it was written for defected.

## Why these ciphers appear in several families

Nihilist, Bifid and ADFGVX start from a Polybius square, so they are listed there too, and ADFGVX is also a transposition.

## History

The Nihilist cipher carried prison letters in 1880s Russia. Félix Delastelle, a warehouseman in Saint-Malo, published the Bifid in 1895. ADFGVX was designed by Fritz Nebel and entered German service in March 1918. Georges Painvin of the French cipher bureau broke a day's key that same spring.

The VIC cipher closed the era. Reino Häyhänen, a Soviet spy in New York, used it in the 1950s, and nobody read his messages until he defected in 1957.
