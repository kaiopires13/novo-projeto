import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { SUBJECTS, GRADES, Subject, Grade, Question } from "@/types/quiz";
import { getRandomQuestions } from "@/data/questions";
import { ArrowLeft, Trophy, RotateCcw, Home, CheckCircle, XCircle } from "lucide-react";
import mathBg from "@/assets/math-bg.png";
import portugueseBg from "@/assets/portuguese-bg.png";
import scienceBg from "@/assets/science-bg.png";
import { toast } from "@/hooks/use-toast";

interface QuizGameProps {
  grade: Grade;
  subject: Subject;
  questionLimit: number;
  onBack: () => void;
  onRestart: () => void;
  onHome: () => void;
}

export function QuizGame({ grade, subject, questionLimit, onBack, onRestart, onHome }: QuizGameProps) {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isGameComplete, setIsGameComplete] = useState(false);
  const [answeredQuestions, setAnsweredQuestions] = useState<number[]>([]);

  const currentGrade = GRADES.find(g => g.number === grade);
  const currentSubject = SUBJECTS.find(s => s.key === subject);
  const currentQuestion = questions[currentQuestionIndex];
  const progress = questions.length > 0 ? ((currentQuestionIndex + 1) / questions.length) * 100 : 0;

  useEffect(() => {
    const gameQuestions = getRandomQuestions(grade, subject, questionLimit);
    setQuestions(gameQuestions);
    
    if (gameQuestions.length === 0) {
      toast({
        title: "Ops! 😅",
        description: "Não encontramos perguntas para esta combinação. Tente outra matéria!",
        variant: "destructive",
      });
    }
  }, [grade, subject, questionLimit]);

  const handleAnswerSelect = (answerIndex: number) => {
    if (selectedAnswer !== null || showResult) return;
    
    setSelectedAnswer(answerIndex);
    setShowResult(true);
    
    const isCorrect = answerIndex === currentQuestion.correctAnswer;
    
    if (isCorrect) {
      setScore(score + 1);
      toast({
        title: "Parabéns! 🎉",
        description: "Resposta correta! Você ganhou um ponto!",
      });
    } else {
      toast({
        title: "Quase lá! 💪",
        description: `A resposta correta era: ${currentQuestion.options[currentQuestion.correctAnswer]}`,
        variant: "destructive",
      });
    }

    setAnsweredQuestions([...answeredQuestions, currentQuestionIndex]);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setIsGameComplete(true);
    }
  };

  const getScoreMessage = () => {
    const percentage = (score / questions.length) * 100;
    if (percentage >= 90) return { message: "Incrível! Você é um gênio!", emoji: "🏆", color: "text-yellow-500" };
    if (percentage >= 70) return { message: "Muito bem! Continue assim!", emoji: "🌟", color: "text-blue-500" };
    if (percentage >= 50) return { message: "Bom trabalho! Você pode melhorar!", emoji: "👍", color: "text-green-500" };
    return { message: "Continue estudando! Você vai conseguir!", emoji: "💪", color: "text-purple-500" };
  };

  const getSubjectBackground = () => {
    switch (subject) {
      case 'math':
        return mathBg;
      case 'portuguese':
        return portugueseBg;
      case 'science':
        return scienceBg;
      default:
        return undefined;
    }
  };

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-destructive/5 p-4 flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="p-8 text-center">
            <div className="text-6xl mb-4">😅</div>
            <h2 className="text-2xl font-bold text-primary mb-4">
              Ops! Nenhuma pergunta encontrada
            </h2>
            <p className="text-muted-foreground mb-6">
              Não encontramos perguntas para {currentSubject?.name} do {currentGrade?.name}.
            </p>
            <Button onClick={onBack} variant="default">
              Tentar Outra Matéria
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (isGameComplete) {
    const scoreInfo = getScoreMessage();
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-accent/5 p-4 flex items-center justify-center">
        <Card className="max-w-2xl w-full">
          <CardContent className="p-8 text-center">
            <div className={`text-8xl mb-6 ${scoreInfo.color}`}>
              {scoreInfo.emoji}
            </div>
            <h2 className="text-3xl font-bold text-primary mb-4">
              Parabéns! Jogo Concluído!
            </h2>
            <p className="text-xl text-muted-foreground mb-6">
              {scoreInfo.message}
            </p>
            
            <div className="bg-muted rounded-lg p-6 mb-8">
              <h3 className="text-2xl font-bold text-primary mb-2">
                Sua Pontuação Final
              </h3>
              <div className="text-4xl font-bold text-accent mb-2">
                {score} / {questions.length}
              </div>
              <div className="text-lg text-muted-foreground">
                {Math.round((score / questions.length) * 100)}% de acertos
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={onRestart}
                variant="default"
                size="lg"
                className="flex-1"
              >
                <RotateCcw className="mr-2" />
                Jogar Novamente
              </Button>
              <Button 
                onClick={onHome}
                variant="secondary"
                size="lg"
                className="flex-1"
              >
                <Home className="mr-2" />
                Voltar ao Início
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div 
      className="min-h-screen p-4 flex items-center justify-center relative overflow-hidden"
      style={{
        background: getSubjectBackground() 
          ? `linear-gradient(135deg, rgba(255,255,255,0.9), rgba(255,255,255,0.7)), url(${getSubjectBackground()})`
          : `linear-gradient(135deg, hsl(var(--background)), hsl(var(--${subject})/10%))`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="max-w-4xl w-full">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <Button
            variant="ghost"
            onClick={onBack}
            className="flex items-center gap-2"
          >
            <ArrowLeft size={16} />
            Voltar
          </Button>
          
          <div className="flex items-center gap-4">
            <Badge variant="secondary" className="text-lg px-4 py-2">
              {currentSubject?.icon} {currentSubject?.name}
            </Badge>
            <Badge variant="outline" className="text-lg px-4 py-2">
              <Trophy className="mr-1 w-4 h-4" />
              {score} pontos
            </Badge>
          </div>
        </div>

        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-muted-foreground">
              Pergunta {currentQuestionIndex + 1} de {questions.length}
            </span>
            <span className="text-sm font-medium text-muted-foreground">
              {Math.round(progress)}%
            </span>
          </div>
          <Progress value={progress} className="h-3" />
        </div>

        {/* Question Card */}
        <Card className="mb-8 pulse-question shadow-xl border-2 border-primary/20">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-primary mb-8 text-center leading-relaxed">
              {currentQuestion.question}
            </h2>
            
            {currentQuestion.image && (
              <div className="mb-6 flex justify-center">
                <img 
                  src={currentQuestion.image} 
                  alt="Imagem da pergunta" 
                  className="max-w-full h-auto rounded-lg shadow-md max-h-80 object-contain"
                />
              </div>
            )}
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentQuestion.options.map((option, index) => {
                const isSelected = selectedAnswer === index;
                const isCorrect = index === currentQuestion.correctAnswer;
                const showCorrect = showResult && isCorrect;
                const showIncorrect = showResult && isSelected && !isCorrect;
                
                return (
                  <Button
                    key={index}
                    variant={showCorrect ? "science" : showIncorrect ? "destructive" : "outline"}
                    size="lg"
                    className={`p-6 h-auto text-left justify-start relative transition-all duration-300 ${
                      !showResult ? "hover:scale-105" : ""
                    } ${isSelected && !showResult ? "ring-2 ring-primary" : ""}`}
                    onClick={() => handleAnswerSelect(index)}
                    disabled={showResult}
                  >
                    <div className="flex items-center w-full">
                      <span className="mr-3 font-bold text-lg">
                        {String.fromCharCode(65 + index)})
                      </span>
                      <span className="flex-1 text-base">{option}</span>
                      {showCorrect && (
                        <CheckCircle className="ml-2 text-green-600" size={20} />
                      )}
                      {showIncorrect && (
                        <XCircle className="ml-2 text-red-600" size={20} />
                      )}
                    </div>
                  </Button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Next Button */}
        {showResult && (
          <div className="text-center animate-bounce-in">
            <Button
              onClick={handleNextQuestion}
              size="lg"
              variant="hero"
              className="px-8 py-4 text-lg font-bold"
            >
              {currentQuestionIndex < questions.length - 1 ? "Próxima Pergunta" : "Ver Resultado Final"}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}