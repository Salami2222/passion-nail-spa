import { NAV } from "@/components/nav"
import { Wordmark } from "@/components/wordmark"
import { BUSINESS, HOLIDAY_NOTE } from "@/data/business"
import { SHADES } from "@/data/portfolio"
import { weekTable } from "@/lib/hours"

export function SiteFooter() {
  return (
    <>
      <section className="closing" aria-labelledby="closing-title">
        <div className="wrap">
          <h2 id="closing-title" className="display text-[clamp(2.500rem,5vw,4.500rem)]">
            Ready for your next set?
          </h2>
          <a href={BUSINESS.phoneHref} className="display closing-phone">
            {BUSINESS.phone}
          </a>
          <p className="mt-4 text-lg">Call for a time, or walk in. We&rsquo;re open seven days a week.</p>
        </div>
        <div className="closing-tips" aria-hidden="true">
          {SHADES.map((shade) => (
            <span key={shade.id} className="tip-nail" style={{ background: shade.polish }} />
          ))}
        </div>
      </section>

      <footer className="footer">
        <div className="wrap footer-grid">
          <Wordmark className="w-[13rem]" />
          <address className="not-italic">
            {BUSINESS.street}
            <br />
            {BUSINESS.city}, {BUSINESS.state} {BUSINESS.zip}
            <br />
            <a className="link" href={BUSINESS.phoneHref}>
              {BUSINESS.phone}
            </a>
          </address>
          <p>
            {weekTable().map((row) => (
              <span key={row.label} className="block">
                {row.label}, {row.time}
              </span>
            ))}
            <span className="mt-3 block max-w-[17rem]">{HOLIDAY_NOTE}</span>
          </p>
          <nav aria-label="Footer">
            <ul>
              {NAV.map((item) => (
                <li key={item.href}>
                  <a className="footer-link" href={item.href}>
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a className="footer-link" href={BUSINESS.facebook} target="_blank" rel="noopener noreferrer">
                  Facebook
                </a>
              </li>
            </ul>
          </nav>
          <p className="footer-legal">&copy; {new Date().getFullYear()} {BUSINESS.name}</p>
        </div>
      </footer>
    </>
  )
}
