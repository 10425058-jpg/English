import { buildVocabList } from './helpers';
import { A1_VOCAB_PART1 } from './a1_part1';
import { A1_VOCAB_PART2 } from './a1_part2';
import { B4B_A1_PACK1 } from './b4b_a1_1';
import { B4B_A1_PACK2 } from './b4b_a1_2';
import { B4B_A1_PACK3 } from './b4b_a1_3';

export const A1_VOCABULARY = [
  ...buildVocabList('A1', [...A1_VOCAB_PART1, ...A1_VOCAB_PART2]),
  ...B4B_A1_PACK1,
  ...B4B_A1_PACK2,
  ...B4B_A1_PACK3,
];
