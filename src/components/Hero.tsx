import React, { useRef, useState } from 'react';
import { ArrowRight, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { PetProfile } from '../data/pets';

interface HeroProps {
  featuredPet: PetProfile;
  onSelectPetForAdoption: (petId: string) => void;
  onInspectPet: (pet: PetProfile) => void;
}

export const Hero: React.FC<HeroProps> = ({
  featuredPet,
  onSelectPetForAdoption,
  onInspectPet,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  return (
    <section id="top" className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium text-[#1B4332]">
              Portland Companion Sanctuary · Open Tue–Sun
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.1] tracking-tight text-slate-900 [text-wrap:balance]">
              Meet your next companion in photo and motion.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600">
              Every PetHouse profile pairs studio photography with unhurried foster video clips so
              you can observe temperament before visiting. Filter by species or age, inspect full
              medical notes, and submit your adoption request online.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="#browse-pets"
                className="inline-flex items-center gap-2 rounded-lg bg-[#1B4332] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#143326] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
              >
                <span>Browse Adoptable Pets</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#adoption-form"
                className="text-sm font-semibold text-slate-900 whitespace-nowrap shrink-0 underline decoration-slate-300 underline-offset-4 transition-colors duration-150 hover:decoration-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4332]"
              >
                Open Adoption Form
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-200 lg:h-full">
                <video
                  ref={videoRef}
                  src={featuredPet.videoUrl}
                  poster={featuredPet.imageUrl}
                  autoPlay
                  loop
                  muted
                  playsInline
                  aria-label={`Featured video profile of ${featuredPet.name}`}
                  className="h-full w-full object-cover"
                />

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                  <div className="min-w-0 text-white">
                    <p className="text-xs font-medium text-slate-200">
                      Featured Video · {featuredPet.type} · {featuredPet.ageLabel}
                    </p>
                    <p className="mt-0.5 font-display text-xl font-semibold tracking-tight">
                      {featuredPet.name} — {featuredPet.breed}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label={isPlaying ? `Pause ${featuredPet.name} video` : `Play ${featuredPet.name} video`}
                      className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/95 text-slate-900 transition-colors duration-150 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      {isPlaying ? (
                        <Pause className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Play className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={toggleMute}
                      aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                      className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/95 text-slate-900 transition-colors duration-150 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      {isMuted ? (
                        <VolumeX className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Volume2 className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-slate-200 bg-white px-5 py-3.5">
                <button
                  type="button"
                  onClick={() => onInspectPet(featuredPet)}
                  className="text-sm font-medium text-slate-700 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
                >
                  Inspect full photo &amp; bio
                </button>
                <button
                  type="button"
                  onClick={() => onSelectPetForAdoption(featuredPet.id)}
                  className="text-sm font-semibold text-[#1B4332] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#143326] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
                >
                  Apply for {featuredPet.name}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-6 border-t border-slate-200 pt-8 md:grid-cols-4">
          <div>
            <p className="font-display text-2xl font-semibold text-slate-900 tabular-nums">420+</p>
            <p className="mt-1 text-sm text-slate-600">Pets placed in permanent homes</p>
          </div>
          <div>
            <p className="font-display text-2xl font-semibold text-slate-900 tabular-nums">100%</p>
            <p className="mt-1 text-sm text-slate-600">Vet examined and vaccinated</p>
          </div>
          <div>
            <p className="font-display text-2xl font-semibold text-slate-900 tabular-nums">48 hrs</p>
            <p className="mt-1 text-sm text-slate-600">Standard application review</p>
          </div>
          <div>
            <p className="font-display text-2xl font-semibold text-slate-900 tabular-nums">14 days</p>
            <p className="mt-1 text-sm text-slate-600">Post-adoption guidance check-ins</p>
          </div>
        </div>
      </div>
    </section>
  );
};
