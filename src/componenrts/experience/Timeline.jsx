import React from 'react';

const FIRST = { year: 2021, month: 11 };
const spans = [
  { label: 'Giglabs', from: FIRST, to: { year: 2025, month: 12 } },
  { label: 'Codebricks', from: { year: 2025, month: 12 } },
];

const toMonths = ({ year, month }) => year * 12 + month;

// Jobs drawn to scale, from the first one to today.
export default function Timeline() {
  const today = new Date();
  const now = { year: today.getFullYear(), month: today.getMonth() + 1 };
  const start = toMonths(FIRST);
  const total = toMonths(now) - start;
  const position = (date) => ((toMonths(date) - start) / total) * 100;

  const years = [];
  for (let year = FIRST.year + 1; year <= now.year; year += 1) years.push(year);

  return (
    <div className="timeline" role="img" aria-label="Timeline: Giglabs from 2021 to 2025, Codebricks from 2025 to today">
      <div className="timeline-years">
        {years.map((year) => <span key={year} style={{ left: position({ year, month: 1 }) + '%' }}>{year}</span>)}
      </div>
      {spans.map(({ label, from, to }) => {
        const left = position(from);
        const width = position(to || now) - left;
        // Short bars carry their label on the left, outside the bar.
        const outside = width < 30;
        return (
          <div className="timeline-row" key={label}>
            {outside && <span className="timeline-label" style={{ right: 100 - left + '%' }}>{label}</span>}
            <div className="timeline-bar" data-current={!to} style={{ left: left + '%', width: width + '%' }}>{!outside && label}</div>
          </div>
        );
      })}
    </div>
  );
}
