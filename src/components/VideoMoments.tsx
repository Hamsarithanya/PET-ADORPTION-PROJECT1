import React from 'react';
import { PetProfile } from '../data/pets';

interface VideoMomentsProps {
  pets: PetProfile[];
  onAdopt: (petId: string) => void;
}

export const VideoMoments: React.FC<VideoMomentsProps> = ({ pets, onAdopt }) => {
  const featuredClips = pets.slice(0, 3);

  return (
    <section id="video-moments" className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-medium text-[#1B4332]">Foster Video Profiles</p>
            <h2 className="mt-1.5 font-display text-3xl font-semibold tracking-tight text-slate-900 [text-wrap:balance]">
              Watch how our companions settle in calm spaces
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            Every companion is filmed in quiet natural light alongside their studio portrait so you
            can observe posture, curiosity, and comfort before scheduling a visit.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          {featuredClips.map((pet) => (
            <div key={pet.id} className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
              <div className="aspect-[4/3] w-full overflow-hidden bg-slate-900">
                <video
                  src={pet.videoUrl}
                  poster={pet.imageUrl}
                  controls
                  loop
                  playsInline
                  aria-label={`${pet.name} foster video reel`}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between gap-4 bg-white p-5">
                <div className="flex items-center gap-3.5">
                  <img
                    src={pet.imageUrl}
                    alt={pet.imageAlt}
                    referrerPolicy="no-referrer"
                    className="h-12 w-12 rounded-lg border border-slate-200 object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-semibold text-slate-900 truncate">
                      {pet.name}
                    </h3>
                    <p className="text-xs text-slate-500 truncate">
                      {pet.breed} · {pet.ageLabel}
                    </p>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-slate-600">{pet.videoCaption}</p>

                <button
                  type="button"
                  onClick={() => onAdopt(pet.id)}
                  className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-900 whitespace-nowrap transition-colors duration-150 hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
                >
                  Select {pet.name} for Adoption
                </button>
              </div>
            </div>
          ))}
        </div>

        <div id="adoption-steps" className="mt-16 border-t border-slate-200 pt-12">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-900">
            How PetHouse Adoption Works
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
            <div>
              <p className="text-xs font-semibold text-[#1B4332] tabular-nums">01. Review Profiles</p>
              <h3 className="mt-2 font-display text-lg font-semibold text-slate-900">
                Filter by species and life stage
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Browse studio photos and foster video clips to narrow down a dog, cat, or rabbit
                whose daily energy fits your household schedule.
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#1B4332] tabular-nums">02. Submit Application</p>
              <h3 className="mt-2 font-display text-lg font-semibold text-slate-900">
                Share your home environment
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Complete the validated adoption form below with accurate contact details, housing
                setup, and care readiness. Our coordinators respond within 48 hours.
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#1B4332] tabular-nums">03. Meet &amp; Welcome Home</p>
              <h3 className="mt-2 font-display text-lg font-semibold text-slate-900">
                In-person introduction &amp; transition
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Visit our Portland sanctuary for a relaxed meet-and-greet, review veterinary
                records, and bring your new companion home with 14-day support.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
