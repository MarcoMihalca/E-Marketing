import { useState } from 'react';
import { assetUrl, HARDWARE_VIEWS, SPEC_ROWS } from '../data/campaign';

export function HardwareShowcase() {
  const [activeId, setActiveId] = useState(HARDWARE_VIEWS[0].id);
  const activeView =
    HARDWARE_VIEWS.find((view) => view.id === activeId) ?? HARDWARE_VIEWS[0];

  return (
    <section
      id="hardware"
      className="bg-[#F4F5F8] py-20 text-[#11141C] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold leading-tight text-[#11141C] sm:text-4xl">
            Două generații de design industrial japonez
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[#4A5266]">
            Fie că alegi contrastul profund al primei generații PCH-1000 OLED
            sau profilul subțire și practic al modelului PCH-2000 Slim, fiecare
            detaliu al consolei a fost construit pentru control precis.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <div
              role="tablist"
              aria-label="Unghiuri și modele PlayStation Vita"
              className="flex flex-wrap gap-2"
            >
              {HARDWARE_VIEWS.map((view) => {
                const isSelected = view.id === activeView.id;
                return (
                  <button
                    key={view.id}
                    type="button"
                    role="tab"
                    id={`tab-${view.id}`}
                    aria-selected={isSelected}
                    aria-controls={`panel-${view.id}`}
                    onClick={() => setActiveId(view.id)}
                    className={`rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
                      isSelected
                        ? 'bg-[#11141C] text-white'
                        : 'border border-[#D8DCE6] bg-white text-[#2E3546] hover:border-[#11141C]'
                    }`}
                  >
                    {view.label}
                  </button>
                );
              })}
            </div>

            <div
              id={`panel-${activeView.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${activeView.id}`}
              className="mt-5 overflow-hidden rounded-xl border border-[#D8DCE6] bg-white"
            >
              <div
                className={`flex aspect-[16/10] items-center justify-center p-6 sm:p-10 ${
                  activeView.isCutout ? 'bg-[#0E121A]' : 'bg-white'
                }`}
              >
                <img
                  key={activeView.id}
                  src={assetUrl(activeView.image)}
                  alt={activeView.alt}
                  className="animate-vita-reveal max-h-full w-auto max-w-full object-contain"
                />
              </div>

              <div className="border-t border-[#D8DCE6] p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-[#11141C]">
                    {activeView.model}
                  </h3>
                  <span className="spec-mono text-xs font-medium text-[#0050FF]">
                    {activeView.highlight}
                  </span>
                </div>
                <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-[#4A5266]">
                  {activeView.caption}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-x-auto rounded-xl border border-[#D8DCE6] bg-white">
              <div className="border-b border-[#D8DCE6] px-5 py-4">
                <h3 className="font-display text-base font-bold text-[#11141C]">
                  Comparație tehnică OLED vs. Slim
                </h3>
              </div>
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#D8DCE6] bg-[#F4F5F8] text-xs font-semibold text-[#4A5266]">
                    <th scope="col" className="px-5 py-3">
                      Specificație
                    </th>
                    <th scope="col" className="px-4 py-3">
                      PCH-1000
                    </th>
                    <th scope="col" className="px-4 py-3">
                      PCH-2000
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E7EAF1]">
                  {SPEC_ROWS.map((row) => (
                    <tr key={row.label} className="align-top">
                      <th
                        scope="row"
                        className="px-5 py-3.5 font-semibold text-[#11141C]"
                      >
                        {row.label}
                      </th>
                      <td className="spec-mono px-4 py-3.5 text-xs leading-relaxed text-[#384052]">
                        {row.oled}
                      </td>
                      <td className="spec-mono px-4 py-3.5 text-xs leading-relaxed text-[#384052]">
                        {row.slim}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
