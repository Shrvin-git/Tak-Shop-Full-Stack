
"use client";

import {
  BarChart,
  Bar,
  XAxis,
  ResponsiveContainer,
  Tooltip,
  Cell,
  LabelList,
} from "recharts";
import styles from "./ChartBox.module.css";

const data = [
  { month: "فروردین", sales: 500 },
  { month: "اردیبهشت", sales: 620 },
  { month: "خرداد", sales: 400 },
  { month: "تیر", sales: 320 },
  { month: "مرداد", sales: 520 },
  { month: "شهریور", sales: 380 },
  { month: "مهر", sales: 450 },
  { month: "آبان", sales: 600 },
  { month: "آذر", sales: 550 },
  { month: "دی", sales: 480 },
  { month: "بهمن", sales: 700 },
  { month: "اسفند", sales: 850 },
];

function ChartBox() {
  return (
    <div className={styles["dashboard-card"]}>
      <div className={styles["dashboard-card-top"]}>
        <span className={styles.title}>نمودار فروش ماهانه</span>

        <img src="/icons/icon17.svg" alt="icon" />
      </div>

      <div className={styles["chart-area"]}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 25, right: 10, left: 10, bottom: 5 }}
          >
            <Tooltip
              cursor={{ fill: "var(--table-hover)" }}
              contentStyle={{
                borderRadius: "1rem",
                border: "1px solid var(--border-color-dashboard)",
                backgroundColor: "var(--bg-color-dashboard)",
                boxShadow: "0 0.4rem 1.6rem var(--box-shadow)",
                color: "var(--txt-color)",
                fontSize: "1.3rem",
              }}
            />

            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{
                fontSize: 12,
                fill: "var(--txt-color2)",
              }}
              dy={10}
            />

            <Bar
              dataKey="sales"
              radius={[4, 4, 4, 4]}
              barSize={20}
            >
              <LabelList
                dataKey="sales"
                position="top"
                fontSize={12}
                fill="var(--txt-color3)"
                offset={10}
              />

              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={
                    index === data.length - 1
                      ? "var(--main-color)"
                      : "var(--levelC698E2)"
                  }
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default ChartBox;
