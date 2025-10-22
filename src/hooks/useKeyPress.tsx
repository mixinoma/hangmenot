import { useCallback, useEffect, useState } from "react";
import words from "../words.json";

export default function useKeyPress() {
  const [wordToGuess, setWordToGuess] = useState<string>(() => {
    return words[Math.floor(Math.random() * words.length)];
  });
  const [guessedLetters, setGuessedLetters] = useState<string[]>([]);

  const incorrectGuesses = guessedLetters.filter(
    (word) => !wordToGuess.includes(word)
  );
  const isLoser = incorrectGuesses.length >= 6;
  const isWinner = wordToGuess
    .split("")
    .every((letter) => guessedLetters.includes(letter));
  const addGuessedLetter = useCallback(
    (key: string) => {
      if (guessedLetters.includes(key)) return;

      setGuessedLetters((letters) => [...letters, key]);
    },
    [guessedLetters]
  );

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();

      if (key == "enter" && (isLoser || isWinner)) {
        setGuessedLetters([]);
        setWordToGuess(words[Math.floor(Math.random() * words.length)]);
      }
      if (!key.match(/^[a-z]$/) || isLoser || isWinner) return;
      e.preventDefault();
      addGuessedLetter(key);
    };

    document.addEventListener("keypress", handler);

    return () => {
      document.removeEventListener("keypress", handler);
    };
  }, [addGuessedLetter, isWinner, isLoser]);

  return {
    isWinner,
    isLoser,
    incorrectGuesses,
    guessedLetters,
    wordToGuess,
    addGuessedLetter,
  };
}
