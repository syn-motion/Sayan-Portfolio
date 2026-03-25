'use client';

import Image from 'next/image';
import { projects } from '@/data/projects';
import Reveal from '@/components/ScrollReveal';

export default function Work() {
  const gridClasses = [
    'md:col-start-1 md:col-span-1', // row 1 (2 items)
    'md:col-start-3 md:col-span-1', 
    'md:col-start-1 md:col-span-1', // row 2 (3 items)
    'md:col-start-2 md:col-span-1', 
    'md:col-start-4 md:col-span-1', 
    'md:col-start-2 md:col-span-1', // row 3 (2 items)
    'md:col-start-4 md:col-span-1', 
    'md:col-start-1 md:col-span-1', // row 4 (3 items)
    'md:col-start-2 md:col-span-1', 
    'md:col-start-3 md:col-span-1', 
  ];

  return (
    <section id="work" className="border-t border-[var(--color-border)]" style={{ paddingTop: 'clamp(40px, 6vh, 50px)', paddingBottom: 'clamp(40px, 8vh, 60px)' }}>
      <div className="site-container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-x-6 md:gap-x-12 xl:gap-x-16 gap-y-8 md:gap-y-10 xl:gap-y-12">
          {projects.map((project, i) => (
            <div key={project.id} className={gridClasses[i] || 'md:col-span-1'}>
              <Reveal delay={(i % 3) * 0.1}>
                <article className="project-card group cursor-pointer flex flex-col h-full">
                  {/* Number + Title block like Amine */}
                  <div className="flex items-start gap-4 mb-3">
                    <span className="font-inter text-2xl md:text-3xl font-bold tracking-tight text-[var(--color-white)] leading-none line-clamp-1">
                      {project.number}
                    </span>
                    <div className="flex flex-col">
                      <h3 className="text-[0.6875rem] font-bold tracking-widest text-[var(--color-white)] uppercase mb-0.5 line-clamp-1">
                        {project.title}
                      </h3>
                      <span className="text-[0.625rem] font-medium tracking-widest text-[var(--color-text-dim)] uppercase line-clamp-1">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  {/* Edge-to-edge Image within grid cell */}
                  <div className="project-card-image relative w-full flex-grow bg-[var(--color-border)]"
                       style={{ aspectRatio: '16 / 10' }}>
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      priority={i < 4}
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                    />
                  </div>
                </article>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
