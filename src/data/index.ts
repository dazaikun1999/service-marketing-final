import type { ChapterData, StudyTable, FlashcardItem, QuizQuestion } from '../types/study';
import { chapter1 } from './chapter1';
import { chapter2 } from './chapter2';
import { chapter3 } from './chapter3';
import { chapter4 } from './chapter4';
import { chapter5 } from './chapter5';
import { chapter6 } from './chapter6';
import { chapter7 } from './chapter7';
import { chapter8 } from './chapter8';

export const chapters: ChapterData[] = [
  chapter1,
  chapter2,
  chapter3,
  chapter4,
  chapter5,
  chapter6,
  chapter7,
  chapter8,
];

export const getChapterById = (id: number): ChapterData | undefined =>
  chapters.find((c) => c.id === id);

export const getAllTables = (): (StudyTable & { chapterTitle: string; chapterTabLabel: string; sectionTitle: string })[] => {
  const result: (StudyTable & { chapterTitle: string; chapterTabLabel: string; sectionTitle: string })[] = [];
  for (const ch of chapters) {
    for (const sec of ch.sections) {
      for (const block of sec.blocks) {
        if (block.type === 'table' && block.table) {
          result.push({
            ...block.table,
            chapterTitle: ch.title,
            chapterTabLabel: ch.tabLabel,
            sectionTitle: sec.title,
          });
        }
      }
    }
  }
  return result;
};

export const getAllFlashcards = (): FlashcardItem[] =>
  chapters.flatMap((c) => c.flashcards);

export const getAllQuizQuestions = (): QuizQuestion[] =>
  chapters.flatMap((c) => c.quiz);

export const getTotalStudySections = (): number =>
  chapters.reduce((sum, ch) => sum + ch.sections.length, 0);
