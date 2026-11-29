# Bifid cipher: step-by-step guides

## Guide 1: encrypt your first message

1. Type `FLEE AT ONCE` into {{control:message-input}}.
2. Type `DELASTELLE` into **Keyword**. The square under the controls
   now starts `DELAS`, and the repeated letters are gone.
3. Leave **Period** on 5. The ciphertext `TDAIFFIDSI` appears in
   {{control:output}}.
4. Look at the workings table. Under F you see row `2` and column `4`.
   The line read across, `21 11 14 32 24`, gives `T D A I F`.
5. Press {{control:swap}}. The tool now decrypts, and `FLEEATONCE`
   comes back.

## Guide 2: see what the period does

1. Keep the text and keyword from guide 1, in encrypt mode.
2. Set **Period** to **Whole message**. The ciphertext becomes
   `TDEQTQBOSI`. The first two letters stay the same, the rest change.
3. Set **Period** to 4. The workings table now shows the first four
   letters only, `FLEE`.
4. Set **Period** to 15. The text has only 10 letters, so the result is
   the same as **Whole message**.
5. Decrypt `TDAIFFIDSI` with period 4. You get `TALECPTOLW`. Both sides
   must use the same period.

## Guide 3: change one letter

1. Encrypt `FLEEATONCE` with `DELASTELLE` and period 5 again.
2. Change the fourth letter: type `FLEDATONCE`. The output becomes
   `TDAIAFIDSI`. Only the fifth letter changed.
3. Change the first letter instead: `ALEEATONCE`. Watch which output
   letters move. They all sit in the first block.
4. Letters in the second block, `FIDSI`, never change. Each block is
   enciphered on its own.

## Guide 4: try the Trifid cube

1. Switch **Cipher** to **Trifid (3×3×3 cube)**. The square becomes
   three small layers of nine cells.
2. Type `FELIX` into **Keyword** and `FLEE AT ONCE` into
   {{control:message-input}}. Leave **Period** on 5.
3. The output is `FFFJNVFWBV`. The workings table now has three lines:
   layer, row and column.
4. The cube has 27 cells, so J gets its own cell and `+` is the 27th
   symbol. Type a `J` and it stays a `J` after decryption.
5. Press {{control:swap}} to check: `FLEEATONCE` comes back.
