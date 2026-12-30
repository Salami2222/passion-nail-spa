import { HoursTable, OpenStatus } from "@/components/open-status"
import { BUSINESS, HOLIDAY_NOTE } from "@/data/business"

export function Visit() {
  return (
    <section id="visit" className="section bg-cherry text-petal" aria-labelledby="visit-title">
      <div className="wrap">
        <h2 id="visit-title" className="text-xl font-medium sm:text-2xl">
          Come see us
        </h2>
        <address className="display mt-4 text-[clamp(2.900rem,9.200vw,8.750rem)] not-italic">
          {BUSINESS.street}
          <span className="mt-3 block text-[0.420em] leading-[1.100] tracking-[-0.008em]">
            {BUSINESS.city}, {BUSINESS.state} {BUSINESS.zip}
          </span>
        </address>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={BUSINESS.directions} target="_blank" rel="noopener noreferrer" className="btn btn-pink">
            Get directions
          </a>
          <a href={BUSINESS.phoneHref} className="btn btn-line">
            Call {BUSINESS.phone}
          </a>
        </div>

        <div className="visit-grid">
          <div>
            <OpenStatus className="text-xl" note={false} />
            <HoursTable />
            <p className="mt-4 max-w-[30rem] text-balance">{HOLIDAY_NOTE}</p>
          </div>
          <dl className="visit-notes">
            <div>
              <dt>Walking in</dt>
              <dd>Always welcome, no appointment needed.</dd>
            </div>
            <div>
              <dt>Booking a time</dt>
              <dd>Call us. If you want detailed art, say so, so we can plan for it.</dd>
            </div>
            <div>
              <dt>Paying</dt>
              <dd>In person at the salon. We don&rsquo;t take payments online.</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
