import { buildVocabList } from './helpers';
import { C1_VOCAB_PART1 } from './c1_part1';
import { C1_VOCAB_PART2 } from './c1_part2';
import { B4B_C1_PACK1 } from './b4b_c1_1';
import { B4B_C1_PACK2 } from './b4b_c1_2';

export const C1_VOCABULARY = [
  ...buildVocabList('C1', [...C1_VOCAB_PART1, ...C1_VOCAB_PART2]),
  ...B4B_C1_PACK1,
  ...B4B_C1_PACK2,
];
