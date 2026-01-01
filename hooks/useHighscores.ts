"use client";

import { useState, useEffect, useCallback } from "react";

export interface HighscoreEntry {
  moves: number;
  time: number;
  date: string;
}

const STORAGE_KEY = "15puzzle-highscores";
const MAX_ENTRIES = 5;

export function useHighscores() {
  const [scores, setScores] = useState<HighscoreEntry[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setScores(JSON.parse(stored));
      } catch {
        setScores([]);
      }
    }
    setIsLoaded(true);
  }, []);

  const addScore = useCallback(
    (moves: number, time: number): boolean => {
      const newEntry: HighscoreEntry = {
        moves,
        time,
        date: new Date().toLocaleDateString("sv-SE"),
      };

      const newScores = [...scores, newEntry]
        .sort((a, b) => {
          if (a.moves !== b.moves) return a.moves - b.moves;
          return a.time - b.time;
        })
        .slice(0, MAX_ENTRIES);

      setScores(newScores);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newScores));

      // Return true if this is a new highscore
      return newScores.some(
        (s) => s.moves === moves && s.time === time && s.date === newEntry.date
      );
    },
    [scores]
  );

  const clearScores = useCallback(() => {
    setScores([]);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const formatTime = useCallback((totalSeconds: number): string => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  }, []);

  return {
    scores,
    isLoaded,
    addScore,
    clearScores,
    formatTime,
  };
}
