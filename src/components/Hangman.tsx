import styles from "./Hangman.module.css";
type HangmanPropTypes = {
  incorrectGuesses: number;
};
function Hangman({ incorrectGuesses }: HangmanPropTypes) {
  const HEAD = <div className={styles.head}></div>;
  const BODY = <div className={styles.body}></div>;
  const RHAND = <div className={styles.rhand}></div>;
  const LHAND = <div className={styles.lhand}></div>;
  const RLEG = <div className={styles.rleg}></div>;
  const LLEG = <div className={styles.lleg}></div>;
  const HANG = [HEAD, BODY, RHAND, LHAND, LLEG, RLEG];
  return (
    <div className={styles.container}>
      {HANG.slice(0, incorrectGuesses)}
      <div className={styles.hanger}></div>
      <div className={styles.anchor}></div>
      <div className={styles.pole}></div>
      <div className={styles.base}></div>
      {/* <div></div> */}
    </div>
  );
}

export default Hangman;
