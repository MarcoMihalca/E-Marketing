import { useState } from 'react';
import {
  GAME_GENRES,
  ICONIC_GAMES,
  type GameGenre,
} from '../data/campaign';

export function GameLibrary() {
  const [selectedGenre, setSelectedGenre] = useState<GameGenre>('Toate');

  const visibleGames =
    selectedGenre === 'Toate'
      ? ICONIC_GAMES
      : ICONIC_GAMES.filter((game) => game.genre === selectedGenre);

  const countForGenre = (genre: GameGenre) =>
    genre === 'Toate'
      ? ICONIC_GAMES.length
      : ICONIC_GAMES.filter((game) => game.genre === genre).length;

  return (
    <section
      id="jocuri"
      className="scroll-mt-20 bg-[#0A0C10] py-20 text-[#F4F5F8] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display break-words text-[clamp(1.5rem,5.5vw,2.25rem)] font-bold leading-tight text-white">
              O librărie care a transformat consola într-un obiect de cult
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#B8C1D4]">
              De la JRPG-uri monumentale și titluri first-party construite
              pentru senzorii Vita, până la explozia scenei indie portabile.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filtrează jocurile după gen"
            className="flex flex-wrap gap-2"
          >
            {GAME_GENRES.map((genre) => {
              const active = selectedGenre === genre;
              return (
                <button
                  key={genre}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedGenre(genre)}
                  className={`rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
                    active
                      ? 'bg-[#0050FF] text-white'
                      : 'border border-[#232A38] bg-[#131720] text-[#C8D0E0] hover:border-[#F4F5F8] hover:text-white'
                  }`}
                >
                  {genre}{' '}
                  <span className="spec-mono ml-1 text-xs opacity-80">
                    ({countForGenre(genre)})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          Se afișează {visibleGames.length} jocuri pentru categoria {selectedGenre}.
        </p>

        <ul className="mt-12 divide-y divide-[#232A38] border-y border-[#232A38]">
          {visibleGames.map((game) => (
            <li
              key={game.id}
              className="grid gap-4 py-7 md:grid-cols-12 md:items-baseline"
            >
              <div className="md:col-span-4">
                <h3 className="font-display text-xl font-semibold text-white">
                  {game.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#95A0B8]">
                  {game.studio} ·{' '}
                  <span className="spec-mono text-[#C2CADB]">{game.year}</span>
                </p>
              </div>

              <p className="max-w-[60ch] text-base leading-relaxed text-[#C2CADB] md:col-span-5">
                {game.summary}
              </p>

              <div className="md:col-span-3 md:text-right">
                <span className="inline-block rounded-md border border-[#232A38] bg-[#131720] px-3 py-1.5 text-xs font-medium text-[#DCE6FF]">
                  {game.vitaFeature}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
