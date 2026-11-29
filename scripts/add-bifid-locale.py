#!/usr/bin/env python3
"""Add the Bifid cipher locale keys to every locale's common.json.

Usage: python3 scripts/add-bifid-locale.py

EN is the source; FR and UA are written natively from the same facts
(specs/copy-voice/voice.md). Idempotent: re-running overwrites the
bifid blocks and drops the retired coming-soon entries.
"""
import json

S = {
    'en': {
        'processing': {
            'title': 'Bifid cipher',
            'short_title': 'Bifid',
            'directAction': 'Encrypt',
            'reverseAction': 'Decrypt',
            'messageLabel': 'Cryptogram',
            'modeLabel': 'Cipher',
            'modes': {'bifid': 'Bifid (5×5 square)', 'trifid': 'Trifid (3×3×3 cube)'},
            'keyLabel': 'Keyword',
            'periodLabel': 'Period',
            'settings': {
                'key_placeholder': 'Keyword (optional)',
                'periodWhole': 'Whole message',
                'periodValue': 'Period {{count}}',
                'layer': 'Layer {{layer}}',
                'squareHint': 'The keyed square: I and J share a cell. Every letter becomes its row and column.',
                'cubeHint': 'The keyed cube: 27 symbols, the 26 letters and +. Every letter becomes its layer, row and column.',
            },
            'workings': {
                'plain': 'Plaintext',
                'bifidRows': {'0': 'Row', '1': 'Column'},
                'trifidRows': {'0': 'Layer', '1': 'Row', '2': 'Column'},
                'regrouped': 'Read across',
                'cipher': 'Ciphertext',
                'hint': 'The first block. Write the numbers under each letter, read them row by row, then cut the stream back into groups.',
                'tooLong': 'The first block is longer than {{count}} letters, so it is not drawn here. Pick a shorter period to see the workings.',
            },
            'cracker': {
                'hints': {'toggles': {'periodRanking': 'Rank the periods'}},
                'tooltips': {
                    'toggle': {
                        'periodRanking': 'Sort the period cards by how English the letter pairs look, with a bar for each.',
                    },
                    'periodCards': 'Each card is a block length. The bar shows how much the letter pairs it ties together look like English pairs.',
                    'startKeyword': 'A word you think starts the square. Leave it empty to start from a random square.',
                    'search': 'Run a long random search from the current square, about a quarter of a second. Click again if the preview is still not English.',
                    'improve': 'Try all 300 swaps of two cells and keep the best one.',
                },
                'wizard': {
                    'steps': {'period': 'Period', 'square': 'Square', 'done': 'Done'},
                    'shortText': 'Below 200 letters the square search often settles on a wrong square. Paste a longer text if you can.',
                    'period': {
                        'hint': 'Bifid works in blocks. Pick the block length: the right one ties letters together the way English pairs of letters go.',
                        'tooShort': 'Too few letters to test block lengths. Paste a longer cryptogram.',
                    },
                    'square': {
                        'hint': 'Block length: {{period}}. Now find the square. Start from a keyword or a random square, then search until the preview reads as English.',
                        'keywordPlaceholder': 'Keyword, if you have a guess',
                        'startKeyword': 'Start from this keyword',
                        'startRandom': 'Start from a random square',
                        'search': 'Search for a better square',
                        'improve': 'Improve one step',
                        'searching': 'Searching…',
                        'score': 'English-likeness: {{score}}/100',
                        'noImprovement': 'No single swap helps any more. Run the search again or swap two cells by hand.',
                        'swapHint': 'Click two cells to swap them. You can always swap them back.',
                    },
                    'done': {
                        'keyLabel': 'Recovered square, row by row ({{period}}):',
                        'keyword': 'The square looks keyword-built. Keyword: {{keyword}}',
                    },
                },
            },
        },
        'learning': {
            'description': 'Encrypt and decrypt with Delastelle\u2019s Bifid and Trifid ciphers, see every step of a block, and break Bifid with a guided cracker.',
            'era': 'France, 1895',
            'origin': 'F\u00e9lix Delastelle, an amateur cryptographer in Saint-Malo',
            'furtherReading': {
                'trifid': 'Wikipedia: the Trifid cipher',
                'practical': 'Practical Cryptography: cryptanalysis of the Bifid cipher',
            },
        },
        'tooltips': {
            'mode': 'Bifid uses a 5×5 square and two numbers per letter. Trifid uses a 3×3×3 cube and three.',
            'key': 'The keyword fills the first cells, then the rest of the alphabet follows. Empty gives the plain square.',
            'period': 'How many letters go into each block. Both sides need the same period.',
        },
        'timeline': {
            '1859-chase': 'Pliny Earle Chase, an American scholar, publishes a cipher that splits letters into digits. Delastelle later reads about it.',
            '1893-pamphlet': 'Delastelle publishes a booklet called Cryptographie nouvelle in Paris.',
            '1895-revue': 'The Revue du G\u00e9nie civil prints Delastelle\u2019s new cipher under the title \u201ccryptographie nouvelle\u201d. This is the Bifid.',
            '1901-manuscript': 'Retired from the port of Saint-Malo, Delastelle finishes a 160-page treatise in May.',
            '1902-traite': 'Delastelle dies in April. Three months later Gauthier-Villars publishes his Trait\u00e9 \u00e9l\u00e9mentaire de cryptographie, with the Trifid and the four-square ciphers.',
            '1967-kahn': 'David Kahn\u2019s The Codebreakers calls the Bifid a \u201csystem of considerable importance in cryptology\u201d.',
            'today-aca': 'The American Cryptogram Association still sets Bifid and Trifid puzzles, usually 125 to 150 letters long.',
        },
        'challenges': {
            'bifid-demo': {
                'title': 'The Saint-Malo clerk',
                'hint1': 'Pick the period the cards rank first, then search until the preview reads as English.',
            },
            'bifid-easy-1': {
                'title': 'A truth universally acknowledged',
                'hint1': 'The period is 6.',
                'hint2': 'The square keyword is the name of a large house in the novel: PEMBERLEY.',
            },
            'bifid-medium-1': {
                'title': 'Call me Ishmael',
                'hint1': 'The period is even. Trust the period ranking.',
                'hint2': 'If the preview is half readable, run the search again from that square.',
            },
            'bifid-hard-1': {
                'title': 'The Danish prince',
                'hint1': 'The period is odd, so its signal is weaker. Check the top three cards.',
                'hint2': 'The period is 7.',
                'hint3': 'The square keyword is a castle: ELSINORE.',
            },
        },
        'columns': {
            'rowColumn': 'Row and column',
            'rereadPair': 'Pair read across',
        },
        'glossary': {
            'block': {
                'name': 'Block',
                'definition': 'A fixed-length piece of the message that is enciphered on its own. In Bifid the block length is called the period.',
            },
            'trifid': {
                'name': 'Trifid cipher',
                'definition': 'Delastelle\u2019s three-dimensional Bifid: a 3×3×3 cube of 27 symbols gives every letter three coordinates instead of two.',
            },
        },
        'identify': {
            'cipher': 'Bifid',
            'bifidPeriod': 'Letters {{period}} apart pair up like English letter pairs: the block structure of Bifid.',
            'bifidHasJ': 'The letter J appears. Bifid merges J into I, so this cannot be Bifid.',
        },
        'roadmap': {
            'built': 'The Bifid cipher with its Trifid variant, and a guided cracker that recovers the period and the square',
            'next': 'The Hill cipher: blocks of letters multiplied by a key matrix',
            'cryptanalysis': 'Guided cryptanalysis wizards for Vigen\u00e8re, Beaufort, Autokey, ADFGVX, Affine, Playfair, Alberti, Keyword, Columnar, Rail fence, Polybius, Nihilist and Bifid',
        },
        'product': 'Product ciphers combine substitution with transposition: Nihilist, Bifid, ADFGVX and VIC. Hand ciphers from 1880s Russia to the Cold War, and how they were broken.',
    },
    'fr': {
        'processing': {
            'title': 'Chiffre bifide',
            'short_title': 'Bifide',
            'directAction': 'Chiffrer',
            'reverseAction': 'D\u00e9chiffrer',
            'messageLabel': 'Cryptogramme',
            'modeLabel': 'Chiffre',
            'modes': {'bifid': 'Bifide (carr\u00e9 5×5)', 'trifid': 'Trifide (cube 3×3×3)'},
            'keyLabel': 'Mot-cl\u00e9',
            'periodLabel': 'P\u00e9riode',
            'settings': {
                'key_placeholder': 'Mot-cl\u00e9 (facultatif)',
                'periodWhole': 'Message entier',
                'periodValue': 'P\u00e9riode {{count}}',
                'layer': 'Couche {{layer}}',
                'squareHint': 'Le carr\u00e9 \u00e0 cl\u00e9 : I et J partagent une case. Chaque lettre devient sa ligne et sa colonne.',
                'cubeHint': 'Le cube \u00e0 cl\u00e9 : 27 symboles, les 26 lettres et +. Chaque lettre devient sa couche, sa ligne et sa colonne.',
            },
            'workings': {
                'plain': 'Texte clair',
                'bifidRows': {'0': 'Ligne', '1': 'Colonne'},
                'trifidRows': {'0': 'Couche', '1': 'Ligne', '2': 'Colonne'},
                'regrouped': 'Lu en ligne',
                'cipher': 'Texte chiffr\u00e9',
                'hint': 'Le premier bloc. On \u00e9crit les nombres sous chaque lettre, on les lit ligne par ligne, puis on recoupe la suite en groupes.',
                'tooLong': 'Le premier bloc d\u00e9passe {{count}} lettres : il n\u2019est pas dessin\u00e9 ici. Choisissez une p\u00e9riode plus courte pour voir le d\u00e9tail.',
            },
            'cracker': {
                'hints': {'toggles': {'periodRanking': 'Classer les p\u00e9riodes'}},
                'tooltips': {
                    'toggle': {
                        'periodRanking': 'Trier les cartes de p\u00e9riode selon l\u2019allure anglaise des paires de lettres, avec une barre pour chacune.',
                    },
                    'periodCards': 'Chaque carte est une longueur de bloc. La barre montre \u00e0 quel point les paires de lettres qu\u2019elle relie ressemblent \u00e0 des paires anglaises.',
                    'startKeyword': 'Un mot qui, selon vous, ouvre le carr\u00e9. Laissez vide pour partir d\u2019un carr\u00e9 al\u00e9atoire.',
                    'search': 'Lance une longue recherche al\u00e9atoire depuis le carr\u00e9 actuel, environ un quart de seconde. Cliquez encore si l\u2019aper\u00e7u n\u2019est pas lisible.',
                    'improve': 'Essaie les 300 \u00e9changes de deux cases et garde le meilleur.',
                },
                'wizard': {
                    'steps': {'period': 'P\u00e9riode', 'square': 'Carr\u00e9', 'done': 'Termin\u00e9'},
                    'shortText': 'Sous 200 lettres, la recherche du carr\u00e9 s\u2019arr\u00eate souvent sur un mauvais carr\u00e9. Collez un texte plus long si possible.',
                    'period': {
                        'hint': 'Le bifide travaille par blocs. Choisissez la longueur du bloc : la bonne relie les lettres comme les paires de lettres de l\u2019anglais.',
                        'tooShort': 'Trop peu de lettres pour tester les longueurs de bloc. Collez un cryptogramme plus long.',
                    },
                    'square': {
                        'hint': 'Longueur de bloc : {{period}}. Il reste \u00e0 trouver le carr\u00e9. Partez d\u2019un mot-cl\u00e9 ou d\u2019un carr\u00e9 al\u00e9atoire, puis cherchez jusqu\u2019\u00e0 ce que l\u2019aper\u00e7u soit lisible.',
                        'keywordPlaceholder': 'Mot-cl\u00e9, si vous en devinez un',
                        'startKeyword': 'Partir de ce mot-cl\u00e9',
                        'startRandom': 'Partir d\u2019un carr\u00e9 al\u00e9atoire',
                        'search': 'Chercher un meilleur carr\u00e9',
                        'improve': 'Am\u00e9liorer d\u2019un pas',
                        'searching': 'Recherche\u2026',
                        'score': 'Ressemblance avec l\u2019anglais : {{score}}/100',
                        'noImprovement': 'Aucun \u00e9change simple n\u2019aide plus. Relancez la recherche ou \u00e9changez deux cases \u00e0 la main.',
                        'swapHint': 'Cliquez sur deux cases pour les \u00e9changer. Vous pouvez toujours revenir en arri\u00e8re.',
                    },
                    'done': {
                        'keyLabel': 'Carr\u00e9 retrouv\u00e9, ligne par ligne ({{period}}) :',
                        'keyword': 'Le carr\u00e9 semble construit sur un mot-cl\u00e9. Mot-cl\u00e9 : {{keyword}}',
                    },
                },
            },
        },
        'learning': {
            'description': 'Chiffrez et d\u00e9chiffrez avec le bifide et le trifide de Delastelle, suivez chaque \u00e9tape d\u2019un bloc et cassez le bifide avec un assistant guid\u00e9.',
            'era': 'France, 1895',
            'origin': 'F\u00e9lix Delastelle, cryptographe amateur \u00e0 Saint-Malo',
            'furtherReading': {
                'trifid': 'Wikip\u00e9dia : le chiffre trifide (en anglais)',
                'practical': 'Practical Cryptography : cryptanalyse du chiffre bifide (en anglais)',
            },
        },
        'tooltips': {
            'mode': 'Le bifide utilise un carr\u00e9 5×5 et deux nombres par lettre. Le trifide utilise un cube 3×3×3 et trois.',
            'key': 'Le mot-cl\u00e9 remplit les premi\u00e8res cases, puis le reste de l\u2019alphabet suit. Vide, il donne le carr\u00e9 ordinaire.',
            'period': 'Le nombre de lettres par bloc. Les deux correspondants doivent utiliser la m\u00eame p\u00e9riode.',
        },
        'timeline': {
            '1859-chase': 'Pliny Earle Chase, savant am\u00e9ricain, publie un chiffre qui d\u00e9coupe les lettres en chiffres. Delastelle le lira plus tard.',
            '1893-pamphlet': 'Delastelle publie \u00e0 Paris une brochure intitul\u00e9e Cryptographie nouvelle.',
            '1895-revue': 'La Revue du G\u00e9nie civil publie le nouveau chiffre de Delastelle sous le titre \u00ab cryptographie nouvelle \u00bb. C\u2019est le bifide.',
            '1901-manuscript': 'Retrait\u00e9 du port de Saint-Malo, Delastelle ach\u00e8ve en mai un trait\u00e9 de 160 pages.',
            '1902-traite': 'Delastelle meurt en avril. Trois mois plus tard, Gauthier-Villars publie son Trait\u00e9 \u00e9l\u00e9mentaire de cryptographie, avec le trifide et le chiffre \u00e0 quatre carr\u00e9s.',
            '1967-kahn': 'Dans The Codebreakers, David Kahn qualifie le bifide de \u00ab syst\u00e8me d\u2019une importance consid\u00e9rable en cryptologie \u00bb.',
            'today-aca': 'L\u2019American Cryptogram Association propose toujours des \u00e9nigmes en bifide et en trifide, de 125 \u00e0 150 lettres en g\u00e9n\u00e9ral.',
        },
        'challenges': {
            'bifid-demo': {
                'title': 'Le commis de Saint-Malo',
                'hint1': 'Choisissez la p\u00e9riode class\u00e9e en t\u00eate, puis cherchez jusqu\u2019\u00e0 ce que l\u2019aper\u00e7u soit lisible.',
            },
            'bifid-easy-1': {
                'title': 'Une v\u00e9rit\u00e9 universellement reconnue',
                'hint1': 'La p\u00e9riode est 6.',
                'hint2': 'Le mot-cl\u00e9 du carr\u00e9 est le nom d\u2019un grand domaine du roman : PEMBERLEY.',
            },
            'bifid-medium-1': {
                'title': 'Appelez-moi Isma\u00ebl',
                'hint1': 'La p\u00e9riode est paire. Fiez-vous au classement des p\u00e9riodes.',
                'hint2': 'Si l\u2019aper\u00e7u est \u00e0 moiti\u00e9 lisible, relancez la recherche depuis ce carr\u00e9.',
            },
            'bifid-hard-1': {
                'title': 'Le prince de Danemark',
                'hint1': 'La p\u00e9riode est impaire, son signal est donc plus faible. Regardez les trois premi\u00e8res cartes.',
                'hint2': 'La p\u00e9riode est 7.',
                'hint3': 'Le mot-cl\u00e9 du carr\u00e9 est un ch\u00e2teau : ELSINORE.',
            },
        },
        'columns': {
            'rowColumn': 'Ligne et colonne',
            'rereadPair': 'Paire lue en ligne',
        },
        'glossary': {
            'block': {
                'name': 'Bloc',
                'definition': 'Un morceau de longueur fixe du message, chiffr\u00e9 \u00e0 part. Dans le bifide, la longueur du bloc s\u2019appelle la p\u00e9riode.',
            },
            'trifid': {
                'name': 'Chiffre trifide',
                'definition': 'Le bifide en trois dimensions de Delastelle : un cube 3×3×3 de 27 symboles donne \u00e0 chaque lettre trois coordonn\u00e9es au lieu de deux.',
            },
        },
        'identify': {
            'cipher': 'Bifide',
            'bifidPeriod': 'Les lettres distantes de {{period}} forment des paires comme celles de l\u2019anglais : la structure en blocs du bifide.',
            'bifidHasJ': 'La lettre J appara\u00eet. Le bifide confond J et I, ce ne peut donc pas \u00eatre du bifide.',
        },
        'roadmap': {
            'built': 'Le chiffre bifide et sa variante trifide, avec un assistant qui retrouve la p\u00e9riode et le carr\u00e9',
            'next': 'Le chiffre de Hill : des blocs de lettres multipli\u00e9s par une matrice cl\u00e9',
            'cryptanalysis': 'Assistants de cryptanalyse guid\u00e9e pour Vigen\u00e8re, Beaufort, Autokey, ADFGVX, Affine, Playfair, Alberti, Keyword, Columnar, Rail fence, Polybe, Nihiliste et bifide',
        },
        'product': 'Les chiffres produits combinent substitution et transposition : Nihiliste, bifide, ADFGVX et VIC. Des chiffres manuels, de la Russie des ann\u00e9es 1880 \u00e0 la guerre froide, et comment on les a cass\u00e9s.',
    },
    'ua': {
        'processing': {
            'title': 'Шифр Біфід',
            'short_title': 'Біфід',
            'directAction': 'Зашифрувати',
            'reverseAction': 'Розшифрувати',
            'messageLabel': 'Криптограма',
            'modeLabel': 'Шифр',
            'modes': {'bifid': 'Біфід (квадрат 5×5)', 'trifid': 'Тріфід (куб 3×3×3)'},
            'keyLabel': 'Ключове слово',
            'periodLabel': 'Період',
            'settings': {
                'key_placeholder': 'Ключове слово (необов\u2019язково)',
                'periodWhole': 'Усе повідомлення',
                'periodValue': 'Період {{count}}',
                'layer': 'Шар {{layer}}',
                'squareHint': 'Квадрат із ключем: I та J ділять одну клітинку. Кожна літера стає номером рядка й стовпця.',
                'cubeHint': 'Куб із ключем: 27 символів, 26 літер і +. Кожна літера стає номером шару, рядка й стовпця.',
            },
            'workings': {
                'plain': 'Відкритий текст',
                'bifidRows': {'0': 'Рядок', '1': 'Стовпець'},
                'trifidRows': {'0': 'Шар', '1': 'Рядок', '2': 'Стовпець'},
                'regrouped': 'Читаємо рядками',
                'cipher': 'Шифротекст',
                'hint': 'Перший блок. Під кожною літерою пишуть її числа, читають їх рядок за рядком, а тоді знову ділять на групи.',
                'tooLong': 'Перший блок довший за {{count}} літер, тому тут його не показано. Виберіть коротший період, щоб побачити розрахунок.',
            },
            'cracker': {
                'hints': {'toggles': {'periodRanking': 'Упорядкувати періоди'}},
                'tooltips': {
                    'toggle': {
                        'periodRanking': 'Відсортувати картки періодів за тим, наскільки пари літер схожі на англійські, і показати смужку для кожної.',
                    },
                    'periodCards': 'Кожна картка відповідає довжині блоку. Смужка показує, наскільки пов\u2019язані нею пари літер схожі на англійські.',
                    'startKeyword': 'Слово, з якого, на вашу думку, починається квадрат. Залиште порожнім, щоб почати з випадкового квадрата.',
                    'search': 'Довгий випадковий пошук від поточного квадрата, приблизно чверть секунди. Натисніть ще раз, якщо текст досі не читається.',
                    'improve': 'Перевірити всі 300 обмінів двох клітинок і залишити найкращий.',
                },
                'wizard': {
                    'steps': {'period': 'Період', 'square': 'Квадрат', 'done': 'Готово'},
                    'shortText': 'Якщо в тексті менше ніж 200 літер, пошук часто зупиняється на хибному квадраті. Якщо можете, вставте довший текст.',
                    'period': {
                        'hint': 'Біфід шифрує блоками. Виберіть довжину блоку: правильна пов\u2019язує літери так, як ідуть пари літер в англійській.',
                        'tooShort': 'Замало літер, щоб перевірити довжини блоків. Вставте довшу криптограму.',
                    },
                    'square': {
                        'hint': 'Довжина блоку: {{period}}. Тепер знайдіть квадрат. Почніть із ключового слова або випадкового квадрата й шукайте, доки текст не стане англійським.',
                        'keywordPlaceholder': 'Ключове слово, якщо маєте здогад',
                        'startKeyword': 'Почати з цього слова',
                        'startRandom': 'Почати з випадкового квадрата',
                        'search': 'Шукати кращий квадрат',
                        'improve': 'Покращити на крок',
                        'searching': 'Шукаємо…',
                        'score': 'Схожість на англійську: {{score}}/100',
                        'noImprovement': 'Жоден окремий обмін уже не допомагає. Запустіть пошук ще раз або поміняйте дві клітинки вручну.',
                        'swapHint': 'Натисніть дві клітинки, щоб поміняти їх місцями. Обмін завжди можна скасувати.',
                    },
                    'done': {
                        'keyLabel': 'Знайдений квадрат, рядок за рядком ({{period}}):',
                        'keyword': 'Схоже, квадрат складено за ключовим словом. Слово: {{keyword}}',
                    },
                },
            },
        },
        'learning': {
            'description': 'Шифруйте й розшифровуйте шифрами Біфід і Тріфід Деластеля, дивіться кожен крок блоку та зламайте Біфід за допомогою покрокового майстра.',
            'era': 'Франція, 1895',
            'origin': 'Фелікс Деластель, криптограф-аматор із Сен-Мало',
            'furtherReading': {
                'trifid': 'Вікіпедія: шифр Тріфід (англійською)',
                'practical': 'Practical Cryptography: криптоаналіз шифру Біфід (англійською)',
            },
        },
        'tooltips': {
            'mode': 'Біфід використовує квадрат 5×5 і два числа на літеру. Тріфід використовує куб 3×3×3 і три числа.',
            'key': 'Ключове слово займає перші клітинки, далі йде решта абетки. Без слова виходить звичайний квадрат.',
            'period': 'Скільки літер у кожному блоці. Обидві сторони мають знати той самий період.',
        },
        'timeline': {
            '1859-chase': 'Американський науковець Пліні Ерл Чейс публікує шифр, що розкладає літери на цифри. Згодом Деластель читає про нього.',
            '1893-pamphlet': 'Деластель видає в Парижі брошуру під назвою «Cryptographie nouvelle».',
            '1895-revue': 'Журнал «Revue du Génie civil» друкує новий шифр Деластеля під назвою «нова криптографія». Це і є Біфід.',
            '1901-manuscript': 'Вийшовши на пенсію з порту Сен-Мало, Деластель у травні завершує трактат на 160 сторінок.',
            '1902-traite': 'У квітні Деластель помирає. Через три місяці видавництво Gauthier-Villars випускає його «Елементарний трактат з криптографії» з шифрами Тріфід і «чотири квадрати».',
            '1967-kahn': 'Девід Кан у книжці «The Codebreakers» називає Біфід «системою чималої ваги для криптології».',
            'today-aca': 'Американська криптограмна асоціація (ACA) досі публікує задачі з Біфідом і Тріфідом, зазвичай на 125–150 літер.',
        },
        'challenges': {
            'bifid-demo': {
                'title': 'Писар із Сен-Мало',
                'hint1': 'Виберіть період, що стоїть першим, і шукайте, доки текст не стане англійським.',
            },
            'bifid-easy-1': {
                'title': 'Загальновизнана істина',
                'hint1': 'Період дорівнює 6.',
                'hint2': 'Ключове слово квадрата: назва великого маєтку з роману, PEMBERLEY.',
            },
            'bifid-medium-1': {
                'title': 'Звіть мене Ізмаїлом',
                'hint1': 'Період парний. Довіртеся впорядкуванню періодів.',
                'hint2': 'Якщо текст читається наполовину, запустіть пошук ще раз від цього квадрата.',
            },
            'bifid-hard-1': {
                'title': 'Данський принц',
                'hint1': 'Період непарний, тому сигнал слабший. Перегляньте перші три картки.',
                'hint2': 'Період дорівнює 7.',
                'hint3': 'Ключове слово квадрата: замок ELSINORE.',
            },
        },
        'columns': {
            'rowColumn': 'Рядок і стовпець',
            'rereadPair': 'Пара, прочитана рядком',
        },
        'glossary': {
            'block': {
                'name': 'Блок',
                'definition': 'Частина повідомлення сталої довжини, яку шифрують окремо. У шифрі Біфід довжину блоку називають періодом.',
            },
            'trifid': {
                'name': 'Шифр Тріфід',
                'definition': 'Тривимірний Біфід Деластеля: куб 3×3×3 із 27 символів дає кожній літері три координати замість двох.',
            },
        },
        'identify': {
            'cipher': 'Біфід',
            'bifidPeriod': 'Літери на відстані {{period}} складаються в пари, схожі на англійські: так виглядає блокова будова Біфіда.',
            'bifidHasJ': 'У тексті є літера J. Біфід об\u2019єднує J з I, тож це не Біфід.',
        },
        'roadmap': {
            'built': 'Шифр Біфід із варіантом Тріфід і майстер, що знаходить період і квадрат',
            'next': 'Шифр Гілла: блоки літер, помножені на ключову матрицю',
            'cryptanalysis': 'Керовані майстри криптоаналізу для Віженера, Бофорта, автоключа, ADFGVX, афінного, Плейфера, Альберті, ключового слова, стовпцевої перестановки, rail fence, квадрата Полібія, шифру нігілістів і Біфіда',
        },
        'product': 'Складені шифри поєднують підстановку з перестановкою: шифр нігілістів, Біфід, ADFGVX і VIC. Ручні шифри від Росії 1880-х до холодної війни і те, як їх зламали.',
    },
}

for locale, s in S.items():
    path = f'public/locales/{locale}/common.json'
    with open(path, encoding='utf-8') as handle:
        data = json.load(handle)

    data['processing']['bifid'] = s['processing']
    data['learning']['bifid'] = s['learning']
    data['learning']['tooltips']['bifid'] = s['tooltips']
    data['learning']['timeline']['bifid'] = s['timeline']
    for challenge, block in s['challenges'].items():
        data['learning']['challenges'][challenge] = block
    data['learning']['example']['columns'].update(s['columns'])
    for term, block in s['glossary'].items():
        data['glossary'][term] = block
    data['identify']['ciphers']['bifid'] = s['identify']['cipher']
    data['identify']['reasons']['bifidPeriod'] = s['identify']['bifidPeriod']
    data['identify']['reasons']['bifidHasJ'] = s['identify']['bifidHasJ']

    roadmap = data['home']['roadmap']
    roadmap['built']['bifid'] = s['roadmap']['built']
    roadmap['built']['cryptanalysis'] = s['roadmap']['cryptanalysis']
    roadmap['next'].pop('nihilist', None)
    roadmap['next']['hill'] = s['roadmap']['next']

    data['categories']['comingSoon'].pop('bifid', None)
    data['categories']['comingSoon'].pop('straddlingCheckerboard', None)
    data['categories']['product']['description'] = s['product']

    with open(path, 'w', encoding='utf-8') as handle:
        json.dump(data, handle, ensure_ascii=False, indent=2)
        handle.write('\n')
