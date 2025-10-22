import Hangman from "./components/Hangman";
import HangmanWord from "./components/HangmanWord";
import Keyboard from "./components/Keyboard";
import useKeyPress from "./hooks/useKeyPress";

export default function App() {
  const {
    addGuessedLetter,
    guessedLetters,
    incorrectGuesses,
    isLoser,
    isWinner,
    wordToGuess,
  } = useKeyPress();
  return (
    <main className="main">
      <header className="header">
        {isWinner && "Hooray right guess"}

        {isLoser && ":( Try again"}
      </header>
      <Hangman incorrectGuesses={incorrectGuesses.length} />
      <HangmanWord
        reveal={isLoser}
        guessedLetters={guessedLetters}
        wordToGuess={wordToGuess}
      />
      <span style={{ alignSelf: "stretch" }}>
        <Keyboard
          disabled={isLoser || isWinner}
          activeLetters={guessedLetters.filter((letter) =>
            wordToGuess.includes(letter)
          )}
          inactiveLetters={incorrectGuesses}
          addGuessedLetter={addGuessedLetter}
        />
      </span>
    </main>
  );
}
