import React, { useState } from 'react';
import { Film, Image as ImageIcon, PawPrint } from 'lucide-react';
import { PetProfile } from '../data/pets';

interface PetCardProps {
  pet: PetProfile;
  isAdopted: boolean;
  onInspect: (pet: PetProfile) => void;
  onAdopt: (petId: string) => void;
}

export const PetCard: React.FC<PetCardProps> = ({
  pet,
  isAdopted,
  onInspect,
  onAdopt,
}) => {
  const [mediaMode, setMediaMode] = useState<'photo' | 'video'>('photo');
  const [imageError, setImageError] = useState(false);

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-transform duration-150 ease-out hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        {mediaMode === 'photo' ? (
          imageError ? (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 px-6 text-center">
              <PawPrint className="h-8 w-8 text-slate-400" aria-hidden="true" />
              <p className="mt-2 font-display text-lg font-medium text-slate-700">{pet.name}</p>
              <p className="text-xs text-slate-500">{pet.breed}</p>
            </div>
          ) : (
            <img
              src={pet.imageUrl}
              alt={pet.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.02]"
            />
          )
        ) : (
          <video
            src={pet.videoUrl}
            poster={pet.imageUrl}
            controls
            loop
            playsInline
            aria-label={`${pet.name} video profile`}
            className="h-full w-full object-cover bg-slate-900"
          />
        )}
      </div>

      <div className="flex items-center justify-between gap-3 border-b border-slate-100 bg-slate-50/70 px-5 py-2.5">
        <span className="text-xs font-medium text-slate-500">
          {mediaMode === 'photo' ? 'Studio Photo' : 'Video Clip'}
        </span>
        <div
          role="group"
          aria-label={`Switch media view for ${pet.name}`}
          className="inline-flex items-center rounded-md bg-slate-200/75 p-0.5"
        >
          <button
            type="button"
            onClick={() => setMediaMode('photo')}
            className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
              mediaMode === 'photo'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Photo</span>
          </button>
          <button
            type="button"
            onClick={() => setMediaMode('video')}
            className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
              mediaMode === 'video'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Film className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Video</span>
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-500">
          <span>
            {pet.type} · {pet.ageLabel} ({pet.ageGroup})
          </span>
          <span className="tabular-nums">${pet.adoptionFee} fee</span>
        </div>

        <div className="mt-1.5 flex items-baseline justify-between gap-2">
          <h3 className="font-display text-xl font-semibold text-slate-900">{pet.name}</h3>
          <span className="text-xs font-medium text-slate-500 truncate">{pet.breed}</span>
        </div>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600 line-clamp-3">
          {pet.summary}
        </p>

        <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-4 text-xs text-slate-500">
          <span>
            {pet.gender} · {pet.weight} · {pet.vaccinated ? 'Vaccinated' : 'Pending'}
          </span>
          {isAdopted && (
            <span className="font-semibold text-[#1B4332]">Application Sent</span>
          )}
        </div>

        <div className="mt-4 flex items-center gap-3">
          <button
            type="button"
            onClick={() => onInspect(pet)}
            className="flex-1 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
          >
            Full Profile
          </button>
          <button
            type="button"
            onClick={() => onAdopt(pet.id)}
            className="flex-1 rounded-lg bg-[#1B4332] px-3.5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#143326] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
          >
            {isAdopted ? 'Applied' : `Adopt ${pet.name}`}
          </button>
        </div>
      </div>
    </article>
  );
};
