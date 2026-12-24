import React, { useEffect, useRef, useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { profile } from '../../profile';

const links = [
  ['#portfolio', 'Projects'],
  ['#experience', 'Experience'],
  ['#about', 'About'],
  ['#stack', 'Toolkit'],
  ['#contact', 'Contact'],
];

// Tracks which section crosses the upper part of the viewport.
function useCurrentSection() {
  const [current, setCurrent] = useState(null);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const visible = new Set();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) visible.add('#' + target.id);
        else visible.delete('#' + target.id);
      });
      setCurrent(links.map(([href]) => href).filter((href) => visible.has(href)).pop() || null);
    }, { rootMargin: '-35% 0px -64% 0px' });

    links.forEach(([href]) => {
      const section = document.getElementById(href.slice(1));
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return current;
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef(null);
  const current = useCurrentSection();

  function handleEscape(event) {
    if (event.key === 'Escape' && open && menuButton.current.getClientRects().length) {
      setOpen(false);
      menuButton.current.focus();
    }
  }

  function followLink(event) {
    setOpen(false);
    if (open && menuButton.current.getClientRects().length) {
      document.getElementById(event.currentTarget.hash.slice(1))?.focus({ preventScroll: true });
    }
  }

  function closeWhenFocusLeaves(event) {
    if (open && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  }

  return (
    <header className="site-header" onKeyDown={handleEscape} onBlur={closeWhenFocusLeaves}>
      <div className="container nav-inner">
        <a className="brand" href="#top" onClick={() => setOpen(false)} aria-label={profile.displayName + ', back to top'}>
          <span className="brand-mark" aria-hidden="true">as<span>.</span></span>
          <span>{profile.displayName}</span>
        </a>
        <button
          type="button"
          className="menu-toggle"
          ref={menuButton}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((wasOpen) => !wasOpen)}
        >
          {open ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="primary-navigation" className="nav-links" aria-label="Main navigation" data-open={open}>
          {links.map(([href, label]) => (
            <a key={href} href={href} aria-current={current === href ? 'true' : undefined} onClick={followLink}>
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
