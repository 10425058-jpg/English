import { buildVocabList } from './helpers';
import { B2_VOCAB_PART1 } from './b2_part1';
import { B2_VOCAB_PART2 } from './b2_part2';
import { B2_VOCAB_PART3 } from './b2_part3';
import { B4B_B2_PACK1 } from './b4b_b2_1';
import { B4B_B2_PACK2 } from './b4b_b2_2';
import { B4B_B2_PACK3 } from './b4b_b2_3';

export const B2_VOCABULARY = [
  ...buildVocabList('B2', [...B2_VOCAB_PART1, ...B2_VOCAB_PART2, ...B2_VOCAB_PART3]),
  ...B4B_B2_PACK1,
  ...B4B_B2_PACK2,
  ...B4B_B2_PACK3,
];
