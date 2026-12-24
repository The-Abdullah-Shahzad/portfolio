import React, { useEffect, useState } from 'react';
import portrait from '../../assets/images/portrait.webp';
import { profile } from '../../profile';

const timeFormat = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Karachi', hour: 'numeric', minute: '2-digit' });

function LocalTime() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(timer);
  }, []);

  return <>{timeFormat.format(now)} in {profile.location}</>;
}

function InterfaceLayer() {
  return (
    <>
      <img className="layer-photo" src={portrait} alt={profile.name} width="811" height="1440" />
      <div className="layer-profile">
        <p className="layer-name">{profile.displayName}</p>
        <p>{profile.role}</p>
        <p><LocalTime /></p>
        <p className="layer-available">Available for new work</p>
      </div>
    </>
  );
}

function ApiLayer() {
  return (
    <pre className="layer-code">
      <span className="code-strong">GET /engineers/abdullah</span>{'\n'}
      {'200 OK\n\n{\n'}
      {`  "name": "${profile.displayName}",\n`}
      {'  "role": "Full-Stack Engineer",\n'}
      {'  "city": "Lahore",\n'}
      {'  "stack": [\n    "React", "TypeScript",\n    "NestJS", "PostgreSQL"\n  ],\n'}
      {'  '}<mark>"available": true</mark>{'\n}'}
    </pre>
  );
}

function DatabaseLayer() {
  return (
    <pre className="layer-code">
      <span className="code-strong">{'SELECT * FROM engineers\nWHERE available;'}</span>{'\n\n'}
      {`name      | ${profile.displayName}\n`}
      {'role      | Full-Stack Engineer\n'}
      {'city      | Lahore\n'}
      {'started   | 2021-11\n'}
      {'stack     | {React,TypeScript,\n          |  NestJS,PostgreSQL}\n'}
      <mark>{'available | true'}</mark>{'\n\n(1 row)'}
    </pre>
  );
}

const layers = {
  interface: { label: 'Interface', Body: InterfaceLayer },
  api: { label: 'API', Body: ApiLayer },
  database: { label: 'Database', Body: DatabaseLayer },
};
const names = Object.keys(layers);

// One profile record, shown at each layer of a web app. Choosing a layer brings it to the front.
export default function LayerStack() {
  const [order, setOrder] = useState(names);

  function bringForward(name) {
    setOrder((current) => [name, ...current.filter((other) => other !== name)]);
  }

  return (
    <div className="layers" role="group" aria-label="My profile as an interface, an API response and a database row">
      {names.map((name) => {
        const { label, Body } = layers[name];
        const depth = order.indexOf(name);
        return (
          <div className="layer" key={name} data-depth={depth} style={{ '--depth': depth }}>
            <div className="layer-card">
              <button type="button" className="layer-tab" aria-pressed={depth === 0} onClick={() => bringForward(name)}>
                {label}
              </button>
              <div className="layer-body" aria-hidden={depth !== 0}><Body /></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
