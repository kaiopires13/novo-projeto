import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SUBJECTS, GRADES, Subject, Grade, GameMode } from "@/types/quiz";
import { ArrowLeft, Trophy, BookOpen } from "lucide-react";

interface ModeSelectorProps {
  grade: Grade;
  subject: Subject;
  onSelectMode: (mode: GameMode) => void;
  onBack: () => void;
}

export function ModeSelector({ grade, subject, onSelectMode, onBack }: ModeSelectorProps) {
  const currentGrade = GRADES.find(g => g.number === grade);
  const currentSubject = SUBJECTS.find(s => s.key === subject);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-accent/5 p-4 flex items-center justify-center">
      <div className="max-w-3xl w-full">
        <div className="mb-6">
          <Button
            variant="ghost"
            onClick={onBack}
            className="flex items-center gap-2 hover:bg-primary/10"
          >
            <ArrowLeft size={16} />
            Voltar
          </Button>
        </div>

        <div className="text-center mb-8 animate-bounce-in">
          <div className="text-5xl mb-4">
            {currentSubject?.icon}
          </div>
          <h1 className="text-3xl font-bold text-primary mb-2">
            {currentSubject?.name} - {currentGrade?.name}
          </h1>
          <p className="text-xl text-muted-foreground mb-2">
            Como você quer jogar hoje?
          </p>
          <p className="text-lg text-muted-foreground">
            Escolha seu modo de jogo preferido:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          <Card className="group hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer border-2 border-accent/30 hover:border-accent">
            <CardContent className="p-8 text-center">
              <div className="text-6xl mb-6 transform group-hover:scale-110 group-hover:bounce transition-transform">
                <BookOpen className="w-16 h-16 mx-auto text-accent" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">
                Modo Prática
              </h3>
              <p className="text-muted-foreground mb-6">
                Estude no seu próprio ritmo, sem pressa. Perfeito para aprender e revisar o conteúdo!
              </p>
              <Button 
                variant="default"
                size="lg"
                className="w-full font-semibold"
                onClick={() => onSelectMode('practice')}
              >
                Começar Prática
              </Button>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer border-2 border-primary/30 hover:border-primary relative overflow-hidden">
            <CardContent className="p-8 text-center">
              <div className="text-6xl mb-6 transform group-hover:scale-110 transition-transform">
                <Trophy className="w-16 h-16 mx-auto text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">
                Modo Competição
              </h3>
              <p className="text-muted-foreground mb-6">
                Jogue com até 4 amigos! Veja quem sabe mais e se divirta competindo.
              </p>
              <Button 
                variant="hero"
                size="lg"
                className="w-full font-semibold"
                onClick={() => onSelectMode('competition')}
              >
                Começar Competição
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="text-center mt-8">
          <p className="text-sm text-muted-foreground">
            🎯 No modo prática, você pode aprender sem pressa!
          </p>
        </div>
      </div>
    </div>
  );
}