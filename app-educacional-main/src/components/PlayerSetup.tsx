import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SUBJECTS, GRADES, Subject, Grade, Player } from "@/types/quiz";
import { ArrowLeft, Shuffle, UserPlus } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface PlayerSetupProps {
  grade: Grade;
  subject: Subject;
  playerCount: number;
  onStartGame: (players: Player[]) => void;
  onBack: () => void;
}

export function PlayerSetup({ grade, subject, playerCount, onStartGame, onBack }: PlayerSetupProps) {
  const [playerNames, setPlayerNames] = useState<string[]>(Array(playerCount).fill(""));
  const [isShuffling, setIsShuffling] = useState(false);

  const currentGrade = GRADES.find(g => g.number === grade);
  const currentSubject = SUBJECTS.find(s => s.key === subject);

  const handleNameChange = (index: number, name: string) => {
    const newNames = [...playerNames];
    newNames[index] = name.slice(0, 20); // Limit to 20 characters
    setPlayerNames(newNames);
  };

  const shuffleAndStartGame = () => {
    // Validate all names are filled
    const filledNames = playerNames.filter(name => name.trim().length > 0);
    if (filledNames.length !== playerCount) {
      toast({
        title: "Ops! 😅",
        description: "Todos os jogadores precisam ter um nome!",
        variant: "destructive",
      });
      return;
    }

    // Check for duplicate names
    const uniqueNames = new Set(filledNames.map(name => name.trim().toLowerCase()));
    if (uniqueNames.size !== filledNames.length) {
      toast({
        title: "Nomes duplicados! 🤔",
        description: "Cada jogador precisa ter um nome único!",
        variant: "destructive",
      });
      return;
    }

    setIsShuffling(true);
    
    // Simulate shuffling animation
    setTimeout(() => {
      // Create players array and shuffle order
      const players: Player[] = playerNames.map((name, index) => ({
        id: `player-${index}`,
        name: name.trim(),
        score: 0,
        order: index,
      }));

      // Shuffle the order
      for (let i = players.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const temp = players[i].order;
        players[i].order = players[j].order;
        players[j].order = temp;
      }

      // Sort by new order
      players.sort((a, b) => a.order - b.order);

      setIsShuffling(false);
      
      toast({
        title: "Ordem definida! 🎲",
        description: `${players[0].name} será o primeiro a jogar!`,
      });

      onStartGame(players);
    }, 2000);
  };

  const playerIcons = ["🦁", "🦉", "🐵", "🐘"];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/5 p-4 flex items-center justify-center">
      <div className="max-w-2xl w-full">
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
            Registrar Jogadores
          </h1>
          <p className="text-lg text-muted-foreground mb-2">
            {playerCount} jogadores - {currentSubject?.name} - {currentGrade?.name}
          </p>
          <p className="text-muted-foreground">
            Digite o nome de cada jogador para começar a competição!
          </p>
        </div>

        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="space-y-4">
              {Array(playerCount).fill(0).map((_, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="text-3xl">
                    {playerIcons[index]}
                  </div>
                  <div className="flex-1">
                    <Label htmlFor={`player-${index}`} className="text-sm font-medium">
                      Jogador {index + 1}
                    </Label>
                    <Input
                      id={`player-${index}`}
                      placeholder={`Digite o nome do jogador ${index + 1}...`}
                      value={playerNames[index]}
                      onChange={(e) => handleNameChange(index, e.target.value)}
                      className="mt-1"
                      maxLength={20}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="text-center">
          <Button
            onClick={shuffleAndStartGame}
            variant="hero"
            size="lg"
            className="px-8 py-4 text-lg font-bold"
            disabled={isShuffling || playerNames.some(name => !name.trim())}
          >
            {isShuffling ? (
              <>
                <Shuffle className="mr-2 animate-spin" size={20} />
                Sorteando ordem...
              </>
            ) : (
              <>
                <Shuffle className="mr-2" size={20} />
                Sortear Ordem e Começar!
              </>
            )}
          </Button>
        </div>

        {isShuffling && (
          <div className="text-center mt-4 animate-bounce">
            <p className="text-sm text-muted-foreground">
              🎲 Definindo a ordem dos jogadores...
            </p>
          </div>
        )}

        <div className="text-center mt-8">
          <p className="text-sm text-muted-foreground">
            💡 Dica: Use nomes únicos para cada jogador!
          </p>
        </div>
      </div>
    </div>
  );
}