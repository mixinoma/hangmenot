import { useCallback, useEffect } from "react";
import words from "../words.json";
import useLocalStorage from "./useLocalStorage";

export default function useKeyPress() {
  const { guessedLetters, setGuessedLetters, setWordToGuess, wordToGuess } =
    useLocalStorage();

  const incorrectGuesses = guessedLetters.filter(
    (word) => !wordToGuess?.includes(word)
  );
  const isLoser = incorrectGuesses.length >= 6;
  const isWinner = wordToGuess
    ?.split("")
    ?.every((letter) => guessedLetters.includes(letter));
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
