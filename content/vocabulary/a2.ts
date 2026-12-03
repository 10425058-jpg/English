import { buildVocabList } from './helpers';
import { A2_VOCAB_PART1 } from './a2_part1';
import { A2_VOCAB_PART2 } from './a2_part2';
import { B4B_A2_PACK1 } from './b4b_a2_1';
import { B4B_A2_PACK2 } from './b4b_a2_2';
import { B4B_A2_PACK3 } from './b4b_a2_3';

export const A2_VOCABULARY = [
  ...buildVocabList('A2', [...A2_VOCAB_PART1, ...A2_VOCAB_PART2]),
  ...B4B_A2_PACK1,
  ...B4B_A2_PACK2,
  ...B4B_A2_PACK3,
];
