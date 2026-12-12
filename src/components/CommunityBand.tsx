import { SOCIAL_CHANNELS } from '../data/campaign';
import { ArrowUpRightIcon, SocialIcon } from './Icons';

export function CommunityBand() {
  return (
    <section
      id="comunitate"
      className="scroll-mt-20 bg-[#0050FF] py-20 text-white sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display break-words text-[clamp(1.5rem,5.5vw,2.25rem)] font-bold leading-tight text-white">
            Urmărește comunitatea PS Vita pe rețelele sociale
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[#EBF1FF]">
            Împărtășim zilnic fotografii de colecție, comparații OLED vs. Slim,
            recomandări de jocuri și alerte de disponibilitate la partenerii din
            România.
          </p>
        </div>

        <ul className="mt-12 divide-y divide-white/25 border-y border-white/25">
          {SOCIAL_CHANNELS.map((channel) => (
            <li
              key={channel.id}
              className="grid gap-5 py-7 md:grid-cols-12 md:items-center"
            >
              <div className="flex items-center gap-4 md:col-span-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-[#0050FF]">
                  <SocialIcon id={channel.id} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {channel.name}
                  </h3>
                  <p className="text-sm font-medium text-[#EBF1FF]">
                    {channel.handle}
                  </p>
                </div>
              </div>

              <p className="max-w-[54ch] text-base leading-relaxed text-[#F2F6FF] md:col-span-5">
                {channel.description}
              </p>

              <div className="md:col-span-3 md:flex md:justify-end">
                <a
                  href={channel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-white bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-[#0050FF] focus-visible:outline-white"
                >
                  Deschide {channel.name}
                  <ArrowUpRightIcon className="h-4 w-4" />
                  <span className="sr-only"> (se deschide în filă nouă)</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
