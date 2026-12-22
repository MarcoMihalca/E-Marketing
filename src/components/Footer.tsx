import { assetUrl, MEDIA_CREDITS, SOCIAL_CHANNELS } from '../data/campaign';
import { SocialIcon } from './Icons';

export function Footer() {
  return (
    <footer className="border-t border-[#232A38] bg-[#0A0C10] py-14 text-[#C2CADB]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-[#232A38] pb-10 md:flex-row md:items-center">
          <div>
            <img
              src={assetUrl('images/ps-vita-logo.svg')}
              alt="PlayStation Vita"
              width={160}
              height={46}
              className="h-5 w-auto brightness-0 invert"
            />
            <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-[#95A0B8]">
              Site editorial și comunitar realizat ca proiect universitar de
              E-Marketing. PlayStation și PS Vita sunt mărci înregistrate ale
              Sony Interactive Entertainment.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {SOCIAL_CHANNELS.map((channel) => (
              <a
                key={channel.id}
                href={channel.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Urmărește-ne pe ${channel.name} (se deschide în filă nouă)`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#232A38] text-[#E4E8F1] transition-colors hover:border-[#0050FF] hover:bg-[#0050FF] hover:text-white"
              >
                <SocialIcon id={channel.id} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 text-xs text-[#95A0B8] md:grid-cols-2">
          <div>
            <p className="font-semibold text-[#DCE2EE]">
              Proveniență imagini fără copyright
            </p>
            <ul className="mt-2 space-y-1.5">
              {MEDIA_CREDITS.map((credit) => (
                <li key={credit.title}>
                  <a
                    href={credit.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-white"
                  >
                    {credit.title}
                    <span className="sr-only"> (se deschide în filă nouă)</span>
                  </a>{' '}
                  — {credit.author} ({credit.license})
                </li>
              ))}
            </ul>
          </div>

          <div className="md:text-right">
            <p className="font-semibold text-[#DCE2EE]">
              Campanie E-Marketing · 2026
            </p>
            <p className="mt-2">
              Containerizat cu Docker · Construit cu React, TypeScript &amp;
              Tailwind CSS.
            </p>
            <p className="mt-1.5 max-w-[48ch] md:ml-auto">
              Transparență AI: designul, codul și stilizarea acestui site au
              fost realizate și rafinate cu ajutorul inteligenței artificiale
              (AI) · Asistent integrat Google Gemini.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
