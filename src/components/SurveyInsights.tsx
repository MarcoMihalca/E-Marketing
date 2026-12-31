import { useRef, useState, type KeyboardEvent } from 'react';
import {
  OPEN_SUGGESTIONS,
  SURVEY_META,
  SURVEY_METRICS,
  SURVEY_TABS,
} from '../data/survey';
import { ArrowUpRightIcon } from './Icons';

export function SurveyInsights() {
  const [activeId, setActiveId] = useState(SURVEY_TABS[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeIndex = Math.max(
    0,
    SURVEY_TABS.findIndex((tab) => tab.id === activeId)
  );
  const activeTab = SURVEY_TABS[activeIndex] ?? SURVEY_TABS[0];

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;

    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % SURVEY_TABS.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + SURVEY_TABS.length) % SURVEY_TABS.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = SURVEY_TABS.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      setActiveId(SURVEY_TABS[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="sondaj"
      className="scroll-mt-20 bg-[#0A0C10] py-20 text-[#F4F5F8] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display break-words text-[clamp(1.5rem,5.5vw,2.25rem)] font-bold leading-tight text-white">
              Ce își doresc și ce spun gamerii
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#B8C1D4]">
              {SURVEY_META.totalRespondents !== null
                ? `Rezultatele centralizate din ${SURVEY_META.totalRespondents} răspunsuri reale colectate anonim prin Google Forms (${SURVEY_META.totalQuestions} întrebări, ~${SURVEY_META.estimatedDuration}).`
                : `Structura de mai jos reflectă întrebările din studiul nostru academic de piață anonim (${SURVEY_META.totalQuestions} întrebări, ~${SURVEY_META.estimatedDuration}). Răspunsurile și sugestiile sunt adăugate exclusiv după colectarea datelor reale.`}
            </p>
          </div>

          <a
            href={SURVEY_META.formUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-md bg-[#0050FF] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0040CC]"
          >
            Completează formularul
            <ArrowUpRightIcon className="h-4 w-4" />
            <span className="sr-only"> (se deschide în filă nouă)</span>
          </a>
        </div>

        <dl className="mt-10 grid grid-cols-1 divide-y divide-[#232A38] border-y border-[#232A38] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5 lg:divide-x">
          <div className="flex flex-col py-5 sm:pr-6">
            <dt className="text-xs font-medium text-[#95A0B8] lg:min-h-[2rem]">Respondenți</dt>
            <dd
              className={`spec-mono mt-2 text-2xl font-semibold ${
                SURVEY_META.totalRespondents !== null
                  ? 'text-white'
                  : 'text-[#95A0B8]'
              }`}
            >
              {SURVEY_META.totalRespondents ?? '—'}
            </dd>
            <p className="mt-1.5 text-xs text-[#95A0B8]">
              {SURVEY_META.lastUpdated
                ? `Actualizat: ${SURVEY_META.lastUpdated}`
                : 'În așteptarea datelor'}
            </p>
          </div>

          {SURVEY_METRICS.map((metric) => (
            <div key={metric.id} className="flex flex-col py-5 sm:pr-6 lg:px-6">
              <dt className="text-xs font-medium text-[#95A0B8] lg:min-h-[2rem]">
                <span className="spec-mono text-[#DCE6FF]">
                  {metric.questionRef}
                </span>{' '}
                · {metric.label}
              </dt>
              <dd
                className={`spec-mono mt-2 text-2xl font-semibold ${
                  metric.value !== null ? 'text-white' : 'text-[#95A0B8]'
                }`}
              >
                {metric.value ?? '—'}
              </dd>
              <p className="mt-1.5 text-xs text-[#95A0B8]">{metric.hint}</p>
            </div>
          ))}
        </dl>

        <div className="mt-12">
          <div
            role="tablist"
            aria-label="Categorii din studiul de piață PS Vita"
            className="flex flex-wrap gap-2"
          >
            {SURVEY_TABS.map((tab, index) => {
              const isSelected = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`survey-tab-${tab.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  aria-selected={isSelected}
                  aria-controls={`survey-panel-${tab.id}`}
                  onClick={() => setActiveId(tab.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className={`rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
                    isSelected
                      ? 'bg-white text-[#0A0C10]'
                      : 'border border-[#232A38] bg-[#131720] text-[#C8D0E0] hover:border-[#F4F5F8] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div
            id={`survey-panel-${activeTab.id}`}
            role="tabpanel"
            tabIndex={0}
            aria-labelledby={`survey-tab-${activeTab.id}`}
            className="mt-6 border-t border-[#232A38] pt-8"
          >
            <p className="max-w-[65ch] text-base leading-relaxed text-[#C2CADB]">
              {activeTab.summary}
            </p>

            <div className="mt-8 grid gap-10 lg:grid-cols-2">
              {activeTab.questions.map((question, qIndex) => {
                const isLastOdd =
                  activeTab.questions.length % 2 === 1 &&
                  qIndex === activeTab.questions.length - 1;

                return (
                <div
                  key={question.id}
                  className={`border-t border-[#232A38] pt-5 ${
                    isLastOdd ? 'lg:col-span-2' : ''
                  }`}
                >
                  <div className={isLastOdd ? '' : 'lg:min-h-[4.25rem]'}>
                    <h3 className="text-base font-semibold leading-snug text-white">
                      <span className="spec-mono mr-2 text-sm text-[#DCE6FF]">
                        {question.code}
                      </span>
                      {question.prompt}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#95A0B8]">
                      {question.typeLabel}
                    </p>
                  </div>

                  <ul
                    className={`mt-5 divide-y divide-[#1A202E] ${
                      isLastOdd
                        ? 'lg:grid lg:grid-cols-2 lg:gap-x-10 lg:divide-y-0'
                        : ''
                    }`}
                  >
                    {question.options.map((option) => {
                      const hasValue = option.percentage !== null;
                      const clampedPct = hasValue
                        ? Math.max(0, Math.min(100, option.percentage ?? 0))
                        : 0;

                      return (
                        <li
                          key={option.label}
                          className={`py-3 ${
                            isLastOdd ? 'lg:border-b lg:border-[#1A202E]' : ''
                          }`}
                        >
                          <div className="flex items-baseline justify-between gap-4">
                            <span className="text-sm text-[#E4E8F1]">
                              {option.label}
                            </span>
                            <span
                              className={`spec-mono shrink-0 text-xs ${
                                hasValue
                                  ? 'font-semibold text-white'
                                  : 'text-[#95A0B8]'
                              }`}
                            >
                              {hasValue
                                ? option.count !== null
                                  ? `${clampedPct}% (${option.count})`
                                  : `${clampedPct}%`
                                : '—'}
                            </span>
                          </div>
                          <div
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#19202E]"
                          >
                            {hasValue && (
                              <div
                                className="h-full rounded-full bg-[#0050FF] transition-all duration-300"
                                style={{ width: `${clampedPct}%` }}
                              />
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-[#232A38] pt-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-baseline">
            <h3 className="font-display text-xl font-semibold text-white">
              <span className="spec-mono mr-2 text-base font-medium text-[#DCE6FF]">
                Î29
              </span>
              Sugestii deschise pentru promovarea PS Vita
            </h3>
            <span className="text-xs text-[#95A0B8]">
              Răspunsuri anonime din formular
            </span>
          </div>

          {OPEN_SUGGESTIONS.length > 0 ? (
            <ul className="mt-6 divide-y divide-[#232A38] border-y border-[#232A38]">
              {OPEN_SUGGESTIONS.map((item) => (
                <li
                  key={item.id}
                  className="grid gap-3 py-6 md:grid-cols-12 md:items-baseline"
                >
                  <blockquote className="text-base leading-relaxed text-[#E8ECF5] md:col-span-9">
                    &bdquo;{item.quote}&rdquo;
                  </blockquote>
                  {item.context && (
                    <p className="text-xs text-[#95A0B8] md:col-span-3 md:text-right">
                      {item.context}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-6 flex flex-col justify-between gap-5 rounded-xl border border-dashed border-[#2C3548] bg-[#131720]/70 p-6 sm:p-8 md:flex-row md:items-center">
              <div className="max-w-[60ch]">
                <p className="text-base font-medium text-[#E4E8F1]">
                  Niciun răspuns publicat încă.
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#95A0B8]">
                  Sugestiile primite la întrebarea deschisă „Ce sugestii aveți
                  pentru promovarea consolei PlayStation Vita?” vor fi afișate
                  aici anonimizat după centralizarea chestionarului.
                </p>
              </div>
              <a
                href={SURVEY_META.formUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit shrink-0 items-center gap-2 rounded-md border border-[#DCE6FF]/40 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-[#0A0C10]"
              >
                Trimite sugestia ta
                <ArrowUpRightIcon className="h-4 w-4" />
                <span className="sr-only"> (se deschide în filă nouă)</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
