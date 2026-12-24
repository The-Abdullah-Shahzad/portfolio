import React from 'react';
import Timeline from './Timeline';

const roles = [
  {
    company: 'Codebricks Pvt Ltd',
    start: '2025-12',
    startLabel: 'Dec 2025',
    highlights: [
      'Lead frontend development on client-facing SaaS products, owning component architecture decisions and code quality standards across the team.',
      'Work directly with product stakeholders to turn requirements into scalable, maintainable features.',
      'Introduce best practices for state management, API integration and reusable component design.',
      'Review peers’ code and help improve development workflows and CI discipline.',
    ],
  },
  {
    company: 'Giglabs Pvt Ltd',
    start: '2021-11',
    startLabel: 'Nov 2021',
    end: '2025-12',
    endLabel: 'Dec 2025',
    highlights: [
      'Built and maintained full-stack features across 7+ client projects in inventory, e-commerce, marketing operations and service portals.',
      'Architected a queue-based pipeline with NestJS Queues and MySQL that imports CSV files of 5 million records with live WebSocket progress.',
      'Designed and indexed PostgreSQL schemas, improving query performance on large datasets.',
      'Integrated SendGrid webhooks so marketing teams could track email campaign events.',
      'Delivered pixel-perfect, responsive interfaces from Figma designs across multiple products, working with international clients and backend teams.',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section band" aria-labelledby="experience-title" tabIndex={-1}>
      <div className="container">
        <h2 id="experience-title">Experience</h2>
        <Timeline />
        <ol className="career-list">
          {roles.map(({ company, start, startLabel, end, endLabel, highlights }) => (
            <li key={company}>
              <h3>{company}</h3>
              <p className="career-title">
                Software Engineer, <time dateTime={start}>{startLabel}</time> to {end ? <time dateTime={end}>{endLabel}</time> : 'present'}
              </p>
              <ul className="points">{highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
