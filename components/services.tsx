import { SetTile } from "@/components/set-tile"
import { BUSINESS } from "@/data/business"
import { SERVICES } from "@/data/services"

const SHAPES = [
  { shape: "square", name: "Square", about: "Straight sides, flat tip. Great short." },
  { shape: "oval", name: "Oval", about: "Soft and rounded. Easy to live with." },
  { shape: "almond", name: "Almond", about: "Slim, with a rounded point." },
  { shape: "coffin", name: "Coffin", about: "Tapered, then cut flat. Also called ballerina." },
  { shape: "stiletto", name: "Stiletto", about: "Long and sharp. Hard to ignore." },
]

export function Services() {
  return (
    <section id="services" className="section bg-ballet">
      <div className="wrap">
        <div className="services-grid">
          <div className="services-intro">
            <h2 className="display text-[clamp(3rem,6.500vw,5.750rem)]">What can we do for you?</h2>
            <p className="mt-6 max-w-[26rem] text-lg">
              Prices depend on the length, the shape and the design, so we&rsquo;d rather tell you than guess.{" "}
              <a className="link" href={BUSINESS.phoneHref}>
                Call {BUSINESS.phone}
              </a>{" "}
              for today&rsquo;s price.
            </p>
            <div className="mt-10 hidden max-w-[22rem] lg:block">
              <SetTile id="16" sizes="414px" />
            </div>
          </div>

          <div className="menu-list">
            {SERVICES.map((service, index) => (
              <details key={service.id} name="services" open={index === 0}>
                <summary>
                  <h3 className="display">{service.title}</h3>
                </summary>
                <div className="menu-panel">
                  <p className="max-w-[34rem] text-lg">{service.summary}</p>
                  <dl>
                    {service.items.map((item) => (
                      <div key={item.name}>
                        <dt>{item.name}</dt>
                        <dd>{item.about}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </details>
            ))}
          </div>
        </div>

        <div className="shapes">
          <div>
            <h3 className="display text-4xl sm:text-5xl">Know your shape</h3>
            <p className="mt-3 max-w-[20rem]">First time? These are the words to use. You can change your mind in the chair.</p>
          </div>
          <ul>
            {SHAPES.map((item) => (
              <li key={item.shape}>
                <span className={`shape shape-${item.shape}`} style={{ clipPath: `url(#nail-${item.shape}-whole)` }} aria-hidden="true" />
                <span>
                  <strong>{item.name}</strong>
                  {item.about}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
