import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SUBJECTS, GRADES, Subject, Grade } from "@/types/quiz";
import { ArrowLeft, Users } from "lucide-react";

interface PlayerCountSelectorProps {
  grade: Grade;
  subject: Subject;
  onSelectPlayerCount: (count: number) => void;
  onBack: () => void;
}

export function PlayerCountSelector({ grade, subject, onSelectPlayerCount, onBack }: PlayerCountSelectorProps) {
  const currentGrade = GRADES.find(g => g.number === grade);
  const currentSubject = SUBJECTS.find(s => s.key === subject);

  const playerOptions = [
    { count: 2, icon: "👫", description: "Duelo entre amigos" },
    { count: 3, icon: "👨‍👩‍👦", description: "Trio de conhecimento" },
    { count: 4, icon: "👨‍👩‍👧‍👦", description: "Quarteto dos sabichões" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-primary/5 p-4 flex items-center justify-center">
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
            Modo Competição 🏆
          </h1>
          <p className="text-lg text-muted-foreground mb-2">
            {currentSubject?.name} - {currentGrade?.name}
          </p>
          <p className="text-xl text-muted-foreground">
            Quantos jogadores vão competir?
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {playerOptions.map((option, index) => (
            <Card 
              key={option.count}
              className="group hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer border-2 border-primary/20 hover:border-primary/40"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6 text-center">
                <div className="text-6xl mb-4 transform group-hover:scale-110 group-hover:bounce transition-transform">
                  {option.icon}
                </div>
                <h3 className="text-2xl font-bold text-primary mb-2">
                  {option.count} Jogadores
                </h3>
                <p className="text-sm text-muted-foreground mb-6">
                  {option.description}
                </p>
                <Button 
                  variant="hero"
                  className="w-full font-semibold"
                  onClick={() => onSelectPlayerCount(option.count)}
                >
                  <Users className="mr-2" size={16} />
                  Escolher {option.count} Jogadores
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8">
          <p className="text-sm text-muted-foreground">
            🎲 O sistema fará um sorteio para decidir a ordem dos jogadores!
          </p>
        </div>
      </div>
    </div>
  );
}