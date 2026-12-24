import React, { useState } from 'react';
import { projectStacks } from '../portfolio/Portfolio';

const toolkit = [
  ['Interface', ['React', 'TypeScript', 'JavaScript', 'Next.js', 'Redux', 'RTK Query', 'Redux-Saga', 'MUI', 'Ant Design', 'Tailwind CSS', 'Styled Components', 'Formik', 'Yup']],
  ['API', ['NestJS', 'Node.js', 'REST', 'GraphQL', 'WebSockets', 'NestJS Queues', 'SendGrid']],
  ['Database', ['PostgreSQL', 'MySQL', 'MongoDB', 'Schema design', 'Indexing', 'Query optimization']],
  ['Workflow', ['Git', 'GitHub', 'Jira', 'Figma', 'Postman', 'Code review', 'Scrum']],
];

const projectsUsing = (tool) => projectStacks.filter(({ tools }) => tools.includes(tool)).map(({ title }) => title);

export default function Toolkit() {
  const [selected, setSelected] = useState('NestJS');

  return (
    <section id="stack" className="section band" aria-labelledby="stack-title" tabIndex={-1}>
      <div className="container">
        <div className="section-heading">
          <h2 id="stack-title">Toolkit</h2>
          <p>Pick a highlighted tool to see which projects I used it on.</p>
        </div>
        <div className="toolkit">
          <dl className="toolkit-layers">
            {toolkit.map(([layer, tools]) => (
              <div key={layer}>
                <dt>{layer}</dt>
                <dd>
                  <ul>
                    {tools.map((tool) => (
                      <li key={tool}>
                        {projectsUsing(tool).length > 0 ? (
                          <button type="button" className="tool" aria-pressed={tool === selected} onClick={() => setSelected(tool)}>{tool}</button>
                        ) : <span className="tool">{tool}</span>}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
          <div className="toolkit-result" role="status">
            <p>I used <strong>{selected}</strong> on</p>
            <ul>{projectsUsing(selected).map((title) => <li key={title}>{title}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}
