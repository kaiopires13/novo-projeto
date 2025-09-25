import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SUBJECTS, GRADES, Subject, Grade } from "@/types/quiz";
import { ArrowLeft } from "lucide-react";

interface SubjectSelectorProps {
  grade: Grade;
  onSelectSubject: (subject: Subject) => void;
  onBack: () => void;
}

export function SubjectSelector({ grade, onSelectSubject, onBack }: SubjectSelectorProps) {
  const currentGrade = GRADES.find(g => g.number === grade);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/5 p-4 flex items-center justify-center">
      <div className="max-w-4xl w-full">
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
          <h1 className="text-4xl font-bold text-primary mb-2">
            {currentGrade?.name} 🎓
          </h1>
          <p className="text-xl text-muted-foreground mb-2">
            Agora escolha sua matéria favorita:
          </p>
          <p className="text-lg text-muted-foreground">
            Cada matéria tem uma aventura diferente esperando por você!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {SUBJECTS.map((subject, index) => (
            <Card 
              key={subject.key}
              className="group hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer border-2 border-primary/20 hover:border-primary/40 overflow-hidden"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6 text-center relative">
                <div className={`absolute inset-0 bg-gradient-to-br opacity-10 group-hover:opacity-20 transition-opacity ${
                  subject.key === 'math' ? 'from-math to-math/50' :
                  subject.key === 'portuguese' ? 'from-portuguese to-portuguese/50' :
                  subject.key === 'science' ? 'from-science to-science/50' :
                  subject.key === 'history' ? 'from-history to-history/50' :
                  'from-geography to-geography/50'
                }`} />
                
                <div className="relative z-10">
                  <div className="text-6xl mb-4 transform group-hover:scale-110 group-hover:rotate-12 transition-transform">
                    {subject.icon}
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-4">
                    {subject.name}
                  </h3>
                  <Button 
                    variant={subject.key as any}
                    className="w-full font-semibold"
                    onClick={() => onSelectSubject(subject.key)}
                  >
                    Explorar {subject.name}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8">
          <p className="text-sm text-muted-foreground">
            ✨ Cada matéria tem perguntas especiais para o {currentGrade?.name}!
          </p>
        </div>
      </div>
    </div>
  );
}