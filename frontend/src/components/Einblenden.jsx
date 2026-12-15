import React, { useLayoutEffect, useRef } from 'react';

/*
 * Blendet den Inhalt weich ein, sobald er ins Bild kommt.
 * Ohne IntersectionObserver oder bei reduzierter Bewegung ist er sofort da (siehe .einblenden in App.css).
 */
function Einblenden({ children, className = '', verzoegerung = 0, als: Tag = 'div', ...rest }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const ruhig = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (ruhig || !('IntersectionObserver' in window)) {
      el.classList.add('sichtbar');
      return undefined;
    }
    el.classList.add('wartet');
    const beobachter = new IntersectionObserver(([eintrag]) => {
      if (eintrag.isIntersecting) {
        el.classList.add('sichtbar');
        beobachter.disconnect();
      }
    }, { rootMargin: '0px 0px -8% 0px' });
    beobachter.observe(el);
    return () => beobachter.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`einblenden ${className}`}
      style={verzoegerung ? { transitionDelay: `${verzoegerung}ms` } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export default Einblenden;
