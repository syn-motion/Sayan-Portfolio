'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const line1Ref = useRef<HTMLDivElement>(null);
  const line2Ref = useRef<HTMLDivElement>(null);
  const line3Ref = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.4 });

    tl.fromTo(line1Ref.current, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' })
      .fromTo(line2Ref.current, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' }, '-=0.6')
      .fromTo(line3Ref.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }, '-=0.5')
      .fromTo(metaRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, '-=0.3');
  }, []);

  return (
    <section ref={sectionRef} className="flex flex-col justify-center" style={{ paddingTop: 'clamp(80px, 15vh, 140px)', paddingBottom: 'clamp(60px, 10vh, 100px)' }}>
      <div className="site-container">
        {/* Meta row */}
        <div ref={metaRef} className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4" style={{ opacity: 0, marginBottom: 'clamp(24px, 4vw, 32px)' }}>
          <div className="flex items-center gap-4">
            <span className="inline-block w-2 h-2 rounded-full bg-[var(--color-accent)]" />
            <span className="label">Motion Designer & Video Editor</span>
          </div>
          <span className="label label-dim hidden md:block">Freelance since 2024</span>
        </div>

        {/* Main heading */}
        <div className="flex flex-col gap-0" style={{ marginBottom: 'clamp(24px, 4vw, 32px)' }}>
          <div ref={line1Ref} style={{ opacity: 0 }}>
            <h1 className="heading-xl leading-none">
              Crafting visual
            </h1>
          </div>
          <div ref={line2Ref} style={{ opacity: 0 }}>
            <h1 className="heading-xl leading-none">
              stories through <span className="font-playfair italic font-light">motion</span>
            </h1>
          </div>
        </div>

        {/* Bottom row — description + CTA */}
        <div ref={line3Ref} style={{ opacity: 0 }}>
          <div className="flex flex-col xl:flex-row justify-between items-start" style={{ marginTop: 'clamp(24px, 4vw, 32px)' }}>
            {/* Left — description */}
            <div className="max-w-2xl">
              <p className="body-text text-lg md:text-xl text-[var(--color-text-dim)] m-0">
                Freelance motion designer and video editor based in India, 
                creating compelling visual narratives for brands and creators.
              </p>
            </div>

            {/* Right — CTA */}
            <div className="flex flex-col sm:flex-row xl:justify-end gap-4 w-full sm:w-auto" style={{ marginTop: 'clamp(32px, 5vw, 64px)' }}>
              <a href="#work" className="btn-outline justify-center px-6 py-3">
                View Work
              </a>
              <a href="https://cal.com/sayanhldr/visual-consultation" target="_blank" rel="noopener noreferrer" className="btn-filled justify-center px-6 py-3">
                Let&apos;s Work Together
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
