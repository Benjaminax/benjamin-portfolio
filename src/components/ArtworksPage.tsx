import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import notOnlyEyesImg from './assets/artworks/not-only-eyes-can-see.jpg';
import alterEgoImg from './assets/artworks/alter-ego.jpg';
import afroParadigmImg from './assets/artworks/afro-paradigm.jpg';
import knotTheoryImg from './assets/artworks/knot-theory.jpg';
import fracturedEgoImg from './assets/artworks/fractured-ego.jpg';
import afronautsImg from './assets/artworks/afronauts.jpg';
import cubistStrikerImg from './assets/artworks/cubist-striker.jpg';
import rootsCrownCoverImg from './assets/artworks/roots-crown-cover.jpg';
import rootsCrownPhase1Img from './assets/artworks/roots-crown-phase-1.jpg';
import rootsCrownPhase2Img from './assets/artworks/roots-crown-phase-2.jpg';
import duoLineStudyImg from './assets/artworks/duo-line-study.jpg';
import academyDuoImg from './assets/artworks/academy-duo.jpg';
import opticBlastImg from './assets/artworks/optic-blast.jpg';
import crescentKnightImg from './assets/artworks/crescent-knight.jpg';
import miles42Img from './assets/artworks/miles-42.jpg';
import peaceSignImg from './assets/artworks/peace-sign.jpg';
import voltCharacterSheetImg from './assets/artworks/volt-character-sheet.jpg';

interface ArtworkPhase {
  label: string;
  image: string;
}

interface ArtworkItem {
  title: string;
  medium: string;
  category: 'collage' | 'sketches';
  description: string;
  accent: string;
  phases: ArtworkPhase[];
}

const ARTWORKS: ArtworkItem[] = [
  {
    title: 'Not Only Eyes Can See',
    medium: 'Minimalist Portrait',
    category: 'collage',
    description: 'Silhouette study exploring perception beyond sight, anchored by a crimson bar.',
    accent: '#8b1e24',
    phases: [{ label: 'Final', image: notOnlyEyesImg }],
  },
  {
    title: 'Alter Ego.',
    medium: 'Mixed-Media Collage',
    category: 'collage',
    description: 'High-contrast archival collage layering Independence Square and "Our Freedom Now" headlines.',
    accent: '#b4532a',
    phases: [{ label: 'Final', image: alterEgoImg }],
  },
  {
    title: 'Afro-Paradigm.',
    medium: 'Digital Illustration',
    category: 'collage',
    description: 'Reaching toward the Gye Nyame moon — heritage, aspiration, and cosmic perspective.',
    accent: '#c89b3c',
    phases: [{ label: 'Final', image: afroParadigmImg }],
  },
  {
    title: 'Knot Theory.',
    medium: 'Editorial Grid',
    category: 'collage',
    description: 'Nine-frame sculptural hair study celebrating geometry, rhythm, and crown forms.',
    accent: '#92400e',
    phases: [{ label: 'Final', image: knotTheoryImg }],
  },
  {
    title: 'Fractured Ego.',
    medium: 'Stipple Portrait',
    category: 'collage',
    description: 'Split-profile contrast between stippled detail and negative space.',
    accent: '#4b5563',
    phases: [{ label: 'Final', image: fracturedEgoImg }],
  },
  {
    title: 'Afronauts.',
    medium: 'Afrofuturist Collage',
    category: 'collage',
    description: 'Halftone explorer draped in royal kente cloth and holding a traditional staff.',
    accent: '#d97706',
    phases: [{ label: 'Final', image: afronautsImg }],
  },
  {
    title: 'Football Abstract Logic',
    medium: 'Cubist Study',
    category: 'collage',
    description: 'Abstract geometric planes of red, ochre, and slate capturing the rhythm and logic of football.',
    accent: '#dc2626',
    phases: [{ label: 'Final', image: cubistStrikerImg }],
  },
  {
    title: 'Roots & Crown',
    medium: 'Digital & Ink Study',
    category: 'sketches',
    description: 'Dual profile portrait with afro pick and patterned sash — from contour linework and shaded ink to the gold-and-ebony edition.',
    accent: '#ca8a04',
    phases: [
      { label: 'Cover · Final', image: rootsCrownCoverImg },
      { label: 'Phase 1 · Linework', image: rootsCrownPhase1Img },
      { label: 'Phase 2 · Shaded Ink', image: rootsCrownPhase2Img },
    ],
  },
  {
    title: 'Prowler (Miles Morales)',
    medium: 'Character Illustration',
    category: 'sketches',
    description: 'Inspired by Earth-42 in Spider-Man: Across & Beyond the Spider-Verse — Miles facing his Prowler counterpart while fighting to save his father.',
    accent: '#7e22ce',
    phases: [{ label: 'Final', image: miles42Img }],
  },
  {
    title: 'Static Shock Reimagined',
    medium: 'Character Design',
    category: 'sketches',
    description: 'A modern reimagining of Static Shock — expression studies, linework turnaround, and full-color lightning pose.',
    accent: '#0284c7',
    phases: [{ label: 'Final', image: voltCharacterSheetImg }],
  },
  {
    title: 'Study of Campus Life',
    medium: 'Ink Line Art',
    category: 'sketches',
    description: 'A visual study of campus life capturing everyday energy and brotherhood in bold angular linework.',
    accent: '#0d9488',
    phases: [{ label: 'Final', image: duoLineStudyImg }],
  },
  {
    title: 'Jinx & Ekko (Arcane)',
    medium: 'Character Sketch',
    category: 'sketches',
    description: 'Clean character line study of Arcane’s Jinx and Ekko, exploring expression and silhouette.',
    accent: '#e11d48',
    phases: [{ label: 'Final', image: academyDuoImg }],
  },
  {
    title: 'Cyclops (X-Men: Doomsday)',
    medium: 'Pencil & Ink Sketch',
    category: 'sketches',
    description: 'Sketch of Cyclops from X-Men inspired by the Doomsday trailer, with foreshortened pose and cross-hatched shading.',
    accent: '#b91c1c',
    phases: [{ label: 'Final', image: opticBlastImg }],
  },
  {
    title: 'Moon Knight',
    medium: 'Ink Sketch',
    category: 'sketches',
    description: 'Portrait study based on Moon Knight with split mask, crescent emblem, and rough graphite construction lines.',
    accent: '#334155',
    phases: [{ label: 'Final', image: crescentKnightImg }],
  },
  {
    title: 'Peace Sign',
    medium: 'Stylized Line Art',
    category: 'sketches',
    description: 'Clean geometric cartoon character study with bold contour lines.',
    accent: '#059669',
    phases: [{ label: 'Final', image: peaceSignImg }],
  },
];

type ArtworkFilter = 'all' | 'collage' | 'sketches' | 'phases';

const FILTER_OPTIONS: { id: ArtworkFilter; label: string }[] = [
  { id: 'all', label: 'All Works' },
  { id: 'collage', label: 'Collage & Digital' },
  { id: 'sketches', label: 'Sketches & Character' },
  { id: 'phases', label: 'Multi-Phase' },
];

const displayFont: React.CSSProperties = {
  fontFamily:
    "'Neue Helvetica Georgian 55 Roman', 'Neue Helvetica Georgian', 'Helvetica Neue', Helvetica, 'Plus Jakarta Sans', Arial, sans-serif",
};

const bodyFont: React.CSSProperties = {
  fontFamily: "'Neue Montreal', 'Neue Helvetica Georgian 55 Roman', 'Helvetica Neue', Helvetica, sans-serif",
};

export const ArtworksPage: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [phaseIndices, setPhaseIndices] = useState<Record<number, number>>({});
  const [filter, setFilter] = useState<ArtworkFilter>('all');

  const filteredArtworks = ARTWORKS.map((art, originalIndex) => ({ art, originalIndex })).filter(
    ({ art }) => {
      if (filter === 'all') return true;
      if (filter === 'phases') return art.phases.length > 1;
      return art.category === filter;
    },
  );

  const getPhaseIndex = (artIndex: number) => phaseIndices[artIndex] ?? 0;

  const setPhaseIndex = (artIndex: number, phaseIndex: number) => {
    setPhaseIndices((prev) => ({ ...prev, [artIndex]: phaseIndex }));
  };

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedIndex(null);
      else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % ARTWORKS.length));
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + ARTWORKS.length) % ARTWORKS.length,
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  const activeArtwork = selectedIndex !== null ? ARTWORKS[selectedIndex] : null;
  const activePhaseIndex = selectedIndex !== null ? getPhaseIndex(selectedIndex) : 0;
  const activePhase = activeArtwork ? activeArtwork.phases[activePhaseIndex] ?? activeArtwork.phases[0] : null;

  return (
    <div className="bg-white text-[#1c1d20] relative z-10">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 pt-36 sm:pt-44 pb-12 sm:pb-16 border-b border-black/10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-[11px] uppercase tracking-[0.22em] text-gray-500 mb-4 block font-medium" style={bodyFont}>
              Visual Art / Digital, Collage &amp; Ink
            </span>
            <h1
              className="text-4xl sm:text-6xl md:text-7xl font-normal tracking-[-0.04em] leading-[1.02] text-[#1c1d20]"
              style={displayFont}
            >
              Visual studies in
              <br />
              identity &amp; form.
            </h1>
          </div>
          <p className="max-w-sm text-sm sm:text-base text-gray-600 leading-relaxed" style={bodyFont}>
            A curated gallery of digital collages, character sketches, and multi-phase studies.
          </p>
        </div>

        {/* Category filter */}
        <div className="mt-10 flex flex-wrap items-center gap-2">
          {FILTER_OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setFilter(option.id)}
              style={bodyFont}
              className={`rounded-full px-4 py-2 text-xs transition-colors cursor-pointer ${
                filter === option.id
                  ? 'bg-[#1c1d20] text-white'
                  : 'border border-black/15 text-gray-600 hover:border-black/40 hover:text-[#1c1d20]'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 py-14 sm:py-20 pb-28 sm:pb-36">
        <div className="mb-10 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-gray-400" style={bodyFont}>
          <span>Curated Archive</span>
          <span>{String(filteredArtworks.length).padStart(2, '0')} works</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-14">
          {filteredArtworks.map(({ art, originalIndex: index }, displayIdx) => {
            const currentPhaseIdx = getPhaseIndex(index);
            const currentPhase = art.phases[currentPhaseIdx] ?? art.phases[0];
            const hasMultiplePhases = art.phases.length > 1;

            return (
              <motion.article
                key={art.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.45, delay: (displayIdx % 2) * 0.06 }}
                className="group flex flex-col w-full h-full"
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  className="relative aspect-square w-full shrink-0 overflow-hidden bg-[#f4f4f5] shadow-sm transition-shadow duration-500 group-hover:shadow-xl cursor-pointer text-left focus:outline-none"
                >
                  <img
                    src={currentPhase.image}
                    alt={`${art.title} (${currentPhase.label})`}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                  {hasMultiplePhases && (
                    <span
                      className="absolute top-3 right-3 rounded-full bg-[#141516]/85 px-3 py-1 text-[11px] text-white backdrop-blur-sm"
                      style={bodyFont}
                    >
                      {art.phases.length} phases
                    </span>
                  )}
                </button>

                <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-black/10 pb-4">
                  <div className="flex items-baseline gap-3">
                    <span className="text-xs" style={{ ...bodyFont, color: art.accent }}>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedIndex(index)}
                      className="text-left text-2xl sm:text-3xl font-normal tracking-tight text-[#1c1d20] transition-opacity group-hover:opacity-75 cursor-pointer"
                      style={displayFont}
                    >
                      {art.title}
                    </button>
                  </div>
                  <span className="shrink-0 text-xs sm:text-sm text-gray-500" style={bodyFont}>
                    {art.medium}
                  </span>
                </div>

                <p className="mt-3 text-sm text-gray-600 leading-relaxed" style={bodyFont}>
                  {art.description}
                </p>

                {hasMultiplePhases && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {art.phases.map((phase, pIdx) => (
                      <button
                        key={phase.label}
                        type="button"
                        onClick={() => setPhaseIndex(index, pIdx)}
                        className={`rounded-full px-3 py-1 text-xs transition-colors cursor-pointer ${
                          currentPhaseIdx === pIdx
                            ? 'text-white'
                            : 'border border-black/15 text-gray-600 hover:border-black/40 hover:text-[#1c1d20]'
                        }`}
                        style={{
                          ...bodyFont,
                          ...(currentPhaseIdx === pIdx ? { backgroundColor: art.accent } : {}),
                        }}
                      >
                        {phase.label}
                      </button>
                    ))}
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {activeArtwork && activePhase && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-[110] bg-[#141516]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-3xl text-white"
            >
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-baseline gap-3">
                  <span className="text-xs" style={{ ...bodyFont, color: activeArtwork.accent }}>
                    {String(selectedIndex + 1).padStart(2, '0')} / {String(ARTWORKS.length).padStart(2, '0')}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-normal tracking-tight" style={displayFont}>
                    {activeArtwork.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Close artwork preview"
                  className="rounded-full border border-white/20 p-2 text-white/80 transition-colors hover:border-white/50 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="aspect-square max-h-[68dvh] w-full mx-auto overflow-hidden bg-black/40 border border-white/10">
                <img
                  src={activePhase.image}
                  alt={`${activeArtwork.title} (${activePhase.label})`}
                  className="h-full w-full object-contain"
                />
              </div>

              {activeArtwork.phases.length > 1 && (
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {activeArtwork.phases.map((phase, pIdx) => (
                    <button
                      key={phase.label}
                      type="button"
                      onClick={() => setPhaseIndex(selectedIndex, pIdx)}
                      className={`rounded-full px-3.5 py-1.5 text-xs transition-colors cursor-pointer ${
                        activePhaseIndex === pIdx
                          ? 'text-white font-medium'
                          : 'border border-white/20 text-white/75 hover:border-white/50 hover:text-white'
                      }`}
                      style={{
                        ...bodyFont,
                        ...(activePhaseIndex === pIdx ? { backgroundColor: activeArtwork.accent } : {}),
                      }}
                    >
                      {phase.label}
                    </button>
                  ))}
                </div>
              )}

              <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-white/70" style={bodyFont}>
                  {activeArtwork.description}
                </p>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((selectedIndex - 1 + ARTWORKS.length) % ARTWORKS.length)
                    }
                    aria-label="Previous artwork"
                    className="rounded-full border border-white/20 p-2.5 text-white/80 transition-colors hover:border-white/50 hover:text-white cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex((selectedIndex + 1) % ARTWORKS.length)}
                    aria-label="Next artwork"
                    className="rounded-full border border-white/20 p-2.5 text-white/80 transition-colors hover:border-white/50 hover:text-white cursor-pointer"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ArtworksPage;
