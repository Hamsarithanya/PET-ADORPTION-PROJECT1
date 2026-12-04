/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { AgeGroup, PETS, PetProfile, PetType } from './data/pets';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PetCard } from './components/PetCard';
import { VideoMoments } from './components/VideoMoments';
import { AdoptionForm, AdoptionReceipt } from './components/AdoptionForm';
import { PetDetailModal } from './components/PetDetailModal';
import { Footer } from './components/Footer';

const TYPE_FILTERS: Array<'All' | PetType> = ['All', 'Dog', 'Cat', 'Rabbit'];
const AGE_FILTERS: Array<'All' | AgeGroup> = ['All', 'Baby', 'Young', 'Adult', 'Senior'];

const AGE_DESCRIPTIONS: Record<'All' | AgeGroup, string> = {
  All: 'All Ages',
  Baby: 'Baby (< 1 yr)',
  Young: 'Young (1–3 yrs)',
  Adult: 'Adult (3–6 yrs)',
  Senior: 'Senior (7+ yrs)',
};

export default function App() {
  const [selectedType, setSelectedType] = useState<'All' | PetType>('All');
  const [selectedAge, setSelectedAge] = useState<'All' | AgeGroup>('All');
  const [activeModalPet, setActiveModalPet] = useState<PetProfile | null>(null);
  const [selectedPetIdForForm, setSelectedPetIdForForm] = useState<string>(PETS[0].id);
  const [submittedPetIds, setSubmittedPetIds] = useState<Record<string, AdoptionReceipt>>({});

  const filteredPets = useMemo(() => {
    return PETS.filter((pet) => {
      const matchesType = selectedType === 'All' || pet.type === selectedType;
      const matchesAge = selectedAge === 'All' || pet.ageGroup === selectedAge;
      return matchesType && matchesAge;
    });
  }, [selectedType, selectedAge]);

  const scrollToAdoptionForm = (petId?: string) => {
    if (petId) {
      setSelectedPetIdForForm(petId);
    }
    const formSection = document.getElementById('adoption-form');
    formSection?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleApplicationSubmitted = (petId: string, receipt: AdoptionReceipt) => {
    setSubmittedPetIds((prev) => ({
      ...prev,
      [petId]: receipt,
    }));
  };

  const resetFilters = () => {
    setSelectedType('All');
    setSelectedAge('All');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      <Header onAdoptClick={() => scrollToAdoptionForm()} />

      <main>
        <Hero
          featuredPet={PETS[0]}
          onSelectPetForAdoption={(petId) => scrollToAdoptionForm(petId)}
          onInspectPet={(pet) => setActiveModalPet(pet)}
        />

        <section id="browse-pets" className="mx-auto max-w-6xl px-6 py-16">
          <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-end">
            <div>
              <p className="text-sm font-medium text-[#1B4332]">Adoptable Companions</p>
              <h2 className="mt-1.5 font-display text-3xl font-semibold tracking-tight text-slate-900 [text-wrap:balance]">
                Browse pets by species and age
              </h2>
            </div>

            <p className="text-sm text-slate-600 tabular-nums">
              Showing <strong className="font-semibold text-slate-900">{filteredPets.length}</strong> of{' '}
              <strong className="font-semibold text-slate-900">{PETS.length}</strong> companions
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
              <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">
                Filter by Type
              </span>
              <div
                role="group"
                aria-label="Filter pets by type"
                className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1"
              >
                {TYPE_FILTERS.map((type) => {
                  const isActive = selectedType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setSelectedType(type)}
                      className={`rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                        isActive
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {type === 'All' ? 'All Pets' : `${type}s`}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
              <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">
                Filter by Age
              </span>
              <div
                role="group"
                aria-label="Filter pets by age"
                className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1"
              >
                {AGE_FILTERS.map((age) => {
                  const isActive = selectedAge === age;
                  return (
                    <button
                      key={age}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setSelectedAge(age)}
                      className={`rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                        isActive
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {AGE_DESCRIPTIONS[age]}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {filteredPets.length === 0 ? (
            <div className="mt-10 rounded-xl border border-slate-200 bg-white px-6 py-14 text-center">
              <p className="font-display text-xl font-semibold text-slate-900">
                No pets match both filters
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
                There are currently no {selectedAge.toLowerCase()} {selectedType.toLowerCase()}s
                listed. Reset filters to view all {PETS.length} available companions.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#1B4332] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#143326] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Reset Filters</span>
              </button>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredPets.map((pet) => (
                <PetCard
                  key={pet.id}
                  pet={pet}
                  isAdopted={Boolean(submittedPetIds[pet.id])}
                  onInspect={(p) => setActiveModalPet(p)}
                  onAdopt={(petId) => scrollToAdoptionForm(petId)}
                />
              ))}
            </div>
          )}
        </section>

        <VideoMoments
          pets={PETS}
          onAdopt={(petId) => scrollToAdoptionForm(petId)}
        />

        <AdoptionForm
          pets={PETS}
          selectedPetId={selectedPetIdForForm}
          onSelectPetId={setSelectedPetIdForForm}
          onApplicationSubmitted={handleApplicationSubmitted}
        />
      </main>

      <Footer />

      <PetDetailModal
        pet={activeModalPet}
        isAdopted={activeModalPet ? Boolean(submittedPetIds[activeModalPet.id]) : false}
        onClose={() => setActiveModalPet(null)}
        onAdopt={(petId) => scrollToAdoptionForm(petId)}
      />
    </div>
  );
}
