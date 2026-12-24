import React from 'react';
import { FiGithub } from 'react-icons/fi';
import { profile } from '../../profile';
import SurveyDemo from './SurveyDemo';
import ImportDemo from './ImportDemo';
import InventoryDemo from './InventoryDemo';

const featured = [
  {
    title: 'GPI Survey Builder',
    summary: 'A multi-tenant SaaS platform for building, distributing and analyzing sensory and opinion surveys, evolved from the original Flavorwiki product.',
    points: [
      'I’m architecting the entire frontend across four apps: the admin portal, survey builder, charts and reports dashboard, and tester app.',
      'The platform covers organization onboarding, roles and permissions, license tiers, complex question types and branching logic.',
      'Shared component libraries and design tokens keep all four apps consistent.',
    ],
    stack: 'React, TypeScript, RTK Query, NestJS, PostgreSQL',
    demoLabel: 'Pick an answer to change where the survey goes next.',
    Demo: SurveyDemo,
  },
  {
    title: 'Flavorwiki Email Tool',
    summary: 'A campaign platform that cut manual user segmentation by an estimated 70% for an international operations team.',
    points: [
      'CSV files with 5 million records import through a rate-limited queue, with live progress over WebSockets.',
      'SendGrid webhooks feed opens, clicks and bounces into campaign analytics.',
    ],
    stack: 'React, NestJS, MySQL, RTK Query, WebSockets, SendGrid',
    demoLabel: 'Watch a large contact file move through the queue.',
    Demo: ImportDemo,
  },
  {
    title: 'Inventory Management System',
    summary: 'Stock tracking, vendor management, shipment logging and auditing in one place.',
    points: [
      'I designed a normalized PostgreSQL schema with indexing that significantly reduced query latency at scale.',
      'Batch processing and optimized API queries support a growing, multi-category dataset.',
      'Advanced search and filtering let operations teams find and manage items in seconds.',
    ],
    stack: 'React, NestJS, PostgreSQL, Redux-Saga, MUI',
    demoLabel: 'Search the stock list, or filter it to what’s running low.',
    Demo: InventoryDemo,
  },
];

const others = [
  {
    title: 'Flavorwiki Operator App',
    description: 'Built and optimized UI components, added form validation that reduced data entry errors, and helped with MongoDB data modeling and GraphQL query optimization.',
    stack: 'React, Node.js, GraphQL, MongoDB, Ant Design, Formik, Yup',
  },
  {
    title: 'Flavorwiki Sensory App',
    description: 'Built the entire frontend from Figma designs for desktop and mobile, with a custom reusable component library and all API calls managed in RTK Query.',
    stack: 'React, RTK Query, Styled Components, Ant Design',
  },
  {
    title: 'RFM Merchant Portal',
    description: 'Developed a fully responsive, mobile-first dashboard where merchants manage their rental machines.',
    stack: 'React, Ant Design, RTK Query, Styled Components',
  },
];

export const projectStacks = [...featured, ...others].map(({ title, stack }) => ({ title, tools: stack.split(', ') }));

function FeaturedProject({ title, summary, points, stack, demoLabel, Demo }) {
  return (
    <article className="project">
      <div className="project-text">
        <h3>{title}</h3>
        <p className="project-summary">{summary}</p>
        <ul className="points">{points.map((point) => <li key={point}>{point}</li>)}</ul>
        <p className="stack-line">Built with {stack}</p>
      </div>
      <div className="project-demo">
        <p className="demo-label">{demoLabel}</p>
        <Demo />
      </div>
    </article>
  );
}

export default function Portfolio() {
  return (
    <section id="portfolio" className="section container" aria-labelledby="work-title" tabIndex={-1}>
      <span id="services" className="section-anchor" aria-hidden="true" />
      <div className="section-heading">
        <h2 id="work-title">Projects</h2>
        <p>The first three come with a small model you can use. I made them for this page with sample data, so they aren’t screens from the client products.</p>
      </div>
      {featured.map((project) => <FeaturedProject key={project.title} {...project} />)}
      <div className="other-projects">
        <h3>Other client work</h3>
        <ul>
          {others.map(({ title, description, stack }) => (
            <li key={title}>
              <h4>{title}</h4>
              <p>{description}</p>
              <p className="stack-line">{stack}</p>
            </li>
          ))}
        </ul>
        <a className="text-link" href={profile.github}><FiGithub aria-hidden="true" /> See my code on GitHub</a>
      </div>
    </section>
  );
}
