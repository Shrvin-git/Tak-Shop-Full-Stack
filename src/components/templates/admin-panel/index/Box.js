
"use client";

import { PieChart, Pie, Cell } from "recharts";
import styles from "./Box.module.css";

function Box({ title, value, percent, description, isActive }) {
  const showChart = percent !== undefined && percent !== null;
  const safePercent = Math.min(100, Math.max(0, Number(percent) || 0));

  const data = [
    { value: safePercent },
    { value: 100 - safePercent },
  ];

  return (
    <div
      className={`${styles["dashboard-card-elem"]} ${
        isActive ? styles.box_active : ""
      }`}
    >
      <div className={styles["item-top"]}>
        <span className={isActive ? styles.box_active_title : ""}>
          {title}
        </span>

        <span className={styles["item-icon"]}>
          <img src="./icons/icon14.svg" alt="icon14" />
        </span>
      </div>

      <div className={styles["card-chhart"]}>
        <div className={styles.lol}>
          <h4 className={isActive ? styles.box_active_title : ""}>
            {value}
          </h4>

          <p className={isActive ? styles.box_active_title : ""}>
            {description}
          </p>
        </div>

        {showChart && (
          <div className={styles["today-order"]}>
            <PieChart width={93} height={93}>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={30}
                outerRadius={40}
                dataKey="value"
                stroke="none"
              >
                <Cell fill="var(--main-color)" />
                <Cell fill="var(--border-color)" />
              </Pie>
            </PieChart>

            <div className={styles["today-order-num"]}>
              {safePercent}%
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Box;
