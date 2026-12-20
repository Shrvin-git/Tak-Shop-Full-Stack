
import styles from "./Box.module.css";

function Box({ title, icon, value, onClick, valueLabel }) {
  const clickable = typeof onClick === "function";

  const handleKeyDown = (e) => {
    if (!clickable) return;

    if (e.key === "Enter") {
      e.preventDefault();
      onClick();
    }

    if (e.key === " ") {
      e.preventDefault();
    }
  };

  const handleKeyUp = (e) => {
    if (clickable && e.key === " ") {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <div
      className={`${styles["main-info-items"]} ${clickable ? styles.clickable : ""}`}
      role={clickable ? "button" : undefined}
      tabIndex={clickable ? 0 : undefined}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      onKeyUp={handleKeyUp}
    >
      <div className={styles["main-info-items-icon"]}>{icon}</div>

      <h2>{title}</h2>

      {value !== undefined && (
        <div className={styles["main-info-bottom"]}>
          {value}
          <span>{valueLabel || ""}</span>
        </div>
      )}
    </div>
  );
}

export default Box;
