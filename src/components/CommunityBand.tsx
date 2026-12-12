import { SOCIAL_CHANNELS } from '../data/campaign';
import { ArrowUpRightIcon, SocialIcon } from './Icons';

export function CommunityBand() {
  return (
    <section
      id="comunitate"
      className="bg-[#0050FF] py-20 text-white sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
            Urmărește comunitatea PS Vita pe rețelele sociale
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[#DCE6FF]">
            Împărtășim zilnic fotografii de colecție, comparații OLED vs. Slim,
            recomandări de jocuri și alerte de disponibilitate la partenerii din
            România.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {SOCIAL_CHANNELS.map((channel) => (
            <a
              key={channel.id}
              href={channel.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${channel.name} — ${channel.handle}`}
              className="group flex flex-col justify-between rounded-xl border border-white/25 bg-[#0040CC]/55 p-6 transition-colors hover:border-white hover:bg-[#0036B0]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-white text-[#0050FF]">
                    <SocialIcon id={channel.id} className="h-5 w-5" />
                  </span>
                  <ArrowUpRightIcon className="h-5 w-5 text-[#DCE6FF] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                </div>

                <h3 className="font-display mt-6 text-xl font-bold text-white">
                  {channel.name}
                </h3>
                <p className="spec-mono mt-1 text-xs font-medium text-[#DCE6FF]">
                  {channel.handle}
                </p>
                <p className="mt-4 text-base leading-relaxed text-[#E9F0FF]">
                  {channel.description}
                </p>
              </div>

              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-white underline-offset-4 group-hover:underline">
                Deschide {channel.name}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
