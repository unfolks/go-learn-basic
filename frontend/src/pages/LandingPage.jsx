import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { goContent } from '@/data/goContent';
import { ChevronRight, Code2, Zap, Trophy, Sparkles } from 'lucide-react';

export const LandingPage = () => {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem('goLearningProgress');
    if (saved) {
      const parsed = JSON.parse(saved);
      const completed = Object.values(parsed).filter(Boolean).length;
      const total = goContent.chapters.reduce((acc, ch) => acc + ch.lessons.length, 0);
      setProgress(Math.round((completed / total) * 100));
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-hero">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="container mx-auto px-4 py-20 sm:py-32">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <Badge className="mb-6 bg-primary/10 text-primary hover:bg-primary/20 border-0 px-4 py-2 text-sm font-medium">
              <Sparkles className="w-4 h-4 mr-2" />
              Interactive Learning Platform
            </Badge>

            {/* Main Heading */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Learn <span className="text-gradient-primary">Go Programming</span>
              <br />The Fun Way
            </h1>

            {/* Subheading */}
            <p className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              Master Go from scratch with interactive lessons, real code examples, and hands-on practice.
              Perfect for beginners!
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                onClick={() => navigate('/learn')}
                className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-large transition-smooth group px-8 py-6 text-lg"
              >
                {progress > 0 ? 'Continue Learning' : 'Start Learning'}
                <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-smooth" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => window.open('https://go.dev/doc/', '_blank')}
                className="border-2 hover:bg-muted/50 px-8 py-6 text-lg transition-smooth"
              >
                <Code2 className="mr-2 h-5 w-5" />
                Go Documentation
              </Button>
            </div>

            {/* Progress indicator if learning started */}
            {progress > 0 && (
              <div className="mt-12 max-w-md mx-auto">
                <div className="flex items-center justify-between mb-2 text-sm text-muted-foreground">
                  <span>Your Progress</span>
                  <span className="font-semibold text-primary">{progress}%</span>
                </div>
                <div className="h-3 bg-muted rounded-full overflow-hidden shadow-soft">
                  <div
                    className="h-full bg-gradient-primary transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background/50 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16">
            Why Learn with Us?
          </h2>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="p-8 bg-gradient-card shadow-medium hover:shadow-large transition-smooth border-0">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <Code2 className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Interactive Code</h3>
              <p className="text-muted-foreground leading-relaxed">
                Learn by doing! Every lesson includes live code examples you can read and understand.
              </p>
            </Card>

            <Card className="p-8 bg-gradient-card shadow-medium hover:shadow-large transition-smooth border-0">
              <div className="w-14 h-14 bg-secondary/20 rounded-xl flex items-center justify-center mb-6">
                <Zap className="w-7 h-7 text-secondary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Beginner Friendly</h3>
              <p className="text-muted-foreground leading-relaxed">
                No prior programming experience needed. We explain everything in simple terms.
              </p>
            </Card>

            <Card className="p-8 bg-gradient-card shadow-medium hover:shadow-large transition-smooth border-0">
              <div className="w-14 h-14 bg-accent/20 rounded-xl flex items-center justify-center mb-6">
                <Trophy className="w-7 h-7 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Track Progress</h3>
              <p className="text-muted-foreground leading-relaxed">
                See your learning journey. Track completed lessons and celebrate milestones.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Chapters Preview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
            What You'll Learn
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            {goContent.chapters.length} comprehensive chapters covering everything from basics to advanced concepts.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {goContent.chapters.slice(0, 6).map((chapter) => (
              <Card
                key={chapter.id}
                className="p-6 bg-gradient-card shadow-soft hover:shadow-medium transition-smooth cursor-pointer group border-0"
                onClick={() => navigate('/learn')}
              >
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{chapter.icon}</div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-2 group-hover:text-primary transition-smooth">
                      {chapter.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {chapter.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate('/learn')}
              className="border-2 transition-smooth"
            >
              View All Chapters
              <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-background/80 backdrop-blur-sm py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-3">Ready to Start?</h3>
            <p className="text-muted-foreground mb-6">
              Join thousands of learners mastering Go programming.
            </p>
            <Button
              size="lg"
              onClick={() => navigate('/learn')}
              className="bg-primary hover:bg-primary/90 transition-smooth"
            >
              Begin Your Journey
              <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
          </div>

          <div className="mt-12 pt-8 border-t border-border/50">
            <p className="text-sm text-muted-foreground">
              Built with ❤️ for Go learners everywhere
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;