import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { SUBJECTS, GRADES, Subject, Grade, Question, Player, CompetitionState } from "@/types/quiz";
import { getRandomQuestions } from "@/data/questions";
import { ArrowLeft, Trophy, RotateCcw, Home, CheckCircle, XCircle, Crown, Users } from "lucide-react";
import mathBg from "@/assets/math-bg.png";
import portugueseBg from "@/assets/portuguese-bg.png";
import scienceBg from "@/assets/science-bg.png";
import { toast } from "@/hooks/use-toast";

interface CompetitionQuizGameProps {
  grade: Grade;
  subject: Subject;
  players: Player[];
  questionLimit: number;
  onBack: () => void;
  onRestart: () => void;
  onHome: () => void;
}

export function CompetitionQuizGame({ grade, subject, players: initialPlayers, questionLimit, onBack, onRestart, onHome }: CompetitionQuizGameProps) {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isGameComplete, setIsGameComplete] = useState(false);
  const [competition, setCompetition] = useState<CompetitionState>({
    players: [...initialPlayers],
    currentPlayerIndex: 0,
    isWaitingForAnswer: false,
    hasAnsweredCorrectly: false,
    gamePhase: 'playing',
    tiebreakPlayers: [],
  });

  const currentGrade = GRADES.find(g => g.number === grade);
  const currentSubject = SUBJECTS.find(s => s.key === subject);
  const currentQuestion = questions[currentQuestionIndex];
  const currentPlayer = competition.gamePhase === 'tiebreaker' 
    ? competition.tiebreakPlayers[competition.currentPlayerIndex]
    : competition.players[competition.currentPlayerIndex];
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
      if (competition.gamePhase === 'tiebreaker') {
        // Update tiebreaker player score
        const updatedTiebreakPlayers = [...competition.tiebreakPlayers];
        const playerIndex = updatedTiebreakPlayers.findIndex(p => p.id === currentPlayer.id);
        updatedTiebreakPlayers[playerIndex].tiebreakScore = (updatedTiebreakPlayers[playerIndex].tiebreakScore || 0) + 1;
        
        setCompetition({
          ...competition,
          tiebreakPlayers: updatedTiebreakPlayers,
          hasAnsweredCorrectly: true,
        });
      } else {
        // Update regular player score
        const updatedPlayers = [...competition.players];
        const playerIndex = updatedPlayers.findIndex(p => p.id === currentPlayer.id);
        updatedPlayers[playerIndex].score += 1;
        
        setCompetition({
          ...competition,
          players: updatedPlayers,
          hasAnsweredCorrectly: true,
        });
      }
      
      toast({
        title: `Parabéns ${currentPlayer.name}! 🎉`,
        description: "Resposta correta! Você ganhou um ponto!",
      });
    } else {
      toast({
        title: `Quase lá, ${currentPlayer.name}! 💪`,
        description: `A resposta correta era: ${currentQuestion.options[currentQuestion.correctAnswer]}`,
        variant: "destructive",
      });
      
      setCompetition({
        ...competition,
        hasAnsweredCorrectly: false,
      });
    }
  };

  const moveToNextPlayer = () => {
    const nextPlayerIndex = (competition.currentPlayerIndex + 1) % competition.players.length;
    
    setCompetition({
      ...competition,
      currentPlayerIndex: nextPlayerIndex,
      hasAnsweredCorrectly: false,
    });
  };

  const handleNextQuestion = () => {
    // Always move to next player after a turn (whether correct or incorrect)
    const nextPlayerIndex = competition.gamePhase === 'tiebreaker' 
      ? (competition.currentPlayerIndex + 1) % competition.tiebreakPlayers.length
      : (competition.currentPlayerIndex + 1) % competition.players.length;
    
    if (currentQuestionIndex < questions.length - 1) {
      // Move to next question
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowResult(false);
      
      setCompetition({
        ...competition,
        currentPlayerIndex: nextPlayerIndex,
        hasAnsweredCorrectly: false,
      });
    } else {
      // Game finished, check for ties
      if (competition.gamePhase === 'tiebreaker') {
        // Tiebreaker finished, determine final winner
        setIsGameComplete(true);
      } else {
        checkForWinnerOrTie();
      }
    }
  };

  const checkForWinnerOrTie = () => {
    const playersToCheck = competition.gamePhase === 'tiebreaker' 
      ? competition.tiebreakPlayers 
      : competition.players;
      
    const maxScore = Math.max(...playersToCheck.map(p => p.score));
    const winners = playersToCheck.filter(p => p.score === maxScore);
    
    if (winners.length > 1 && competition.gamePhase !== 'tiebreaker') {
      // Start tiebreaker round
      const tiebreakQuestion = getRandomQuestions(grade, subject, 1);
      
      // Keep original scores for tiebreaker players, add tiebreakScore property
      const tiebreakPlayers = winners.map(player => ({ 
        ...player, 
        tiebreakScore: 0 
      }));
      
      setCompetition({
        ...competition,
        gamePhase: 'tiebreaker',
        tiebreakPlayers: tiebreakPlayers,
        currentPlayerIndex: 0,
      });
      
      setQuestions(tiebreakQuestion);
      setCurrentQuestionIndex(0);
      setSelectedAnswer(null);
      setShowResult(false);
      
      toast({
        title: "Empate! 🤝",
        description: `${winners.map(w => w.name).join(" e ")} vão para o desempate!`,
      });
      
      return;
    }
    
    setIsGameComplete(true);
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

  const getPlayerIcon = (index: number) => {
    const icons = ["🦁", "🦉", "🐵", "🐘"];
    return icons[index] || "🎮";
  };

  const getWinner = () => {
    if (competition.gamePhase === 'tiebreaker') {
      const maxTiebreakScore = Math.max(...competition.tiebreakPlayers.map(p => (p.tiebreakScore || 0)));
      return competition.tiebreakPlayers.find(p => (p.tiebreakScore || 0) === maxTiebreakScore);
    } else {
      const maxScore = Math.max(...competition.players.map(p => p.score));
      return competition.players.find(p => p.score === maxScore);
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
    const winner = getWinner();
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-accent/5 p-4 flex items-center justify-center">
        <Card className="max-w-3xl w-full">
          <CardContent className="p-8 text-center">
            <div className="text-8xl mb-6 text-yellow-500">
              🏆
            </div>
            <h2 className="text-4xl font-bold text-primary mb-4">
              {winner?.name} é o Campeão!
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Parabéns pela incrível performance na competição de {currentSubject?.name}!
            </p>
            
            {/* Ranking */}
            <div className="bg-muted rounded-lg p-6 mb-8">
              <h3 className="text-2xl font-bold text-primary mb-6">
                Ranking Final
              </h3>
              <div className="space-y-4">
                {[...competition.players]
                  .sort((a, b) => b.score - a.score)
                  .map((player, index) => (
                    <div 
                      key={player.id}
                      className={`flex items-center justify-between p-4 rounded-lg ${
                        index === 0 ? 'bg-yellow-100 border-2 border-yellow-300' : 'bg-background'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">
                          {index === 0 ? "👑" : 
                           index === 1 ? "🥈" : 
                           index === 2 ? "🥉" : "🎖️"}
                        </span>
                        <span className="text-2xl">
                          {getPlayerIcon(competition.players.findIndex(p => p.id === player.id))}
                        </span>
                        <div>
                          <div className="font-bold text-lg">{player.name}</div>
                          <div className="text-sm text-muted-foreground">
                            {index + 1}º lugar
                          </div>
                        </div>
                      </div>
                      <div className="text-2xl font-bold text-primary">
                        {player.score + (player.tiebreakScore || 0)} pontos
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={onRestart}
                variant="hero"
                size="lg"
                className="flex-1"
              >
                <RotateCcw className="mr-2" />
                Nova Competição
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

  const playersToShow = competition.gamePhase === 'tiebreaker' ? competition.tiebreakPlayers : competition.players;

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
      <div className="max-w-6xl w-full">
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
            {competition.gamePhase === 'tiebreaker' && (
              <Badge variant="destructive" className="text-lg px-4 py-2">
                🔥 DESEMPATE
              </Badge>
            )}
          </div>
        </div>

        {/* Players Score Board */}
        <Card className="mb-6 border-2 border-primary/20">
          <CardContent className="p-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {playersToShow.map((player, index) => (
                <div 
                  key={player.id}
                  className={`text-center p-3 rounded-lg transition-all ${
                    currentPlayer?.id === player.id 
                      ? 'bg-primary/10 border-2 border-primary scale-105' 
                      : 'bg-muted/50'
                  }`}
                >
                  <div className="text-2xl mb-1">
                    {getPlayerIcon(competition.players.findIndex(p => p.id === player.id))}
                  </div>
                  <div className="font-bold text-sm truncate">{player.name}</div>
                  <div className="text-lg font-bold text-primary">{player.score}</div>
                  {currentPlayer?.id === player.id && (
                    <div className="text-xs text-primary font-bold mt-1">
                      SUA VEZ!
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Progress */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-muted-foreground">
              Pergunta {currentQuestionIndex + 1} de {questions.length}
              {competition.gamePhase === 'tiebreaker' && " (Desempate)"}
            </span>
            <span className="text-sm font-medium text-primary font-bold">
              Vez de {currentPlayer?.name}
            </span>
          </div>
          <Progress value={progress} className="h-3" />
        </div>

        {/* Question Card */}
        <Card className="mb-8 pulse-question shadow-xl border-2 border-primary/20">
          <CardContent className="p-8">
            <div className="text-center mb-6">
              <Badge variant="outline" className="text-base px-4 py-2 mb-4">
                <Users className="mr-2" size={16} />
                {currentPlayer?.name} está respondendo
              </Badge>
            </div>
            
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