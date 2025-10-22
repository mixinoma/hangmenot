import styles from "./HangmanWord.module.css";

type HangmanWordProps = {
  wordToGuess: string;
  guessedLetters: string[];
  reveal: boolean;
};
export default function HangmanWord({
  wordToGuess,
  guessedLetters,
  reveal,
}: HangmanWordProps) {
  return (
    <div className={styles.container}>
      {wordToGuess.split("").map((word, idx) => (
        <span key={idx} className={styles.wordStyleBorder}>
          <span
            className={`${
              guessedLetters.includes(word) || reveal
                ? styles.visible
                : styles.hidden
            }
            
            ${
              !guessedLetters.includes(word) && reveal
                ? styles.revealWrong
                : styles.revealRight
            }
            `}
          >
            {word}
          </span>
        </span>
      ))}
    </div>
  );
}
