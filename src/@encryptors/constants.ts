export const alphabet = ``;
export const alphabetCyrillic = `АБВГДЕЖСИЙКАЛМНОПРСТУВХ`;


export const alphabetCollection = [
  {
    type: 'latin',
    value: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  },
  {
    type: 'german', // TBD
    value: 'AÄBßCDEFGHIJKLMNOÖPQRSTUÜVWXYZ',
  },
  {
    type: 'french', // TBD
    value: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  },
  {
    type: 'russian',
    value: 'АБВГДЕËЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ',
  },
  {
    type: 'ukrainian',
    value: 'АБВГҐДЕЄЖЗИІЇЙКЛМНОПРСТУФХЦЧШЩЬЮЯ',
  },
  {
    type: 'hebrew',
    value: 'אבגדהוזחטיכלמנסעפצקרשת',
  },
  {
    type: 'greek',
    value: 'ΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΤΥΦΧΨΩ',
  },
];


export const getAlphabet = ({ key }) => alphabetCollection.find((item) => item.type === key);
