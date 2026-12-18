import { Question } from '../../types/verbal';
import { SC_QUESTIONS } from './sc';
import { CR_QUESTIONS } from './cr';
import { RC_QUESTIONS } from './rc';

export const ALL_PRACTICE_QUESTIONS: Question[] = [
  ...SC_QUESTIONS,
  ...CR_QUESTIONS,
  ...RC_QUESTIONS
];

export { SC_QUESTIONS, CR_QUESTIONS, RC_QUESTIONS };
