import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { GRADES, Grade } from "@/types/quiz";
import heroImage from "@/assets/hero-critters.png";

interface GradeSelectorProps {
  onSelectGrade: (grade: Grade) => void;
}

export function GradeSelector({ onSelectGrade }: GradeSelectorProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-primary/5 p-4 flex items-center justify-center">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-8 animate-bounce-in">
          <img 
            src={heroImage} 
            alt="Quiz Critters mascotes estudando"
            className="w-64 h-40 mx-auto mb-6 rounded-2xl shadow-lg object-cover"
          />
          <h1 className="text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-4">
            Quiz Critters! 🎓
          </h1>
          <p className="text-xl text-muted-foreground mb-2">
            Bem-vindo ao jogo educacional mais divertido!
          </p>
          <p className="text-lg text-muted-foreground">
            Escolha seu ano escolar para começar a aventura:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 max-w-5xl mx-auto">
          {GRADES.map((grade, index) => (
            <Card 
              key={grade.number}
              className="group hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer border-2 border-primary/20 hover:border-primary/40"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6 text-center">
                <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform">
                  {grade.number === 1 ? "🌱" : 
                   grade.number === 2 ? "🌿" : 
                   grade.number === 3 ? "🌳" : 
                   grade.number === 4 ? "🎯" : "🏆"}
                </div>
                <h3 className="text-xl font-bold text-primary mb-2">
                  {grade.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 min-h-[40px]">
                  {grade.description}
                </p>
                <Button 
                  variant="grade"
                  className="w-full text-sm font-semibold"
                  onClick={() => onSelectGrade(grade.number)}
                >
                  Escolher {grade.name}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8">
          <p className="text-sm text-muted-foreground">
            🎮 Clique no seu ano para começar sua jornada educacional!
          </p>
        </div>
      </div>
    </div>
  );
}