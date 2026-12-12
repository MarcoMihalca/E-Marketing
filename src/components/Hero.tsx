import { assetUrl } from '../data/campaign';
import { ArrowUpRightIcon } from './Icons';

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0A0C10] text-[#F4F5F8]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px]"
        style={{
          background:
            'radial-gradient(62% 58% at 72% 48%, rgba(0, 80, 255, 0.22) 0%, rgba(10, 12, 16, 0) 72%)',
        }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-14 sm:px-8 md:grid-cols-12 md:pb-28 md:pt-20">
        <div className="md:col-span-6 lg:col-span-5">
          <h1 className="font-display break-words text-[clamp(1.75rem,7.2vw,3.35rem)] font-bold leading-[1.08] text-white">
            PlayStation Vita. Inginerie portabilă înaintea timpului ei.
          </h1>

          <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-[#C2CADB]">
            Ecran OLED de 5 inci, două stick-uri analogice reale și o carcasă
            japoneză gândită la milimetru. Descoperă consola care a definit
            gaming-ul portabil modern și află de la care parteneri o poți
            achiziționa în România.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#parteneri"
              className="inline-flex items-center gap-2 rounded-md bg-[#0050FF] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#0040CC]"
            >
              Cumpără de la parteneri
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>
            <a
              href="#hardware"
              className="inline-flex items-center rounded-md border border-[#2C3548] px-6 py-3.5 text-sm font-semibold text-[#E8ECF5] transition-colors hover:border-[#F4F5F8] hover:text-white"
            >
              Explorează hardware-ul
            </a>
          </div>

          <dl className="mt-12 grid grid-cols-3 gap-3 border-t border-[#232A38] pt-6 sm:gap-6">
            <div>
              <dt className="text-xs font-medium text-[#95A0B8]">Display</dt>
              <dd className="spec-mono mt-1 text-sm font-semibold text-white sm:text-base">
                5.0&quot; OLED
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-[#95A0B8]">Controale</dt>
              <dd className="mt-1 text-sm font-semibold text-white sm:text-base">
                Dual Analog
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-[#95A0B8]">Masă Slim</dt>
              <dd className="spec-mono mt-1 text-sm font-semibold text-white sm:text-base">
                219 g
              </dd>
            </div>
          </dl>
        </div>

        <div className="md:col-span-6 lg:col-span-7">
          <figure className="relative mx-auto max-w-2xl">
            <div className="aspect-[1400/854] w-full">
              <img
                src={assetUrl('images/ps-vita-1101-oled.png')}
                alt="PlayStation Vita PCH-1101 OLED — fotografie de studio, vedere frontală"
                width={1400}
                height={854}
                fetchPriority="high"
                decoding="async"
                className="animate-vita-reveal mx-auto h-full w-full max-w-[600px] object-contain drop-shadow-[0_28px_48px_rgba(0,0,0,0.75)]"
              />
            </div>
            <figcaption className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#232A38] pt-4 text-xs text-[#95A0B8]">
              <span>Model prezentat: PlayStation Vita PCH-1101 (OLED)</span>
              <span className="spec-mono text-[#C2CADB]">
                960 × 544 px · 220 ppi
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
