import styles from "./keyboard.module.css";
const KEYS = [
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
];

interface KeybaordProps {
  activeLetters: string[];
  inactiveLetters: string[];
  addGuessedLetter: (key: string) => void;
  disabled: boolean;
}
export default function Keyboard({
  addGuessedLetter,
  activeLetters,
  inactiveLetters,
  disabled,
}: KeybaordProps) {
  return (
    <div className={styles.grid}>
      {KEYS.map((key) => {
        const isActive = activeLetters.includes(key);
        const inActive = inactiveLetters.includes(key);

        return (
          <button
            disabled={isActive || inActive || disabled}
            onClick={() => {
              addGuessedLetter(key);
            }}
            className={`${styles.btn} ${isActive && styles.active} ${
              (inActive || disabled) && styles.inactive
            }
            
        `}
            key={key}
          >
            {key}
          </button>
        );
      })}
    </div>
  );
}
