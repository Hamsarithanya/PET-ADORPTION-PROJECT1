import React, { useEffect } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { PetProfile } from '../data/pets';

interface PetDetailModalProps {
  pet: PetProfile | null;
  isAdopted: boolean;
  onClose: () => void;
  onAdopt: (petId: string) => void;
}

export const PetDetailModal: React.FC<PetDetailModalProps> = ({
  pet,
  isAdopted,
  onClose,
  onAdopt,
}) => {
  useEffect(() => {
    if (!pet) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [pet, onClose]);

  if (!pet) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pet-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
          <div>
            <p className="text-xs font-medium text-slate-500">
              {pet.type} · {pet.breed} · {pet.ageLabel}
            </p>
            <h2 id="pet-modal-title" className="font-display text-2xl font-semibold text-slate-900">
              {pet.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${pet.name} profile`}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors duration-150 hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8 p-6 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <div>
              <p className="mb-2 text-xs font-semibold text-slate-500">
                Portrait Photography
              </p>
              <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
                <img
                  src={pet.imageUrl}
                  alt={pet.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-semibold text-slate-500">
                Foster Video Profile
              </p>
              <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-900">
                <video
                  src={pet.videoUrl}
                  poster={pet.imageUrl}
                  controls
                  loop
                  playsInline
                  aria-label={`Video profile for ${pet.name}`}
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-2 text-xs text-slate-500">{pet.videoCaption}</p>
            </div>
          </div>

          <div className="flex flex-col justify-between space-y-6 lg:col-span-5">
            <div className="space-y-5">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">Temperament &amp; Story</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{pet.summary}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{pet.careNotes}</p>
              </div>

              <dl className="divide-y divide-slate-100 border-y border-slate-200 text-sm">
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-slate-500">Age Group</dt>
                  <dd className="font-medium text-slate-900">
                    {pet.ageLabel} ({pet.ageGroup})
                  </dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-slate-500">Gender &amp; Weight</dt>
                  <dd className="font-medium text-slate-900 tabular-nums">
                    {pet.gender} · {pet.weight}
                  </dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-slate-500">Health Check</dt>
                  <dd className="font-medium text-slate-900">
                    {pet.vaccinated ? 'Vaccinated & Microchipped' : 'In Progress'}
                  </dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-slate-500">House Trained</dt>
                  <dd className="font-medium text-slate-900">
                    {pet.houseTrained ? 'Yes' : 'Learning'}
                  </dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-slate-500">Adoption Fee</dt>
                  <dd className="font-semibold text-slate-900 tabular-nums">
                    ${pet.adoptionFee}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="space-y-3 pt-2">
              {isAdopted && (
                <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                  <span>An adoption inquiry for {pet.name} has been submitted this session.</span>
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  onAdopt(pet.id);
                  onClose();
                }}
                className="w-full rounded-lg bg-[#1B4332] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#143326] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
              >
                Adopt {pet.name}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
