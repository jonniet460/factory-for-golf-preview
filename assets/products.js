/* Factory for Golf: product catalogue.
   PRICES ARE PLACEHOLDERS: confirm with the client before launch.
   Stock (optional, leave out until real numbers are known):
     stock: 12          units left ("Only N left" shows at or below `low`, "Sold out" at 0)
     low: 5             low-stock threshold (default 5)
     restock: "2027-02-14"            next delivery date -> "Back in stock 14 February"
     restockNote: "Next batch lands mid-February"   overrides the sold-out line */
window.FG_PRODUCTS = [
  { handle: "the-rope-cap-stone", name: "The Rope Cap", colour: "Stone", price: 38, badge: "New", collection: "rope",
    images: ["studio-the-rope-cap-stone.jpg", "real-khaki-rope.jpg", "real-pair-front.jpg", "real-pair-back.jpg"],
    desc: "Our signature five-panel in a warm stone tone. Laser-perforated side and rear panels keep you cool from the first tee to the 18th, finished with a tonal rope across the crown and a raised FG flag embroidery." },
  { handle: "the-rope-cap-white", name: "The Rope Cap", colour: "White / Black Rope", price: 38, badge: "New", collection: "rope",
    images: ["studio-the-rope-cap-white.jpg", "real-white-rope.jpg", "real-pair-front.jpg", "real-pair-back.jpg"],
    desc: "Clean white performance fabric with a black-and-white braided rope and a crisp black FG flag embroidery. Laser-perforated panels for all-day breathability." },
  { handle: "rope-detail-white", name: "Rope Detail", colour: "White", price: 38, collection: "rope", images: ["studio-rope-detail-white.jpg", "rope-detail.jpg"],
    desc: "A white five-panel with a black twisted rope and bold black FG embroidery. Perforated rear panels and an adjustable snapback." },
  { handle: "tonal-black", name: "Tonal Cap", colour: "Black", price: 35, collection: "core", images: ["studio-tonal-black.jpg", "tonal-black.jpg"],
    desc: "Black on black. A raised tonal FG embroidery on a structured crown, for when you'd rather let your game do the talking." },
  { handle: "patch-khaki", name: "Patch Cap", colour: "Khaki", price: 38, collection: "core", images: ["studio-patch-khaki.jpg", "patch-khaki.jpg"],
    desc: "Khaki crown with a woven black FG patch. Laser-perforated sides and a curved peak." },
  { handle: "contrast-piping-sand", name: "Contrast Piping Cap", colour: "Sand / White", price: 36, collection: "core", images: ["studio-contrast-piping-sand.jpg", "contrast-piping.jpg"],
    desc: "Sand crown, white FG embroidery and contrast white piping around the peak: a classic clubhouse look." },
  { handle: "trucker-black", name: "Trucker Cap", colour: "Black", price: 32, collection: "trucker", images: ["studio-trucker-black.jpg", "trucker-black.jpg"],
    desc: "Black trucker with open mesh rear panels and a raised white FG embroidery. Lightweight and made for summer rounds." },
  { handle: "3d-embroidery-white", name: "3D Embroidery Cap", colour: "White", price: 38, collection: "core", images: ["studio-3d-embroidery-white.jpg", "3d-embroidery.jpg"],
    desc: "White on white with a deep 3D puff FG embroidery. Perforated performance panels." },
  { handle: "circular-patch-white", name: "Circular Patch Cap", colour: "White", price: 36, collection: "trucker", images: ["studio-circular-patch-white.jpg", "circular-patch.jpg"],
    desc: "White mesh-back with a circular FG badge on the front panel." },
  { handle: "skyline-black", name: "Skyline Cap", colour: "Black / Gold", price: 40, badge: "Limited", collection: "limited", images: ["studio-skyline-black.jpg", "skyline.jpg"],
    desc: "Black mesh-back with a fine gold skyline stitched above the FG mark. Limited run." },
  { handle: "side-tag-khaki", name: "Side Tag Cap", colour: "Khaki", price: 35, collection: "core", images: ["studio-side-tag-khaki.jpg", "side-tag.jpg"],
    desc: "A clean khaki front with a discreet woven FG tag on the side panel. Understated by design." },
  { handle: "sport-edition-black", name: "Sport Edition", colour: "Black / White", price: 36, collection: "core", images: ["studio-sport-edition-black.jpg", "sport-edition.jpg"],
    desc: "Black performance crown, white FG embroidery and a white piped peak, built for competition days." },
  { handle: "camo-cap", name: "Camo Cap", colour: "Desert Camo", price: 38, badge: "Limited", collection: "limited", images: ["studio-camo-cap.jpg", "camo.jpg"],
    desc: "Desert camo trucker with a dark FG embroidery and mesh rear. A limited drop." },
  { handle: "minimalist-white", name: "Minimalist Cap", colour: "White", price: 35, collection: "core", images: ["studio-minimalist-white.jpg", "minimalist.jpg"],
    desc: "White perforated crown with a slim line-flanked FG wordmark. Less is more." }
];

window.FG_COLLECTIONS = {
  all: "Shop All", rope: "Rope Caps", core: "Core Collection", trucker: "Truckers", limited: "Limited Editions"
};
