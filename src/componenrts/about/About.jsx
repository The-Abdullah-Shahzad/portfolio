import React from 'react';
import { profile } from '../../profile';

export default function About() {
  return (
    <section id="about" className="section container about" aria-labelledby="about-title" tabIndex={-1}>
      <div>
        <h2 id="about-title">About</h2>
        <p className="about-lead">I enjoy working with product stakeholders to turn complex workflows into interfaces people can use confidently.</p>
        <p className="about-text">That takes clean component architecture, efficient APIs and a database that stays fast as the data grows, so I work across all three. I’ve built products for international SaaS clients in inventory, e-commerce and marketing operations.</p>
      </div>
      <dl className="about-facts">
        <div>
          <dt>Education</dt>
          <dd>BS Computer Science, COMSATS University, Lahore</dd>
          <dd>Specialized in Artificial Intelligence, with a final-year project in ML/AI</dd>
          <dd>Sep 2018 to Aug 2022</dd>
        </div>
        <div>
          <dt>Based in</dt>
          <dd>{profile.location}</dd>
        </div>
        <div>
          <dt>Availability</dt>
          <dd>{profile.availability}</dd>
        </div>
      </dl>
    </section>
  );
}
