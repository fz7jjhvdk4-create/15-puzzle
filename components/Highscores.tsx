"use client";

import { HighscoreEntry } from "@/hooks/useHighscores";

interface HighscoresProps {
  scores: HighscoreEntry[];
  formatTime: (seconds: number) => string;
}

export function Highscores({ scores, formatTime }: HighscoresProps) {
  if (scores.length === 0) {
    return (
      <div className="text-neutral-500 text-sm text-center">
        Inga highscores än
      </div>
    );
  }

  return (
    <div className="w-full max-w-xs">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-neutral-500 text-xs uppercase tracking-wide">
            <th className="text-left pb-2 font-normal">#</th>
            <th className="text-center pb-2 font-normal">Drag</th>
            <th className="text-center pb-2 font-normal">Tid</th>
            <th className="text-right pb-2 font-normal">Datum</th>
          </tr>
        </thead>
        <tbody className="text-neutral-300">
          {scores.map((score, i) => (
            <tr key={i} className="border-t border-neutral-800">
              <td className="py-2 text-neutral-500">{i + 1}</td>
              <td className="py-2 text-center font-mono">{score.moves}</td>
              <td className="py-2 text-center font-mono">
                {formatTime(score.time)}
              </td>
              <td className="py-2 text-right text-neutral-500">{score.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
