import { withExpressions, expressionReferences } from './expressions';
import type { LearningBook } from '../../../learning/book/model';
import { foundations } from './foundations';
import { development } from './development';
import { advanced } from './advanced';
import { conversation } from './conversation';
import { withUsage } from './usage';
import { withPractice } from './practice';
import { references } from './reference';
export const englishBook: LearningBook = {
  id: 'en-ru', title: 'Английский: от правила к речи', version: 6,
  chapters: withExpressions(withUsage(withPractice([...foundations, ...development, ...advanced, ...conversation]))), references: [...references, ...expressionReferences],
};
