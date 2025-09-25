import { useState } from "react";
import { GameState, Grade, Subject, GameMode, Player } from "@/types/quiz";
import { GradeSelector } from "@/components/GradeSelector";
import { SubjectSelector } from "@/components/SubjectSelector";
import { ModeSelector } from "@/components/ModeSelector";
import { PlayerCountSelector } from "@/components/PlayerCountSelector";
import { PlayerSetup } from "@/components/PlayerSetup";
import { QuestionLimitSelector } from "@/components/QuestionLimitSelector";
import { QuizGame } from "@/components/QuizGame";
import { CompetitionQuizGame } from "@/components/CompetitionQuizGame";

const Index = () => {
  const [gameState, setGameState] = useState<GameState>({
    currentQuestionIndex: 0,
    score: 0,
    questions: [],
    isGameActive: false,
  });
  const [competitionPlayers, setCompetitionPlayers] = useState<Player[]>([]);

  const handleSelectGrade = (grade: Grade) => {
    setGameState({
      ...gameState,
      grade,
    });
  };

  const handleSelectSubject = (subject: Subject) => {
    setGameState({
      ...gameState,
      subject,
    });
  };

  const handleSelectMode = (mode: GameMode) => {
    setGameState({
      ...gameState,
      mode,
    });
  };

  const handleSelectPlayerCount = (count: number) => {
    setGameState({
      ...gameState,
      playerCount: count,
    });
  };

  const handleSelectQuestionLimit = (limit: number) => {
    setGameState({
      ...gameState,
      questionLimit: limit,
      isGameActive: gameState.mode === 'practice',
    });
  };

  const handleStartCompetition = (players: Player[]) => {
    setCompetitionPlayers(players);
    setGameState({
      ...gameState,
      isGameActive: true,
    });
  };

  const handleBackToGrades = () => {
    setGameState({
      currentQuestionIndex: 0,
      score: 0,
      questions: [],
      isGameActive: false,
    });
    setCompetitionPlayers([]);
  };

  const handleBackToSubjects = () => {
    setGameState({
      ...gameState,
      subject: undefined,
      mode: undefined,
      playerCount: undefined,
      questionLimit: undefined,
      isGameActive: false,
    });
    setCompetitionPlayers([]);
  };

  const handleBackToModes = () => {
    setGameState({
      ...gameState,
      mode: undefined,
      playerCount: undefined,
      questionLimit: undefined,
      isGameActive: false,
    });
    setCompetitionPlayers([]);
  };

  const handleBackToPlayerCount = () => {
    setGameState({
      ...gameState,
      playerCount: undefined,
      questionLimit: undefined,
      isGameActive: false,
    });
    setCompetitionPlayers([]);
  };

  const handleBackToQuestionLimit = () => {
    setGameState({
      ...gameState,
      questionLimit: undefined,
      isGameActive: false,
    });
    setCompetitionPlayers([]);
  };

  const handleRestartGame = () => {
    if (gameState.grade && gameState.subject && gameState.mode) {
      if (gameState.mode === 'competition') {
        setGameState({
          ...gameState,
          currentQuestionIndex: 0,
          score: 0,
          questions: [],
          isGameActive: false,
          playerCount: undefined,
          questionLimit: undefined,
        });
        setCompetitionPlayers([]);
      } else {
        setGameState({
          ...gameState,
          currentQuestionIndex: 0,
          score: 0,
          questions: [],
          questionLimit: undefined,
          isGameActive: false,
        });
      }
    }
  };

  // Render based on current state
  if (!gameState.grade) {
    return <GradeSelector onSelectGrade={handleSelectGrade} />;
  }

  if (!gameState.subject) {
    return (
      <SubjectSelector
        grade={gameState.grade}
        onSelectSubject={handleSelectSubject}
        onBack={handleBackToGrades}
      />
    );
  }

  if (!gameState.mode) {
    return (
      <ModeSelector
        grade={gameState.grade}
        subject={gameState.subject}
        onSelectMode={handleSelectMode}
        onBack={handleBackToSubjects}
      />
    );
  }

  // Competition mode flow
  if (gameState.mode === 'competition') {
    if (!gameState.playerCount) {
      return (
        <PlayerCountSelector
          grade={gameState.grade}
          subject={gameState.subject}
          onSelectPlayerCount={handleSelectPlayerCount}
          onBack={handleBackToModes}
        />
      );
    }

    if (!gameState.questionLimit) {
      return (
        <QuestionLimitSelector
          onSelect={handleSelectQuestionLimit}
          onBack={handleBackToPlayerCount}
        />
      );
    }

    if (!gameState.isGameActive) {
      return (
        <PlayerSetup
          grade={gameState.grade}
          subject={gameState.subject}
          playerCount={gameState.playerCount}
          onStartGame={handleStartCompetition}
          onBack={handleBackToQuestionLimit}
        />
      );
    }

    return (
      <CompetitionQuizGame
        grade={gameState.grade}
        subject={gameState.subject}
        players={competitionPlayers}
        questionLimit={gameState.questionLimit}
        onBack={handleBackToQuestionLimit}
        onRestart={handleRestartGame}
        onHome={handleBackToGrades}
      />
    );
  }

  // Practice mode
  if (gameState.mode === 'practice') {
    if (!gameState.questionLimit) {
      return (
        <QuestionLimitSelector
          onSelect={handleSelectQuestionLimit}
          onBack={handleBackToModes}
        />
      );
    }

    if (gameState.isGameActive) {
      return (
        <QuizGame
          grade={gameState.grade}
          subject={gameState.subject}
          questionLimit={gameState.questionLimit}
          onBack={handleBackToQuestionLimit}
          onRestart={handleRestartGame}
          onHome={handleBackToGrades}
        />
      );
    }
  }

  return null;
};

export default Index;