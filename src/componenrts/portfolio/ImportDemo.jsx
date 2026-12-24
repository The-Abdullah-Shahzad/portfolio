import React, { useEffect, useRef, useState } from 'react';

const BATCHES = 100;
const BATCH_SIZE = 50000;
const IN_FLIGHT = 4;
const TICK_MS = 60;

const cells = Array.from({ length: BATCHES }, (_, index) => index);
const format = (value) => value.toLocaleString('en-US');

function cellState(index, done, started) {
  if (index < done) return 'done';
  return started && index < done + IN_FLIGHT ? 'active' : 'queued';
}

export default function ImportDemo() {
  const [done, setDone] = useState(0);
  const [running, setRunning] = useState(false);
  const root = useRef(null);
  const finished = done === BATCHES;

  // Play once when the demo is first seen, unless the visitor prefers less motion.
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setRunning(true);
      observer.disconnect();
    }, { threshold: 0.6 });
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return undefined;
    const timer = setInterval(() => setDone((value) => Math.min(value + 1, BATCHES)), TICK_MS);
    return () => clearInterval(timer);
  }, [running]);

  useEffect(() => {
    if (finished) setRunning(false);
  }, [finished]);

  function toggle() {
    if (finished) setDone(0);
    setRunning(!running);
  }

  let action = 'Run import';
  if (running) action = 'Pause';
  else if (finished) action = 'Run again';
  else if (done > 0) action = 'Resume';

  return (
    <div className="demo" ref={root}>
      <div className="demo-bar">
        <p className="import-count"><strong>{format(done * BATCH_SIZE)}</strong> of {format(BATCHES * BATCH_SIZE)} records</p>
        <button type="button" className="button button-secondary button-small" onClick={toggle}>{action}</button>
      </div>
      <div
        className="import-grid"
        role="progressbar"
        aria-label="Import progress"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow={done}
      >
        {cells.map((index) => <i key={index} data-state={cellState(index, done, running || done > 0)} />)}
      </div>
      <p className="demo-note">Each square is a batch of {format(BATCH_SIZE)} rows. The queue works on four at a time.</p>
      <span className="visually-hidden" role="status">{finished ? 'Import complete' : ''}</span>
    </div>
  );
}
