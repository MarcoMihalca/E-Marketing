import { RETAIL_PARTNERS } from '../data/campaign';
import { ArrowUpRightIcon, RetailerBadge } from './Icons';

export function RetailPartners() {
  return (
    <section
      id="parteneri"
      className="scroll-mt-20 bg-[#F4F5F8] py-20 text-[#11141C] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display break-words text-[clamp(1.5rem,5.5vw,2.25rem)] font-bold leading-tight text-[#11141C]">
            Disponibil prin partenerii noștri de retail
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[#4A5266]">
            Nu vindem direct pe acest site editorial. Fiind o consolă de
            colecție cu stocuri variabile, poți verifica ofertele de
            marketplace, jocurile fizice și accesoriile PlayStation compatibile
            direct la partenerii noștri din România.
          </p>
        </div>

        <ul className="mt-12 divide-y divide-[#D8DCE6] border-y border-[#D8DCE6]">
          {RETAIL_PARTNERS.map((partner) => (
            <li
              key={partner.id}
              className="grid gap-5 py-7 md:grid-cols-12 md:items-center"
            >
              <div className="flex items-center gap-4 md:col-span-4">
                <RetailerBadge id={partner.id} />
                <div>
                  <h3 className="font-display text-xl font-bold text-[#11141C]">
                    {partner.name}
                  </h3>
                  <p className="text-sm font-medium text-[#4A5266]">
                    {partner.tagline}
                  </p>
                </div>
              </div>

              <p className="max-w-[54ch] text-base leading-relaxed text-[#384052] md:col-span-5">
                {partner.availabilityNote}
              </p>

              <div className="md:col-span-3 md:flex md:justify-end">
                <a
                  href={partner.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-[#11141C] bg-white px-5 py-3 text-sm font-semibold text-[#11141C] transition-colors hover:bg-[#11141C] hover:text-white"
                >
                  {partner.ctaLabel}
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
