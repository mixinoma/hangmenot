import { useState } from "react";
import Hangman from "./components/Hangman";
import HangmanWord from "./components/HangmanWord";
import Keyboard from "./components/Keyboard";
import words from "./words.json";

export default function App() {
  const [wordToGuess, setWordToGuess] = useState(() => {
    return words[Math.floor(Math.random() * words.length)];
  });

  const [guessedLetters, setGuessedLetters] = useState<string[]>([]);
  return (
    <main className="main">
      <header className="header">lose or win</header>
      <Hangman />
      <HangmanWord />
      <Keyboard />
    </main>
  );
}
