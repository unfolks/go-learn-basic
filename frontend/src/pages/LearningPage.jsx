import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { goContent } from '@/data/goContent';
import { ArrowLeft, CheckCircle2, Circle, Lock } from 'lucide-react';

export const LearningPage = () => {
  const navigate = useNavigate();
  const [completedLessons, setCompletedLessons] = useState({});
  const [overallProgress, setOverallProgress] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem('goLearningProgress');
    if (saved) {
      const parsed = JSON.parse(saved);
      setCompletedLessons(parsed);

      const completed = Object.values(parsed).filter(Boolean).length;
      const total = goContent.chapters.reduce((acc, ch) => acc + ch.lessons.length, 0);
      setOverallProgress(Math.round((completed / total) * 100));
    }
  }, []);

  const getChapterProgress = (chapter) => {
    const completed = chapter.lessons.filter(
      (lesson) => completedLessons[lesson.id]
    ).length;
    return Math.round((completed / chapter.lessons.length) * 100);
  };

  const isChapterUnlocked = (chapterIndex) => {
    if (chapterIndex === 0) return true;
    const prevChapter = goContent.chapters[chapterIndex - 1];
    const prevProgress = getChapterProgress(prevChapter);
    return prevProgress >= 70; // Need 70% to unlock next chapter
  };

  return (
    <div className="min-h-screen bg-gradient-hero">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-md border-b border-border/50 shadow-soft">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              onClick={() => navigate('/')}
              className="hover:bg-muted/50 transition-smooth"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>

            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <p className="text-sm text-muted-foreground">Overall Progress</p>
                <p className="text-lg font-bold text-primary">{overallProgress}%</p>
              </div>
              <div className="w-24 h-24 relative">
                <svg className="transform -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="hsl(var(--muted))"
                    strokeWidth="8"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="hsl(var(--primary))"
                    strokeWidth="8"
                    strokeDasharray={`${overallProgress * 2.51} 251`}
                    className="transition-all duration-500"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-lg font-bold text-primary">{overallProgress}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              Your Learning <span className="text-gradient-primary">Journey</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Complete lessons to unlock new chapters and track your progress.
            </p>
          </div>

          {/* Chapters List */}
          <div className="space-y-6">
            {goContent.chapters.map((chapter, index) => {
              const progress = getChapterProgress(chapter);
              const isUnlocked = isChapterUnlocked(index);

              return (
                <Card
                  key={chapter.id}
                  className={`p-6 bg-gradient-card shadow-medium hover:shadow-large transition-smooth border-0 ${
                    !isUnlocked ? 'opacity-60' : ''
                  }`}
                >
                  <div className="flex items-start gap-4">
                    {/* Chapter Icon */}
                    <div className="text-5xl flex-shrink-0">{chapter.icon}</div>

                    {/* Chapter Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h2 className="text-2xl font-bold">{chapter.title}</h2>
                            {!isUnlocked && (
                              <Lock className="w-5 h-5 text-muted-foreground" />
                            )}
                          </div>
                          <p className="text-muted-foreground">{chapter.description}</p>
                        </div>

                        <Badge
                          variant={progress === 100 ? 'default' : 'secondary'}
                          className="flex-shrink-0"
                        >
                          {progress}%
                        </Badge>
                      </div>

                      {/* Progress Bar */}
                      <div className="mb-4">
                        <Progress value={progress} className="h-2" />
                      </div>

                      {/* Lessons */}
                      <div className="space-y-2">
                        {chapter.lessons.map((lesson, lessonIndex) => {
                          const isCompleted = completedLessons[lesson.id];
                          const canAccess = isUnlocked && (lessonIndex === 0 || completedLessons[chapter.lessons[lessonIndex - 1].id]);

                          return (
                            <button
                              key={lesson.id}
                              onClick={() => {
                                if (canAccess) {
                                  navigate(`/chapter/${chapter.id}?lesson=${lesson.id}`);
                                }
                              }}
                              disabled={!canAccess}
                              className={`w-full flex items-center gap-3 p-3 rounded-lg transition-smooth text-left ${
                                canAccess
                                  ? 'hover:bg-muted/50 cursor-pointer'
                                  : 'opacity-50 cursor-not-allowed'
                              }`}
                            >
                              {isCompleted ? (
                                <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0" />
                              ) : canAccess ? (
                                <Circle className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                              ) : (
                                <Lock className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                              )}
                              <span
                                className={`flex-1 ${
                                  isCompleted ? 'text-muted-foreground' : 'font-medium'
                                }`}
                              >
                                {lesson.title}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Completion Message */}
          {overallProgress === 100 && (
            <Card className="mt-8 p-8 bg-gradient-primary text-primary-foreground text-center shadow-large">
              <div className="text-6xl mb-4">🎉</div>
              <h2 className="text-3xl font-bold mb-3">Congratulations!</h2>
              <p className="text-lg opacity-90">
                You've completed all Go basics! You're ready to build real projects.
              </p>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
};

export default LearningPage;