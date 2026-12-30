"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import fallbackData from "@/lib/github-fallback.json";

type ContributionDay = {
  date: string;
  count: number;
  level: number;
};

type ContributionResponse = {
  total?: { lastYear?: number };
  contributions?: ContributionDay[];
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const LEVEL_CLASSES = [
  "bg-[#e3dbc9] dark:bg-[#231f1b]",
  "bg-[#c6bdab] dark:bg-[#4e3526]",
  "bg-[#91887a] dark:bg-[#874d2e]",
  "bg-[#564f45] dark:bg-[#be6739]",
  "bg-[#16130f] dark:bg-[#e3814e]",
];

export default function GithubActivity() {
  const [data, setData] = useState<ContributionResponse>(
    fallbackData as ContributionResponse
  );
  const [hovered, setHovered] = useState<ContributionDay | null>(null);

  useEffect(() => {
    let active = true;
    fetch("https://github-contributions-api.jogruber.de/v4/yobb-bit?y=last")
      .then((res) => (res.ok ? res.json() : null))
      .then((json: ContributionResponse | null) => {
        if (active && json?.contributions?.length) {
          setData(json);
        }
      })
      .catch(() => {
        // Fallback snapshot already rendered
      });
    return () => {
      active = false;
    };
  }, []);

  const { weeks, monthLabels, total } = useMemo(() => {
    const days = data.contributions ?? [];
    const totalCount =
      data.total?.lastYear ?? days.reduce((acc, d) => acc + d.count, 0);

    // Group into columns of 7 days (Sunday..Saturday)
    const cols: (ContributionDay | null)[][] = [];
    if (days.length > 0) {
      const firstDow = new Date(`${days[0].date}T00:00:00`).getDay();
      let currentWeek: (ContributionDay | null)[] = Array(firstDow).fill(null);
      for (const day of days) {
        currentWeek.push(day);
        if (currentWeek.length === 7) {
          cols.push(currentWeek);
          currentWeek = [];
        }
      }
      if (currentWeek.length > 0) {
        while (currentWeek.length < 7) currentWeek.push(null);
        cols.push(currentWeek);
      }
    }

    // Track first column where each month appears
    const labels: { col: number; label: string }[] = [];
    let lastMonth = -1;
    cols.forEach((week, colIdx) => {
      const firstReal = week.find(Boolean);
      if (!firstReal) return;
      const m = new Date(`${firstReal.date}T00:00:00`).getMonth();
      if (m !== lastMonth) {
        if (labels.length === 1 && labels[0].col === 0 && colIdx <= 2) {
          labels[0] = { col: colIdx, label: MONTHS[m] };
        } else if (
          labels.length === 0 ||
          colIdx - labels[labels.length - 1].col >= 3
        ) {
          labels.push({ col: colIdx, label: MONTHS[m] });
        }
        lastMonth = m;
      }
    });

    return { weeks: cols, monthLabels: labels, total: totalCount };
  }, [data]);

  const formatDate = (iso: string) => {
    const d = new Date(`${iso}T00:00:00`);
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div className="pt-8 pb-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-gray-500">
          GitHub Activity
        </span>
        <a
          href="https://github.com/yobb-bit"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.1em] text-gray-500 hover:text-ink transition-colors tabular"
        >
          <span>{total.toLocaleString()} contributions in the last year</span>
          <ArrowUpRight size={11} aria-hidden="true" />
        </a>
      </div>

      {/* Contribution heatmap */}
      <div className="overflow-x-auto pb-1">
        <div className="min-w-[600px]">
          {/* Month headers */}
          <div className="relative h-4 mb-1.5">
            {monthLabels.map((m) => (
              <span
                key={`${m.label}-${m.col}`}
                style={{ left: `${(m.col / Math.max(1, weeks.length)) * 100}%` }}
                className="absolute top-0 font-mono text-[10px] text-gray-400"
              >
                {m.label}
              </span>
            ))}
          </div>

          {/* 53-week x 7-day grid */}
          <div
            className="grid gap-[3px]"
            style={{
              gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`,
            }}
            onMouseLeave={() => setHovered(null)}
          >
            {weeks.map((week, wIdx) => (
              <div key={wIdx} className="grid grid-rows-7 gap-[3px]">
                {week.map((day, dIdx) => {
                  if (!day) {
                    return <span key={dIdx} className="aspect-square rounded-[2px]" />;
                  }
                  const lvl = Math.min(4, Math.max(0, day.level));
                  return (
                    <span
                      key={day.date}
                      onMouseEnter={() => setHovered(day)}
                      title={`${day.count} contribution${day.count === 1 ? "" : "s"} on ${formatDate(day.date)}`}
                      className={`aspect-square rounded-[2px] transition-transform duration-150 hover:scale-125 ${LEVEL_CLASSES[lvl]}`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Subtle status & legend row */}
      <div className="mt-2.5 flex items-center justify-between gap-2 font-mono text-[10.5px] text-gray-400">
        <span className="truncate">
          {hovered
            ? `${hovered.count} contribution${hovered.count === 1 ? "" : "s"} · ${formatDate(hovered.date)}`
            : "Live from github.com/yobb-bit"}
        </span>
        <div className="flex items-center gap-1 shrink-0">
          <span>Less</span>
          {LEVEL_CLASSES.map((cls, i) => (
            <span key={i} className={`h-2.5 w-2.5 rounded-[2px] ${cls}`} />
          ))}
          <span>More</span>
        </div>
      </div>
    </div>
  );
}
