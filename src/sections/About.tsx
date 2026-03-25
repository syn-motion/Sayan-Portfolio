'use client';

import Reveal from '@/components/ScrollReveal';

const capabilities = [
  'Motion Design',
  'Video Editing',
  'Visual Effects',
  'Color Grading',
  'Sound Design',
  'Brand Films',
  'Social Media Content',
  'Title Sequences',
];

export default function About() {
  return (
    <section id="about" className="border-t border-[var(--color-border)]" style={{ paddingTop: 'clamp(40px, 8vh, 60px)', paddingBottom: 'clamp(40px, 8vh, 60px)' }}>
      <div className="site-container">

        {/* 12-col grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-24 overflow-hidden">
          {/* Left column — label + heading + bio */}
          <div className="md:col-span-5">
            <Reveal>
              <span className="label block text-xl" style={{ marginBottom: 'clamp(20px, 3vw, 24px)' }}>About</span>
            </Reveal>

            <Reveal delay={0.05}>
              <h2 className="heading-lg leading-none" style={{ marginBottom: 'clamp(24px, 4vw, 32px)' }}>
                Sayan Halder
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="body-text text-lg" style={{ marginBottom: 'clamp(20px, 3vw, 24px)' }}>
                I&apos;m a freelance motion designer and video editor based in India.
                Since 2024, I&apos;ve been crafting visual stories that blend creativity
                with precision — from brand films and social content to experimental
                motion art.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="body-text text-lg" style={{ marginBottom: 'clamp(24px, 4vw, 32px)' }}>
                Every frame is an opportunity to tell a story that resonates.
                I believe in the power of movement to evoke emotion and
                communicate ideas that matter.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <a href="https://cal.com/sayanhldr/visual-consultation" target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ marginTop: '20px' }}>
                Pop up a message →
              </a>
            </Reveal>
          </div>

          {/* Right column — Capabilities */}
          <div className="md:col-span-6 md:col-start-7">
            <Reveal>
              <span className="label block text-xl" style={{ marginBottom: 'clamp(24px, 4vw, 32px)' }}>Capabilities</span>
            </Reveal>

            <div>
              {capabilities.map((cap, i) => (
                <Reveal key={cap} delay={i * 0.03}>
                  <div className="cap-row">
                    <span className="cap-name text-sm text-[var(--color-text-muted)] transition-colors duration-300">
                      {cap}
                    </span>
                    <span className="label label-dim">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
