import { SetTile } from "@/components/set-tile"

export function Story() {
  return (
    <section className="section bg-porcelain" aria-labelledby="story-title">
      <div className="wrap story-grid">
        <div className="story-photos">
          <SetTile id="37" sizes="414px" />
          <SetTile id="07" sizes="240px" />
        </div>
        <div>
          <h2 id="story-title" className="display text-[clamp(3.250rem,8vw,7rem)]">
            Bring the screenshot.
          </h2>
          <div className="mt-8 grid max-w-[36rem] gap-5 text-lg">
            <p>
              Or the dress. Or the birthday theme, the team colors, the one pink you&rsquo;ve worn since high school. Show
              us what you have in mind and we&rsquo;ll work out the shape, the length and the details with you.
            </p>
            <p>
              You&rsquo;ll see a name on almost every photo here: Salena. That&rsquo;s the artist, signing finished work.
            </p>
            <p>
              Not after anything fancy? A neat, glossy, one-color set gets the same attention. Women, men and kids are all
              welcome.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
