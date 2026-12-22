export type ContentTag =
  | 'Definitions'
  | 'Tables'
  | 'Examples'
  | 'Case Studies'
  | 'Frameworks';

export type ViewMode =
  | 'home'
  | 'reader'
  | 'frameworks'
  | 'tables'
  | 'exam'
  | 'bookmarks';

export interface ChapterPalette {
  card: string;
  soft: string;
  dark: string;
  darkSoft: string;
  accent: string;
}

export interface StudyTable {
  id: string;
  chapterId: number;
  sectionId: string;
  title: string;
  subtitle?: string;
  examPriority?: boolean;
  headers: string[];
  rows: string[][];
  footnote?: string;
}

export interface ContentBlock {
  type: 'paragraph' | 'bullets' | 'numbered' | 'example' | 'callout' | 'subheading' | 'quote' | 'table';
  text?: string;
  label?: string;
  items?: (string | { lead?: string; text: string; subItems?: string[] })[];
  table?: StudyTable;
}

export interface StudySection {
  id: string;
  chapterId: number;
  code: string;
  title: string;
  summary: string;
  tags: ContentTag[];
  blocks: ContentBlock[];
}

export interface FlashcardItem {
  id: string;
  chapterId: number;
  topic: string;
  front: string;
  back: string;
}

export interface QuizQuestion {
  id: string;
  chapterId: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ChapterData {
  id: number;
  numberLabel: string;
  title: string;
  subtitle: string;
  sourceCitation: string;
  tabLabel: string;
  iconName:
    | 'Globe'
    | 'Users'
    | 'Building2'
    | 'Scale'
    | 'LifeBuoy'
    | 'Route'
    | 'Award'
    | 'HeartHandshake';
  summary: string;
  isStub?: boolean;
  palette: ChapterPalette;
  keyTakeaways: string[];
  sections: StudySection[];
  flashcards: FlashcardItem[];
  quiz: QuizQuestion[];
}

export interface BookmarkItem {
  id: string;
  kind: 'section' | 'table';
  chapterId: number;
  sectionId: string;
  title: string;
  subtitle: string;
}

export interface StudyPreferences {
  fontScale: 'normal' | 'large';
  showExamplesHighlighted: boolean;
}
