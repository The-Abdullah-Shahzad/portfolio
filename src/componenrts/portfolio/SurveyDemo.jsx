import React, { useState } from 'react';

const followUps = ['Would you buy it again?', 'How would you adjust it?', 'What made you stop?'];

// Each answer points at the follow-up question it leads to.
const answers = [
  { label: 'Too sweet', next: 1 },
  { label: 'Just right', next: 0 },
  { label: 'Not sweet enough', next: 1 },
  { label: 'Didn’t finish it', next: 2 },
];

const centre = (index, count) => ((index + 0.5) / count) * 100;

export default function SurveyDemo() {
  const [selected, setSelected] = useState(0);
  const next = answers[selected].next;

  function branch(index) {
    const from = centre(index, answers.length);
    const to = centre(answers[index].next, followUps.length);
    return <path key={index} d={`M0 ${from} C55 ${from} 45 ${to} 100 ${to}`} data-active={index === selected} />;
  }

  // The active branch is drawn last so it sits above the others.
  const drawOrder = answers.map((_, index) => index).filter((index) => index !== selected).concat(selected);

  return (
    <div className="demo">
      <fieldset className="survey">
        <legend>How sweet was the sample?</legend>
        <div className="survey-flow">
          <div className="survey-column">
            {answers.map(({ label }, index) => (
              <div className="survey-cell" key={label}>
                <label className="survey-answer">
                  <input type="radio" name="sweetness" checked={selected === index} onChange={() => setSelected(index)} />
                  <span>{label}</span>
                </label>
              </div>
            ))}
          </div>
          <svg className="survey-branches" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {drawOrder.map(branch)}
          </svg>
          <div className="survey-column" aria-hidden="true">
            {followUps.map((question, index) => (
              <div className="survey-cell" key={question}>
                <span className="survey-next" data-active={index === next}>{question}</span>
              </div>
            ))}
          </div>
        </div>
      </fieldset>
      <p className="demo-note" role="status">Next question: {followUps[next]}</p>
    </div>
  );
}
