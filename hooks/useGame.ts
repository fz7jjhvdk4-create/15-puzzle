"use client";

import { useState, useCallback, useEffect } from "react";
import { Board, shuffleBoard, moveTile, canMove, isWon } from "@/lib/puzzle";
import { useTimer } from "./useTimer";
import { useHighscores } from "./useHighscores";

export function useGame() {
  const [board, setBoard] = useState<Board>([]);
  const [moves, setMoves] = useState(0);
  const [gameWon, setGameWon] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [isClient, setIsClient] = useState(false);

  const timer = useTimer();
  const highscores = useHighscores();

  useEffect(() => {
    setIsClient(true);
    setBoard(shuffleBoard());
  }, []);

  const handleMove = useCallback(
    (tileIndex: number) => {
      if (gameWon || !canMove(board, tileIndex)) return;

      if (!hasStarted) {
        setHasStarted(true);
        timer.start();
      }

      const newBoard = moveTile(board, tileIndex);
      setBoard(newBoard);
      setMoves((m) => m + 1);

      if (isWon(newBoard)) {
        setGameWon(true);
        timer.stop();
        highscores.addScore(moves + 1, timer.seconds);
      }
    },
    [board, gameWon, hasStarted, timer, highscores, moves]
  );

  const newGame = useCallback(() => {
    setBoard(shuffleBoard());
    setMoves(0);
    setGameWon(false);
    setHasStarted(false);
    timer.reset();
  }, [timer]);

  return {
    board,
    moves,
    gameWon,
    hasStarted,
    isClient,
    time: timer.formatted,
    handleMove,
    newGame,
    canMove: (index: number) => canMove(board, index),
    highscores: highscores.scores,
    highscoresLoaded: highscores.isLoaded,
    formatTime: highscores.formatTime,
  };
}
