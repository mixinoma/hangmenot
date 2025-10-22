import { useEffect, useState } from "react";
import words from "../words.json";

function useLocalStorage() {
  const [wordToGuess, setWordToGuess] = useState<string>(() => {
    return (
      localStorage.getItem("wordToGuess") ||
      words[Math.floor(Math.random() * words.length)]
    );
  });
  const [guessedLetters, setGuessedLetters] = useState<string[]>(() =>
    JSON.parse(localStorage.getItem("guessedLetters") || "[]")
  );
  useEffect(() => {
    if (wordToGuess) localStorage.setItem("wordToGuess", wordToGuess);
  }, [wordToGuess]);

  useEffect(() => {
    localStorage.setItem("guessedLetters", JSON.stringify(guessedLetters));
  }, [guessedLetters]);

  // will this cause word to guess be set to empty?
  // have to stored guessed letters array(tillnow) and which word i had to guess
  return { wordToGuess, setGuessedLetters, guessedLetters, setWordToGuess };
}

export default useLocalStorage;
