import styles from "./Hangman.module.css";
function Hangman() {
  const HEAD = <div className={styles.head}></div>;
  const BODY = <div className={styles.body}></div>;
  const RHAND = <div className={styles.rhand}></div>;
  const LHAND = <div className={styles.lhand}></div>;
  const LLEG = <div className={styles.lleg}></div>;
  const RLEG = <div className={styles.rleg}></div>;

  return (
    <div className={styles.container}>
      {HEAD}
      {BODY}
      {RHAND}
      {LHAND}
      {LLEG}
      {RLEG}
      <div className={styles.hanger}></div>
      <div className={styles.anchor}></div>
      <div className={styles.pole}></div>
      <div className={styles.base}></div>
      {/* <div></div> */}
    </div>
  );
}

export default Hangman;
