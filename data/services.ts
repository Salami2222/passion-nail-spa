export type Service = {
  id: string
  title: string
  summary: string
  items: { name: string; about: string }[]
}

/** The salon’s menu. Prices and treatment times are left out until the owner supplies them. */
export const SERVICES: Service[] = [
  {
    id: "manicures",
    title: "Manicures",
    summary:
      "Shaping, cuticle grooming, a hand massage and polish. Good for natural nails.",
    items: [
      { name: "Classic Manicure", about: "The regular one, finished with everyday polish." },
      {
        name: "Gel Manicure",
        about: "Gel polish sets under a lamp, so it’s dry when you leave and stays shiny longer.",
      },
      { name: "Deluxe Spa Manicure", about: "The classic with more pampering. Ask what’s included." },
    ],
  },
  {
    id: "pedicures",
    title: "Pedicures",
    summary: "From a simple refresh to the full works for tired feet.",
    items: [
      { name: "Spa Pedicure", about: "Our basic pedicure. Start here if it’s your first." },
      { name: "Paradise Pedicure", about: "A step up from the Spa Pedicure. Ask what’s included." },
      {
        name: "Organic Deluxe Pedicure",
        about: "The long, slow one, with hot stone massage, a mask and hot towel wraps.",
      },
    ],
  },
  {
    id: "acrylics",
    title: "Acrylics",
    summary:
      "A strong layer sculpted over your nail, with a tip if you want length. You choose the shape.",
    items: [
      {
        name: "Acrylic Full Set & Fill",
        about: "A full set is all ten, new. A fill covers the gap as your own nails grow.",
      },
      { name: "Color Acrylic", about: "The color is in the acrylic itself, not painted on top." },
      {
        name: "Ombré / Pink & White",
        about: "Ombré fades one color into another. Pink & white is a French look built in acrylic.",
      },
    ],
  },
  {
    id: "nail-art",
    title: "Nail Art",
    summary: "One accent nail or all ten. Bring a photo, or pick a set from this page.",
    items: [
      { name: "Custom Nail Art", about: "Painted by hand, from fine lines to full scenes." },
      { name: "French Tip Design", about: "White tips, or any color, print or swirl you like." },
      { name: "3D & Jeweled Accents", about: "Sculpted flowers and bows, crystals, pearls and charms." },
    ],
  },
  {
    id: "add-ons",
    title: "Finishes & Add-Ons",
    summary: "Small extras that change the whole look.",
    items: [
      { name: "Chrome", about: "A mirror-like metallic shine." },
      { name: "Cat Eye", about: "Magnetic polish with a band of light that moves as you do." },
      { name: "Paraffin Wrap", about: "Warm wax that softens dry skin." },
    ],
  },
  {
    id: "beauty",
    title: "Beauty Care",
    summary: "Lashes and brows, while you’re here.",
    items: [
      { name: "Eyelash Extensions", about: "Added to your own lashes for length and fullness." },
      { name: "Facial Waxing", about: "Tidies fine hair for a smoother finish." },
      { name: "Brow Shaping", about: "A cleaner line that suits your face." },
    ],
  },
  {
    id: "waxing",
    title: "Waxing",
    summary: "From brows to bikini.",
    items: [
      { name: "Eyebrow & Lip", about: "The quick tidy-up." },
      { name: "Chin & Full Face", about: "One area, or all of it." },
      { name: "Bikini", about: "Call first and tell us what you’d like." },
    ],
  },
  {
    id: "kids",
    title: "Children’s Services",
    summary: "For guests 10 and under. Bring them along to yours.",
    items: [
      { name: "Kids Manicure", about: "A gentle, kid-sized manicure." },
      { name: "Kids Pedicure", about: "The same idea for little toes." },
      { name: "Polish Change", about: "Old color off, new color on." },
    ],
  },
]
