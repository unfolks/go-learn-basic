import { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { goContent } from '@/data/goContent';
import { ArrowLeft, ArrowRight, CheckCircle2, BookOpen, Code } from 'lucide-react';
import { toast } from 'sonner';
import CodeBlock from '@/components/CodeBlock';

export const ChapterPage = () => {
  const { chapterId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [currentLessonId, setCurrentLessonId] = useState(searchParams.get('lesson'));
  const [completedLessons, setCompletedLessons] = useState({});

  const chapter = goContent.chapters.find((ch) => ch.id === parseInt(chapterId));
  const currentLesson = chapter?.lessons.find((l) => l.id === currentLessonId);
  const currentLessonIndex = chapter?.lessons.findIndex((l) => l.id === currentLessonId);

  useEffect(() => {
    const saved = localStorage.getItem('goLearningProgress');
    if (saved) {
      setCompletedLessons(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    const lessonParam = searchParams.get('lesson');
    if (lessonParam) {
      setCurrentLessonId(lessonParam);
    }
  }, [searchParams]);

  const handleComplete = () => {
    const updated = { ...completedLessons, [currentLessonId]: true };
    setCompletedLessons(updated);
    localStorage.setItem('goLearningProgress', JSON.stringify(updated));
    toast.success('Lesson completed! 🎉', {
      description: 'Keep up the great work!',
    });
  };

  const goToNextLesson = () => {
    if (currentLessonIndex < chapter.lessons.length - 1) {
      const nextLesson = chapter.lessons[currentLessonIndex + 1];
      navigate(`/chapter/${chapterId}?lesson=${nextLesson.id}`);
    } else {
      // Go to next chapter
      const currentChapterIndex = goContent.chapters.findIndex((ch) => ch.id === chapter.id);
      if (currentChapterIndex < goContent.chapters.length - 1) {
        const nextChapter = goContent.chapters[currentChapterIndex + 1];
        navigate(`/chapter/${nextChapter.id}?lesson=${nextChapter.lessons[0].id}`);
      } else {
        toast.success('🎓 You completed all lessons!', {
          description: 'Time to build something amazing!',
        });
        navigate('/learn');
      }
    }
  };

  const goToPrevLesson = () => {
    if (currentLessonIndex > 0) {
      const prevLesson = chapter.lessons[currentLessonIndex - 1];
      navigate(`/chapter/${chapterId}?lesson=${prevLesson.id}`);
    }
  };

  if (!chapter || !currentLesson) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-muted-foreground mb-4">Chapter not found</p>
          <Button onClick={() => navigate('/learn')}>Back to Learning</Button>
        </div>
      </div>
    );
  }

  const isCompleted = completedLessons[currentLessonId];

  return (
    <div className="min-h-screen bg-gradient-hero">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-md border-b border-border/50 shadow-soft">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              onClick={() => navigate('/learn')}
              className="hover:bg-muted/50 transition-smooth"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              All Chapters
            </Button>

            <div className="flex items-center gap-3">
              <div className="text-3xl">{chapter.icon}</div>
              <div className="hidden sm:block">
                <p className="text-sm text-muted-foreground">Chapter {chapter.id}</p>
                <p className="font-semibold">{chapter.title}</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Lesson Navigation */}
          <Card className="p-4 mb-6 bg-gradient-card shadow-soft border-0">
            <div className="flex items-center gap-2 overflow-x-auto pb-2">
              {chapter.lessons.map((lesson, index) => (
                <button
                  key={lesson.id}
                  onClick={() => navigate(`/chapter/${chapterId}?lesson=${lesson.id}`)}
                  className={`flex-shrink-0 px-4 py-2 rounded-lg transition-smooth ${
                    lesson.id === currentLessonId
                      ? 'bg-primary text-primary-foreground'
                      : completedLessons[lesson.id]
                      ? 'bg-success/10 text-success-foreground hover:bg-success/20'
                      : 'bg-muted/50 hover:bg-muted'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {completedLessons[lesson.id] && (
                      <CheckCircle2 className="w-4 h-4" />
                    )}
                    <span className="font-medium">Lesson {index + 1}</span>
                  </div>
                </button>
              ))}
            </div>
          </Card>

          {/* Lesson Content */}
          <Card className="p-8 bg-background shadow-medium border-0">
            {/* Lesson Header */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <Badge variant="secondary" className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4" />
                  Lesson {currentLessonIndex + 1} of {chapter.lessons.length}
                </Badge>
                {isCompleted && (
                  <Badge variant="default" className="flex items-center gap-2 bg-success hover:bg-success">
                    <CheckCircle2 className="w-4 h-4" />
                    Completed
                  </Badge>
                )}
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold mb-3">{currentLesson.title}</h1>
            </div>

            {/* Lesson Content */}
            <div className="prose prose-slate max-w-none mb-8">
              <div className="text-lg leading-relaxed space-y-4 text-foreground">
                {currentLesson.content.split('\n\n').map((paragraph, index) => {
                  if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                    return (
                      <h3 key={index} className="text-xl font-semibold mt-6 mb-3">
                        {paragraph.replace(/\*\*/g, '')}
                      </h3>
                    );
                  } else if (paragraph.startsWith('•')) {
                    return (
                      <ul key={index} className="space-y-2 ml-4">
                        {paragraph.split('\n').map((item, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-primary mt-1.5">•</span>
                            <span>{item.substring(2)}</span>
                          </li>
                        ))}
                      </ul>
                    );
                  } else if (paragraph.includes('`') && !paragraph.includes('```')) {
                    // Inline code
                    const parts = paragraph.split(/(`[^`]+`)/g);
                    return (
                      <p key={index}>
                        {parts.map((part, i) =>
                          part.startsWith('`') && part.endsWith('`') ? (
                            <code
                              key={i}
                              className="px-2 py-1 bg-code-bg rounded text-sm font-mono text-primary"
                            >
                              {part.slice(1, -1)}
                            </code>
                          ) : (
                            <span key={i}>{part}</span>
                          )
                        )}
                      </p>
                    );
                  } else {
                    return <p key={index}>{paragraph}</p>;
                  }
                })}
              </div>
            </div>

            {/* Code Example */}
            {currentLesson.codeExample && (
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <Code className="w-5 h-5 text-primary" />
                  <h3 className="text-xl font-semibold">Code Example</h3>
                </div>
                <CodeBlock code={currentLesson.codeExample.code} />
                {currentLesson.codeExample.explanation && (
                  <Card className="mt-4 p-4 bg-primary/5 border-primary/20">
                    <p className="text-sm leading-relaxed">
                      <span className="font-semibold text-primary">💡 Tip:</span>{' '}
                      {currentLesson.codeExample.explanation}
                    </p>
                  </Card>
                )}
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-border">
              <Button
                variant="outline"
                onClick={goToPrevLesson}
                disabled={currentLessonIndex === 0}
                className="flex-1 transition-smooth"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Previous Lesson
              </Button>

              {!isCompleted && (
                <Button
                  onClick={handleComplete}
                  className="flex-1 bg-success hover:bg-success/90 text-success-foreground transition-smooth"
                >
                  <CheckCircle2 className="mr-2 h-4 w-4" />
                  Mark as Complete
                </Button>
              )}

              <Button
                onClick={goToNextLesson}
                className="flex-1 bg-primary hover:bg-primary/90 transition-smooth"
              >
                {currentLessonIndex === chapter.lessons.length - 1
                  ? 'Next Chapter'
                  : 'Next Lesson'}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default ChapterPage;