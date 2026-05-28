# UI Refinement Specification — The Enchanted Labyrinth

> Scope: visual refinement only  
> Goal: improve emotional presentation and perceived polish without expanding product scope or introducing unnecessary frontend complexity.

---

# Emotional direction

The website should feel:

- mystical but welcoming
- vintage but modern
- editorial rather than ecommerce-heavy
- handcrafted rather than templated
- atmospheric without becoming visually noisy

The emotional reference point should feel closer to:

- an old British curiosity shop
- an independent bookshop
- a mystical boutique
- an editorial/lifestyle experience

than:

- a generic online store
- a SaaS storefront template
- a polished corporate ecommerce site

The experience should feel personal, calm, and slightly magical.

---

# UX goals

The refined UI should:

- immediately communicate atmosphere and identity
- create stronger emotional engagement on first load
- improve perceived legitimacy and quality
- make product browsing feel natural and tactile
- preserve simplicity of navigation and checkout
- maintain low-friction interactions
- improve visual hierarchy and section rhythm

The UI should remain operationally simple and implementation-friendly.

---

# Visual direction

## Colour palette

Primary background:

- near-black charcoal
- deep warm black tones
- avoid pure black

Accent colours:

- dark leafy green
- muted forest green
- warm brown/wood tones
- subtle gold/beige highlights where appropriate

Text:

- warm white
- soft off-white
- avoid stark pure white everywhere

Avoid:

- bright saturated colours
- neon mystical aesthetics
- overly colourful gradients
- excessive glassmorphism

---

## Typography

### Headings

Use editorial serif typography with:

- Telegraph/newspaper influence
- classic British editorial feeling
- elegant but readable presentation

Recommended direction:

- Playfair Display
- Cormorant Garamond
- DM Serif Display

### Body text

Maintain high readability with:

- clean modern sans-serif
- restrained sizing
- comfortable line height

Avoid:

- decorative fantasy fonts
- gothic typography
- over-stylised mystical text

The typography should feel premium and timeless, not theatrical.

---

# Affected sections/components

## Hero header

### Changes

- remove “Independent mystical gift shop - Shrewsbury”
- introduce large atmospheric hero section
- support optional background image of storefront
- overlay company name and short supporting text
- improve visual drama and first impression

### Direction

The hero should:

- establish mood immediately
- feel immersive
- create strong visual identity
- communicate warmth and uniqueness

### Layout

Hero contents:

- company name
- short supporting tagline
- optional CTA buttons
- subtle dark overlay for readability

Avoid:

- excessive hero content
- dense text blocks
- animated hero effects

---

## Catalogue section

### Changes

- remove “Catalogue” label from cards
- add product imagery
- improve card presentation
- increase visual richness
- preserve current basket interactions

### Direction

Product cards should feel:

- curated
- tactile
- handcrafted
- visually rich

not:

- enterprise retail cards
- dense ecommerce grids

### Product imagery

Use:

- static imported images
- consistent aspect ratios
- warm atmospheric imagery

Avoid:

- advanced image systems
- zoom systems
- galleries
- hover-heavy interactions

---

## Reviews section

### Changes

Replace static review list with:

- lightweight auto-rotating review carousel
- card-based presentation
- pause interaction on hover/click

### Direction

Reviews should feel:

- conversational
- human
- calm
- trustworthy

### Animation expectations

Animation should remain:

- subtle
- slow
- lightweight

Avoid:

- large animation libraries
- complex transitions
- highly interactive carousel systems

Simple opacity/slide transitions are sufficient.

---

## Map + Visit us section

### Changes

Merge:

- map
- address
- contact details
- opening hours

into a single cohesive bottom section.

### Layout direction

Two-column desktop layout:

- map
- contact/opening information

Single-column on mobile.

### Opening hours simplification

Display:

- Mon-Sat grouped together
- Sunday separately

This improves clarity and reduces visual noise.

---

# Visual hierarchy improvements

## Improve emphasis on:

1. Hero atmosphere
2. Business identity
3. Product imagery
4. Product CTA actions
5. Trust-building reviews
6. Location/contact information

## Reduce emphasis on:

- structural card borders
- repetitive labels
- overly separated content blocks
- template-like section repetition

The page should feel more curated and editorial.

---

# Interaction improvements

## Desired interactions

### Product cards

- subtle hover elevation
- soft shadow/depth shift
- restrained transitions

### Buttons

- slightly softer visual styling
- warm/dark accent colours
- improved tactile feel

### Reviews carousel

- slow auto-rotation
- pause on interaction
- minimal controls

### Navigation

- preserve simplicity
- lightweight sticky/top navigation acceptable

Avoid:

- animated page transitions
- parallax systems
- complex motion design
- microinteraction-heavy UI

---

# Spacing & layout improvements

## Desired layout rhythm

The current layout feels:

- slightly too uniform
- too card-grid oriented
- too ecommerce-template-like

The refined layout should introduce:

- larger vertical breathing room
- stronger section separation
- more intentional content pacing
- improved asymmetry where useful

### Recommended spacing direction

- generous hero padding
- wider section spacing
- tighter grouping inside informational areas
- more visual focus around imagery

### Content width

Avoid excessively wide content.

Use:

- comfortable reading width
- centred content containers
- stronger visual framing

---

# Responsiveness considerations

## Mobile priorities

The refined design must remain:

- readable
- lightweight
- fast
- operationally simple

### Mobile behaviour

- stacked hero layout
- single-column map/contact layout
- reduced hero height
- readable typography scaling
- full-width CTA buttons where appropriate

### Catalogue responsiveness

- 3 columns desktop
- 2 columns tablet
- 1 column mobile

The experience should remain emotionally consistent across screen sizes.

---

# Intentional non-goals

This refinement does NOT introduce:

- CMS systems
- advanced animation systems
- filtering/search
- product categories
- advanced ecommerce UX
- wishlist/account systems
- persistent carts
- recommendation systems
- advanced image infrastructure
- complex state systems
- frontend architecture changes

This is a visual refinement pass only.

---

# Implementation boundaries

The refinement should:

- preserve current application structure
- preserve current basket implementation
- preserve current checkout flow
- preserve current endpoint structure
- avoid introducing new infrastructure
- avoid introducing new dependencies unless operationally justified

Implementation should favour:

- smallest correct diff
- local component refinement
- incremental visual improvements
- reuse of existing patterns

Avoid:

- full UI rewrites
- speculative component systems
- abstraction-heavy styling layers
- introducing a design-system architecture

The objective is:

- a more believable
- more atmospheric
- more commercially convincing experience

while preserving the operational simplicity principles of the Monolith platform.