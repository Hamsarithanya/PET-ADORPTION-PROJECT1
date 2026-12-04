import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-6 py-10 md:flex-row md:items-center">
        <div>
          <p className="font-display text-lg font-semibold text-slate-900">PetHouse</p>
          <p className="mt-1 text-xs text-slate-500">
            418 Willowbrook Lane, Portland · Open Tue–Sun 10:00 AM – 6:00 PM
          </p>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-6 text-sm text-slate-600">
          <a href="#browse-pets" className="hover:text-slate-900 transition-colors">
            Browse Pets
          </a>
          <a href="#video-moments" className="hover:text-slate-900 transition-colors">
            Video Moments
          </a>
          <a href="#adoption-steps" className="hover:text-slate-900 transition-colors">
            How It Works
          </a>
          <a href="#adoption-form" className="hover:text-slate-900 transition-colors">
            Adoption Form
          </a>
        </nav>

        <p className="text-xs text-slate-500">
          © {new Date().getFullYear()} PetHouse Sanctuary
        </p>
      </div>
    </footer>
  );
};
