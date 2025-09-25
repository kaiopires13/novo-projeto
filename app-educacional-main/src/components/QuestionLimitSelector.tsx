import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Clock, Target } from "lucide-react";

interface QuestionLimitSelectorProps {
  onSelect: (limit: number) => void;
  onBack: () => void;
}

const QUESTION_LIMITS = [
  { 
    value: 5, 
    label: '5 Perguntas', 
    description: 'Jogo rápido',
    time: '~3 min',
    icon: '⚡',
    color: 'bg-green-100 hover:bg-green-200 border-green-300'
  },
  { 
    value: 10, 
    label: '10 Perguntas', 
    description: 'Jogo padrão',
    time: '~6 min',
    icon: '🎯',
    color: 'bg-blue-100 hover:bg-blue-200 border-blue-300'
  },
  { 
    value: 15, 
    label: '15 Perguntas', 
    description: 'Jogo completo',
    time: '~9 min',
    icon: '🏆',
    color: 'bg-purple-100 hover:bg-purple-200 border-purple-300'
  },
  { 
    value: 20, 
    label: '20 Perguntas', 
    description: 'Desafio máximo',
    time: '~12 min',
    icon: '🔥',
    color: 'bg-orange-100 hover:bg-orange-200 border-orange-300'
  },
];

export function QuestionLimitSelector({ onSelect, onBack }: QuestionLimitSelectorProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-primary/5 p-4 flex items-center justify-center">
      <div className="max-w-4xl w-full">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button
            variant="ghost"
            onClick={onBack}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar
          </Button>
          
          <Badge variant="secondary" className="text-sm">
            <Target className="w-4 h-4 mr-2" />
            Escolha o Desafio
          </Badge>
        </div>

        {/* Title */}
        <div className="text-center mb-12">
          <div className="text-6xl mb-4">🎮</div>
          <h1 className="text-4xl font-bold text-primary mb-4">
            Quantas Perguntas?
          </h1>
          <p className="text-xl text-muted-foreground">
            Escolha o tamanho do seu desafio
          </p>
        </div>

        {/* Question Limit Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {QUESTION_LIMITS.map((limit) => (
            <Card 
              key={limit.value}
              className={`cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg border-2 ${limit.color}`}
              onClick={() => onSelect(limit.value)}
            >
              <CardHeader className="text-center pb-4">
                <div className="text-4xl mb-2">{limit.icon}</div>
                <CardTitle className="text-xl text-primary">
                  {limit.label}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center pt-0">
                <p className="text-sm font-medium text-muted-foreground mb-2">
                  {limit.description}
                </p>
                <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground">
                  <Clock className="w-3 h-3" />
                  {limit.time}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Info */}
        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground">
            💡 As perguntas são escolhidas aleatoriamente do banco de dados
          </p>
        </div>
      </div>
    </div>
  );
}