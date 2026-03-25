'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const headingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = headingRef.current;
    if (!el) return;

    gsap.fromTo(el,
      { y: 60, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 1.2, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      }
    );
  }, []);

  return (
    <section id="contact" className="border-t border-[var(--color-border)]" style={{ paddingTop: 'clamp(40px, 10vh, 80px)', paddingBottom: 'clamp(40px, 10vh, 80px)' }}>
      <div className="site-container">
        {/* Centered large CTA */}
        <div className="flex flex-col items-center justify-center text-center" ref={headingRef} style={{ opacity: 0 }}>
          <a href="https://cal.com/sayanhldr/visual-consultation" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity w-full overflow-hidden">
            <h2 className="heading-xl flex items-center justify-center gap-2 md:gap-4 whitespace-nowrap" style={{ fontSize: 'clamp(1.5rem, 5vw, 6rem)' }}>
              <span>Let&apos;s work</span> 
              <span className="font-playfair italic font-light">together</span>
            </h2>
          </a>
        </div>
      </div>
    </section>
  );
}
