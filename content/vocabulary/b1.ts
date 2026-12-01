import { buildVocabList } from './helpers';
import { B1_VOCAB_PART1 } from './b1_part1';
import { B1_VOCAB_PART2 } from './b1_part2';
import { B4B_B1_PACK1 } from './b4b_b1_1';
import { B4B_B1_PACK2 } from './b4b_b1_2';
import { B4B_B1_PACK3 } from './b4b_b1_3';
import { B4B_B1_PACK4 } from './b4b_b1_4';
import { B4B_B1_PACK5 } from './b4b_b1_5';

export const B1_VOCABULARY = [
  ...buildVocabList('B1', [...B1_VOCAB_PART1, ...B1_VOCAB_PART2]),
  ...B4B_B1_PACK1,
  ...B4B_B1_PACK2,
  ...B4B_B1_PACK3,
  ...B4B_B1_PACK4,
  ...B4B_B1_PACK5,
];
