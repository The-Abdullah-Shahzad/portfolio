import React from 'react';
import { FiDownload } from 'react-icons/fi';
import cv from '../../assets/CV/Abdullah Shahzad.pdf';
import { profile } from '../../profile';
import LayerStack from './LayerStack';

export default function Header() {
  return (
    <section className="container hero" aria-labelledby="hero-title">
      <div className="hero-content">
        <h1 id="hero-title">{profile.displayName}<span aria-hidden="true">.</span></h1>
        <p className="hero-tagline"><mark>I build web apps from the database up.</mark></p>
        <p className="hero-description">
          I’m a freelance full-stack software engineer with over four years in production
          software. I work in React, TypeScript, NestJS and PostgreSQL, so one person can take
          your product from schema to screen.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#contact">Get in touch</a>
          <a className="button button-secondary" href="#portfolio">See projects</a>
          <a className="text-link hero-cv" href={cv} download="Muhammad-Abdullah-Shahzad-CV.pdf">
            <FiDownload aria-hidden="true" /> Download CV
          </a>
        </div>
      </div>
      <LayerStack />
    </section>
  );
}
