'use client';

import Reveal from '@/components/ScrollReveal';

export default function Footer() {
  const year = new Date().getFullYear();

  const socials = [
    { label: 'CONTRA', href: 'https://contra.com/sayan_halder_sqdhz0kr/about' },
    { label: 'INSTAGRAM', href: 'https://www.instagram.com/sayan.gfx_/' },
    { label: 'LINKEDIN', href: 'https://www.linkedin.com/in/sayan-srsvti/' },
    { label: 'BEHANCE', href: 'https://www.behance.net/85c0726c' },
  ];

  return (
    <footer className="font-inter border-t border-[var(--color-border)]" style={{ paddingTop: 'clamp(40px, 8vh, 80px)', paddingBottom: 'clamp(40px, 8vh, 80px)' }}>
      <div className="site-container">
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-4 mb-20 md:mb-32">
            
            {/* Left — Contact */}
            <div className="md:col-span-4 flex flex-col items-start uppercase">
              <span className="text-xs tracking-widest text-[#666666] font-bold" style={{ marginBottom: 'clamp(20px, 4vw, 32px)' }}>CONTACT:</span>
              <p className="text-[0.6875rem] font-bold tracking-widest leading-relaxed text-[#e5e5e5] max-w-[280px]" style={{ marginBottom: 'clamp(20px, 4vw, 32px)' }}>
                REACH OUT FOR FREELANCE COLLABORATIONS OR JUST TO SAY HI :)
              </p>
              <a
                href="https://cal.com/sayanhldr/visual-consultation" target="_blank" rel="noopener noreferrer"
                className="text-[0.625rem] font-bold tracking-widest mt-auto underline underline-offset-4 hover:text-gray-300 transition-colors"
              >
                EMAIL
              </a>
            </div>

            {/* Center — Socials */}
            <div className="md:col-span-4 flex flex-col items-start uppercase">
              <span className="text-xs tracking-widest text-[#666666] font-bold" style={{ marginBottom: 'clamp(20px, 4vw, 32px)' }}>SOCIALS:</span>
              <div className="flex flex-col" style={{ gap: '16px' }}>
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[0.625rem] font-bold tracking-widest w-fit underline underline-offset-4 hover:text-gray-300 transition-colors"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Right — Meta box */}
            <div className="md:col-span-4 flex justify-center md:justify-end mt-8 md:mt-0">
              <div className="w-[180px] h-[180px] border border-[#e5e5e5] flex flex-col uppercase text-[0.625rem] font-bold tracking-widest text-center">
                <div className="border-b border-[#e5e5e5] py-3 px-2 flex-1 flex items-center justify-center bg-[#0a0a0a] text-[#e5e5e5]">
                  CATALOGUED WORKS C.10
                </div>
                <div className="border-b border-[#e5e5e5] py-3 px-2 flex-[2] flex flex-col items-center justify-center gap-1 bg-[#0a0a0a] text-[#e5e5e5]">
                  <span>MOTION DESIGNER</span>
                  <span>AVAILABLE FOR WORK</span>
                  <span>BASED IN INDIA</span>
                </div>
                <div className="py-2 px-2 flex-1 flex items-center justify-center bg-[#d0d7d9] text-[#0a0a0a]">
                  SAYAN HALDER__©{year}
                </div>
              </div>
            </div>
            
          </div>
        </Reveal>

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 uppercase text-[0.625rem] font-bold tracking-widest text-[#e5e5e5] text-center" style={{ marginTop: 'clamp(40px, 8vh, 80px)' }}>
          <span>ALL RIGHTS RESERVED.</span>
          <span className="flex items-center justify-center gap-1">
            DESIGN BY ME, DEV BY RAYAN <span className="w-1.5 h-1.5 bg-[#e5e5e5] inline-block ml-1"></span><span className="w-1.5 h-1.5 bg-[#e5e5e5] inline-block"></span>
          </span>
        </div>
      </div>
    </footer>
  );
}
