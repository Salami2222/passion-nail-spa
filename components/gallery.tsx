import Image from "next/image"

const GALLERY = [
  {
    src: "/images/gallery-1.png",
    title: "Luxe & Jeweled",
    caption: "Chrome finishes, gold charms, and hand-set crystals.",
  },
  {
    src: "/images/gallery-4.png",
    title: "Seasonal Statements",
    caption: "Festive florals, marble, and gilded detailing.",
  },
  {
    src: "/images/gallery-2.png",
    title: "Art & Character",
    caption: "3D florals, playful prints, and themed designs.",
  },
  {
    src: "/images/gallery-3.png",
    title: "Color & Ombré",
    caption: "Bold ombrés, French tips, and custom lettering.",
  },
]

export function Gallery() {
  return (
    <section id="gallery" className="scroll-mt-20 bg-background py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-primary">
            Portfolio
          </p>
          <h2 className="mt-4 text-balance font-serif text-4xl font-semibold text-foreground md:text-5xl">
            A gallery of custom creations
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Every set is designed around you. Browse a selection of the styles,
            textures, and finishes our artists love to create.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {GALLERY.map((item) => (
            <figure
              key={item.src}
              className="group relative overflow-hidden rounded-3xl border border-border/60 bg-card shadow-sm"
            >
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={item.src || "/placeholder.svg"}
                  alt={item.title + " nail art collection"}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90" />
              </div>
              <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 p-6 opacity-95 transition-transform duration-500 group-hover:translate-y-0">
                <h3 className="font-serif text-2xl font-semibold text-background">
                  {item.title}
                </h3>
                <p className="mt-1 max-w-xs text-sm leading-relaxed text-background/85">
                  {item.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-muted-foreground">
          Have a design in mind?{" "}
          <a
            href="tel:+13017360001"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Call us
          </a>{" "}
          and bring your inspiration — we&apos;ll make it happen.
        </p>

        <p className="mt-2 text-center text-sm text-muted-foreground">
          Check out more nail designs on our{" "}
          <a
            href="https://www.facebook.com/KimsPassionateNails"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Facebook page
          </a>
          .
        </p>
      </div>
    </section>
  )
}
