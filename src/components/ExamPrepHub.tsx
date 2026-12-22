import { useState, useMemo } from 'react';
import { RotateCw, ChevronLeft, ChevronRight, CheckCircle2, XCircle, RefreshCw } from 'lucide-react';
import type { ChapterData } from '../types/study';

interface ExamPrepHubProps {
  chapters: ChapterData[];
  onRecordQuizResult: (questionId: string, isCorrect: boolean) => void;
}

export function ExamPrepHub({ chapters, onRecordQuizResult }: ExamPrepHubProps) {
  const [mode, setMode] = useState<'flashcards' | 'quiz'>('flashcards');
  const [chapterFilter, setChapterFilter] = useState<number | 'all'>('all');
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Quiz state
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showQuizSummary, setShowQuizSummary] = useState(false);

  const filteredCards = useMemo(() => {
    const all = chapters.flatMap((c) => c.flashcards);
    return chapterFilter === 'all' ? all : all.filter((f) => f.chapterId === chapterFilter);
  }, [chapters, chapterFilter]);

  const filteredQuiz = useMemo(() => {
    const all = chapters.flatMap((c) => c.quiz);
    return chapterFilter === 'all' ? all : all.filter((q) => q.chapterId === chapterFilter);
  }, [chapters, chapterFilter]);

  const handleFilterChange = (val: number | 'all') => {
    setChapterFilter(val);
    setCardIndex(0);
    setIsFlipped(false);
    setQuizIndex(0);
    setShowQuizSummary(false);
  };

  const activeCard = filteredCards[cardIndex];
  const activeQuestion = filteredQuiz[quizIndex];

  const correctCount = filteredQuiz.reduce(
    (sum, q) => sum + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0),
    0
  );
  const answeredCount = filteredQuiz.filter((q) => selectedAnswers[q.id] !== undefined).length;

  const handleAnswer = (questionId: string, optionIdx: number, correctIdx: number) => {
    if (selectedAnswers[questionId] !== undefined) return;
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
    onRecordQuizResult(questionId, optionIdx === correctIdx);
  };

  const resetQuiz = () => {
    setSelectedAnswers({});
    setQuizIndex(0);
    setShowQuizSummary(false);
  };

  return (
    <div className="w-full space-y-6">
      {/* Title & Mode Toggle */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#5C5852] dark:text-[#B0AAA2] mb-1.5">
            Active Recall · Chapters 1–8
          </p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] text-[#141413] dark:text-[#F3EFE9]">
            Exam Prep Hub
          </h1>
        </div>

        <div className="inline-flex items-center p-1 rounded-full bg-[#F2EDE6] dark:bg-[#1B1F27] border border-black/[0.06] dark:border-white/[0.08]">
          <button
            type="button"
            onClick={() => setMode('flashcards')}
            className={[
              'px-4 py-2 rounded-full text-xs font-semibold cursor-pointer transition-all whitespace-nowrap',
              mode === 'flashcards'
                ? 'bg-[#141413] text-white dark:bg-[#F3EFE9] dark:text-[#141413]'
                : 'text-[#5C5852] dark:text-[#B0AAA2] hover:text-[#141413] dark:hover:text-[#F3EFE9]',
            ].join(' ')}
          >
            3D Flashcards ({filteredCards.length})
          </button>
          <button
            type="button"
            onClick={() => setMode('quiz')}
            className={[
              'px-4 py-2 rounded-full text-xs font-semibold cursor-pointer transition-all whitespace-nowrap',
              mode === 'quiz'
                ? 'bg-[#141413] text-white dark:bg-[#F3EFE9] dark:text-[#141413]'
                : 'text-[#5C5852] dark:text-[#B0AAA2] hover:text-[#141413] dark:hover:text-[#F3EFE9]',
            ].join(' ')}
          >
            Graded MCQ Quiz ({filteredQuiz.length})
          </button>
        </div>
      </div>

      {/* Chapter Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-subtle">
        <button
          type="button"
          onClick={() => handleFilterChange('all')}
          className={[
            'px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 transition-all',
            chapterFilter === 'all'
              ? 'bg-[#141413] text-white dark:bg-[#F3EFE9] dark:text-[#141413]'
              : 'bg-[#F2EDE6] dark:bg-[#1B1F27] text-[#141413] dark:text-[#F3EFE9]',
          ].join(' ')}
        >
          All Chapters
        </button>
        {chapters.map((ch) => (
          <button
            key={ch.id}
            type="button"
            onClick={() => handleFilterChange(ch.id)}
            className={[
              'px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 transition-all',
              chapterFilter === ch.id
                ? 'bg-[#141413] text-white dark:bg-[#F3EFE9] dark:text-[#141413]'
                : 'bg-[#F2EDE6] dark:bg-[#1B1F27] text-[#141413] dark:text-[#F3EFE9]',
            ].join(' ')}
          >
            Ch {ch.id}: {ch.tabLabel}
          </button>
        ))}
      </div>

      {/* FLASHCARDS MODE */}
      {mode === 'flashcards' && (
        <div>
          {!activeCard ? (
            <div className="rounded-3xl bg-white dark:bg-[#181B22] border border-black/[0.07] dark:border-white/[0.09] p-12 text-center">
              <p className="font-display font-bold text-lg text-[#141413] dark:text-[#F3EFE9] mb-2">
                No flashcards match this filter
              </p>
              <p className="text-sm text-[#5C5852] dark:text-[#B0AAA2] mb-5">
                Switch back to All Chapters to review every flashcard across the syllabus.
              </p>
              <button
                type="button"
                onClick={() => handleFilterChange('all')}
                className="px-5 py-2.5 rounded-full bg-[#141413] text-white dark:bg-[#F3EFE9] dark:text-[#141413] text-xs font-semibold cursor-pointer"
              >
                Study All Loaded Cards
              </button>
            </div>
          ) : (
            <div className="max-w-2xl mx-auto space-y-5">
              <div className="flex items-center justify-between text-xs font-medium text-[#5C5852] dark:text-[#B0AAA2] tabular-nums">
                <span>
                  Chapter {activeCard.chapterId} · {activeCard.topic}
                </span>
                <span>
                  Card {cardIndex + 1} of {filteredCards.length}
                </span>
              </div>

              {/* 3D Flip Card */}
              <div className="perspective-1200">
                <button
                  type="button"
                  onClick={() => setIsFlipped((f) => !f)}
                  aria-label="Flip flashcard"
                  className={[
                    'relative w-full min-h-[290px] preserve-3d transition-transform duration-500 cursor-pointer text-left',
                    isFlipped ? 'rotate-y-180' : '',
                  ].join(' ')}
                >
                  {/* Front */}
                  <div className="absolute inset-0 backface-hidden rounded-3xl bg-white dark:bg-[#181B22] border border-black/[0.08] dark:border-white/[0.12] p-8 flex flex-col justify-between shadow-sm">
                    <div className="text-xs font-semibold text-[#5C5852] dark:text-[#B0AAA2] flex items-center justify-between">
                      <span>Question</span>
                      <span className="inline-flex items-center gap-1">
                        <RotateCw className="w-3.5 h-3.5" />
                        Click to flip
                      </span>
                    </div>
                    <p className="font-display font-bold text-xl sm:text-2xl leading-snug text-[#141413] dark:text-[#F3EFE9] text-center">
                      {activeCard.front}
                    </p>
                    <div className="text-center text-xs text-[#5C5852] dark:text-[#B0AAA2]">
                      Tap anywhere to reveal answer
                    </div>
                  </div>

                  {/* Back */}
                  <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl bg-[#141413] dark:bg-[#F3EFE9] text-white dark:text-[#141413] p-8 flex flex-col justify-between shadow-sm">
                    <div className="text-xs font-semibold opacity-75 flex items-center justify-between">
                      <span>Answer</span>
                      <span className="inline-flex items-center gap-1">
                        <RotateCw className="w-3.5 h-3.5" />
                        Flip back
                      </span>
                    </div>
                    <p className="text-[15.5px] sm:text-base leading-relaxed whitespace-pre-line text-center">
                      {activeCard.back}
                    </p>
                    <div className="text-center text-xs opacity-70">
                      Chapter {activeCard.chapterId} · {activeCard.topic}
                    </div>
                  </div>
                </button>
              </div>

              {/* Navigation Controls */}
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setIsFlipped(false);
                    setCardIndex((i) => (i - 1 + filteredCards.length) % filteredCards.length);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#F2EDE6] dark:bg-[#1B1F27] text-[#141413] dark:text-[#F3EFE9] text-xs font-semibold cursor-pointer hover:bg-[#E7E0D6] dark:hover:bg-[#252A35] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous
                </button>

                <button
                  type="button"
                  onClick={() => setIsFlipped((f) => !f)}
                  className="px-5 py-2.5 rounded-full bg-[#141413] text-white dark:bg-[#F3EFE9] dark:text-[#141413] text-xs font-semibold cursor-pointer"
                >
                  {isFlipped ? 'Show Question' : 'Reveal Answer'}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsFlipped(false);
                    setCardIndex((i) => (i + 1) % filteredCards.length);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#F2EDE6] dark:bg-[#1B1F27] text-[#141413] dark:text-[#F3EFE9] text-xs font-semibold cursor-pointer hover:bg-[#E7E0D6] dark:hover:bg-[#252A35] transition-colors"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* QUIZ MODE */}
      {mode === 'quiz' && (
        <div className="max-w-2xl mx-auto">
          {!activeQuestion ? (
            <div className="rounded-3xl bg-white dark:bg-[#181B22] border border-black/[0.07] dark:border-white/[0.09] p-12 text-center">
              <p className="font-display font-bold text-lg text-[#141413] dark:text-[#F3EFE9] mb-2">
                No quiz questions loaded for this chapter yet
              </p>
              <p className="text-sm text-[#5C5852] dark:text-[#B0AAA2] mb-5">
                Switch back to All Chapters to practice all 40 graded exam questions.
              </p>
              <button
                type="button"
                onClick={() => handleFilterChange('all')}
                className="px-5 py-2.5 rounded-full bg-[#141413] text-white dark:bg-[#F3EFE9] dark:text-[#141413] text-xs font-semibold cursor-pointer"
              >
                Take All Loaded Questions
              </button>
            </div>
          ) : showQuizSummary ? (
            <div className="rounded-3xl bg-white dark:bg-[#181B22] border border-black/[0.07] dark:border-white/[0.09] p-8 text-center space-y-4">
              <div className="text-xs font-semibold text-[#5C5852] dark:text-[#B0AAA2]">
                Quiz Complete
              </div>
              <div className="font-display font-bold text-5xl tabular-nums text-[#141413] dark:text-[#F3EFE9]">
                {correctCount} / {filteredQuiz.length}
              </div>
              <p className="text-sm text-[#5C5852] dark:text-[#B0AAA2]">
                You scored {Math.round((correctCount / filteredQuiz.length) * 100)}% across {filteredQuiz.length} questions.
              </p>
              <div className="flex justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={resetQuiz}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#141413] text-white dark:bg-[#F3EFE9] dark:text-[#141413] text-xs font-semibold cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Retake Quiz
                </button>
              </div>
            </div>
          ) : (
            <div className="rounded-3xl bg-white dark:bg-[#181B22] border border-black/[0.07] dark:border-white/[0.09] p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[#5C5852] dark:text-[#B0AAA2] tabular-nums">
                <span>
                  Chapter {activeQuestion.chapterId} · Question {quizIndex + 1} of {filteredQuiz.length}
                </span>
                <span>
                  Score: <strong className="text-[#141413] dark:text-[#F3EFE9]">{correctCount}</strong> / {answeredCount} answered
                </span>
              </div>

              <h2 className="font-display font-bold text-lg sm:text-xl leading-snug text-[#141413] dark:text-[#F3EFE9]">
                {activeQuestion.question}
              </h2>

              <div className="space-y-2.5">
                {activeQuestion.options.map((opt, idx) => {
                  const chosen = selectedAnswers[activeQuestion.id];
                  const isAnswered = chosen !== undefined;
                  const isCorrect = idx === activeQuestion.correctIndex;
                  const isSelected = idx === chosen;

                  let styleClass =
                    'bg-[#FAF8F5] dark:bg-[#222731] border-black/[0.07] dark:border-white/[0.08] text-[#141413] dark:text-[#F3EFE9] hover:bg-[#F2EDE6] dark:hover:bg-[#2A303D]';
                  if (isAnswered) {
                    if (isCorrect) {
                      styleClass =
                        'bg-[#E6FAEF] dark:bg-[#1D352B] border-[#2B9362] text-[#141413] dark:text-[#F3EFE9]';
                    } else if (isSelected) {
                      styleClass =
                        'bg-[#FDECEC] dark:bg-[#3A2327] border-[#C45B5E] text-[#141413] dark:text-[#F3EFE9]';
                    } else {
                      styleClass =
                        'bg-[#FAF8F5] dark:bg-[#222731] border-black/[0.05] dark:border-white/[0.06] text-[#5C5852] dark:text-[#B0AAA2] opacity-70';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleAnswer(activeQuestion.id, idx, activeQuestion.correctIndex)}
                      className={[
                        'w-full text-left px-4 py-3.5 rounded-2xl border text-sm font-medium flex items-center justify-between gap-3 transition-all',
                        isAnswered ? 'cursor-default' : 'cursor-pointer',
                        styleClass,
                      ].join(' ')}
                    >
                      <span>{opt}</span>
                      {isAnswered && isCorrect && (
                        <CheckCircle2 className="w-4 h-4 text-[#2B9362] dark:text-[#7CE0B0] shrink-0" />
                      )}
                      {isAnswered && isSelected && !isCorrect && (
                        <XCircle className="w-4 h-4 text-[#C45B5E] dark:text-[#F2A2A4] shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedAnswers[activeQuestion.id] !== undefined && (
                <div className="rounded-2xl p-4 bg-[#F5F1EB] dark:bg-[#222731] text-sm leading-relaxed text-[#2C2A27] dark:text-[#E5E0D8]">
                  <strong className="text-[#141413] dark:text-[#F3EFE9]">Explanation: </strong>
                  {activeQuestion.explanation}
                </div>
              )}

              <div className="flex items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  disabled={quizIndex === 0}
                  onClick={() => setQuizIndex((i) => Math.max(0, i - 1))}
                  className="px-4 py-2 rounded-full bg-[#F2EDE6] dark:bg-[#232833] text-xs font-semibold text-[#141413] dark:text-[#F3EFE9] disabled:opacity-40 cursor-pointer"
                >
                  Previous
                </button>

                {quizIndex < filteredQuiz.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setQuizIndex((i) => i + 1)}
                    className="px-5 py-2 rounded-full bg-[#141413] text-white dark:bg-[#F3EFE9] dark:text-[#141413] text-xs font-semibold cursor-pointer"
                  >
                    Next Question
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowQuizSummary(true)}
                    className="px-5 py-2 rounded-full bg-[#141413] text-white dark:bg-[#F3EFE9] dark:text-[#141413] text-xs font-semibold cursor-pointer"
                  >
                    View Score Summary
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
