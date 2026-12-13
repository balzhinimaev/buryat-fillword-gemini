import { englishBook } from '../../data/books/en-ru';
import type { BookProgress } from './bookProgress';
import type { BookChapter } from './model';

export type StudyLevel = Exclude<BookChapter['level'], 'Старт'>;

export const chapterLevel = (chapter: BookChapter): StudyLevel =>
  chapter.level === 'Старт' ? 'A1' : chapter.level;

const guides: { level: StudyLevel; title: string; outcome: string; references: string[] }[] = [
  { level: 'A1', title: 'Первые шаги', outcome: 'Научитесь читать, представляться, задавать простые вопросы и говорить о своём дне.',
    references: ['sounds', 'pronouns', 'articles', 'tenses', 'irregular', 'modals', 'prepositions', 'polite-phrases', 'intro-names', 'intro-conversation', 'housing-moving', 'housing-location', 'story-past'] },
  { level: 'A2', title: 'Повседневное общение', outcome: 'Расскажите о прошлом, договоритесь о планах, сравните варианты и дайте совет.',
    references: ['articles', 'quantity', 'comparison', 'tenses', 'irregular', 'modals', 'shopping-phrases', 'travel-departure', 'restaurant-order', 'restaurant-requests', 'household-routine', 'household-sharing', 'leisure-invitations', 'health-symptom-story', 'intro-names', 'intro-conversation', 'housing-moving', 'housing-location', 'story-past', 'weather-forecast', 'environment-everyday', 'cooking-recipe', 'cooking-taste', 'postal-sending', 'clothing-fit', 'transit-everyday', 'reading-library', 'museum-discovery', 'space-observation', 'photo-technique', 'hiking-navigation', 'coast-seaside', 'baking-basics', 'community-support', 'sleep-routine', 'cycling-bicycle'] },
  { level: 'B1', title: 'Самостоятельная речь', outcome: 'Связывайте мысли, пересказывайте чужие слова и объясняйте свою точку зрения.',
    references: ['verb-patterns', 'conditionals', 'tenses', 'passive', 'reporting', 'collocations', 'self-check', 'digital-phrasal-verbs', 'study-collocations', 'shopping-value', 'travel-backup', 'study-deadlines', 'team-workload', 'leisure-invitations', 'leisure-plans', 'health-symptom-story', 'health-appointment-talk', 'money-account-talk', 'weather-plans', 'digital-files', 'environment-everyday', 'environment-protection', 'cooking-recipe', 'cooking-taste', 'sports-training', 'sports-results', 'postal-sending', 'postal-status', 'culture-books', 'culture-films', 'music-making', 'music-live', 'repair-tools', 'repair-maintenance', 'garden-care', 'garden-growth', 'clothing-fit', 'clothing-care', 'transit-everyday', 'reading-library', 'museum-discovery', 'space-observation', 'photo-technique', 'hiking-navigation', 'coast-seaside', 'baking-basics', 'community-support', 'research-discovery', 'sleep-routine', 'cycling-bicycle', 'theatre-performance', 'geology-earth', 'sewing-alterations', 'maths-geometry', 'taste-smell', 'sound-listening', 'gestures-body-language', 'texture-surfaces', 'light-visibility', 'motion-walking', 'size-space', 'matter-changes', 'birds-watching', 'insects-observation', 'trees-woodland', 'mammals-wildlife', 'marine-life', 'reptiles-amphibians', 'farm-rural-life', 'orchard-fruit', 'rivers-lakes', 'mountains-landscape', 'deserts-drylands', 'polar-snow-ice', 'electricity-energy', 'heat-fire', 'grains-cereals', 'nuts-legumes', 'dairy-products'] },
  { level: 'B2', title: 'Точность в разговоре', outcome: 'Выражайте степень уверенности, обсуждайте условия и расставляйте смысловые акценты.',
    references: ['conditionals', 'modals', 'verb-patterns', 'self-check', 'conversation-idioms', 'leisure-plans', 'money-budget-talk', 'news-source-questions', 'news-certainty', 'story-main-point', 'digital-repair', 'sports-results', 'culture-films', 'music-live', 'garden-growth', 'research-discovery', 'theatre-performance', 'geology-earth', 'sewing-alterations', 'maths-geometry', 'taste-smell', 'sound-listening', 'gestures-body-language', 'texture-surfaces', 'light-visibility', 'motion-walking', 'size-space', 'matter-changes', 'birds-watching', 'insects-observation', 'trees-woodland', 'mammals-wildlife', 'marine-life', 'reptiles-amphibians', 'farm-rural-life', 'orchard-fruit', 'rivers-lakes', 'mountains-landscape', 'deserts-drylands', 'polar-snow-ice', 'electricity-energy', 'heat-fire', 'grains-cereals', 'nuts-legumes', 'dairy-products'] },
];

export const levelGuides = guides.map(guide => {
  const chapters = englishBook.chapters.filter(ch => chapterLevel(ch) === guide.level);
  const ids = new Set(chapters.map(ch => ch.id));
  return { ...guide, chapters: chapters.map(ch => ({
    ...ch, practice: ch.practice?.filter(set => set.chapterIds.every(id => ids.has(id))),
  })) };
});

export const guideFor = (level: unknown) => levelGuides.find(guide => guide.level === level);
const fullRoute = guides.flatMap(guide => englishBook.chapters.filter(ch => chapterLevel(ch) === guide.level));
export const chaptersFor = (level?: StudyLevel) => guideFor(level)?.chapters ?? fullRoute;

export function readingStart(progress: BookProgress, level?: StudyLevel) {
  const chapters = chaptersFor(level);
  const last = level ? progress.lastByLevel?.[level] ?? progress.last : progress.last;
  const lastChapter = chapters.find(ch => ch.id === last);
  return { lastChapter, resume: lastChapter ?? chapters.find(ch => !progress.chapters[ch.id]?.read) ?? chapters[0] };
}
