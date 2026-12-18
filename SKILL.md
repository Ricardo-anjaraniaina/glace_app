---
name: rh-glace-website
description: Build and refine the R&H GLACE website using the brand label and ice-cream product visuals supplied by the user. Use this skill for landing pages, product showcases, responsive layouts, and visual polish for the R&H GLACE brand.
---

# R&H GLACE — Website Design Skill

## 1. Mission

Create a polished, appetizing, responsive website for **R&H GLACE**, inspired by the visual composition of the Pinkberry reference supplied by the user, but adapted entirely to the R&H GLACE brand.

The website must showcase the ice creams and the R&H GLACE label. It must not copy Pinkberry's branding, logo, text, products, or exact interface.

Brand identity to preserve:

- Brand name: **R&H GLACE**
- Main slogan: **« Le plaisir glacé à tout moment ! »**
- Brand signature: **« Saveurs de Menabe »**
- Visual identity: vivid blue, warm golden yellow/orange, white, and natural ice-cream colors.
- The original R&H GLACE label is an important brand asset. Reuse the supplied label image; do not redraw, rewrite, approximate, or replace it with a generated logo.

## 2. Visual direction

Use the supplied Pinkberry screenshot as a layout reference only:

- A soft, elegant, light background.
- A large, clean central content area.
- An editorial split hero: brand message on one side and a large ice-cream product visual on the other.
- Small product previews or flavor selectors near the bottom of the hero.
- Generous whitespace, rounded shapes, subtle shadows, and careful alignment.
- A premium dessert-brand presentation that feels fresh, modern, and inviting.

Translate that direction into the R&H GLACE identity:

- Use blue and golden yellow/orange as accents drawn from the R&H label.
- Use white or warm cream as the main surface color.
- Use restrained pink accents only where they complement a strawberry product image.
- Avoid a generic template appearance.
- Do not make the page look like Pinkberry or use Pinkberry's name, logo, wording, or brand assets.

## 3. Product assets and strict visual rules

Use the actual R&H GLACE images provided by the user or already present in the project.

Known product visuals include:

- A R&H GLACE ice-cream tub with its original label and three visible flavors.
- Individual cone visuals, with one flavor per cone (for example vanilla, chocolate, and strawberry).
- Ice-lolly / esquimau visuals.
- The original R&H GLACE label.

### Asset handling

1. First inspect the project folders and identify the real image assets before creating or changing the UI.
2. Reuse the supplied images. Do not generate replacement products, invent packaging, or create a new logo.
3. Preserve each image's aspect ratio. Never stretch or squash product photography.
4. Prefer `object-fit: contain` for isolated product cutouts and `object-fit: cover` only when the source image is intended to fill a photographic frame.
5. If an image is supposed to have a transparent background, verify that it actually has an alpha channel. A checkerboard-looking image may be a flattened background, not transparency.
6. Do not add unrelated stock photography, people, restaurants, fruit arrangements, landscapes, or decorative product mockups. The focus is the ice creams and their label.
7. Do not place text over important parts of the product or label.
8. Do not modify the spelling, colors, proportions, or design of the supplied R&H GLACE label.

If the asset filenames are unclear, inspect the images and map them to descriptive names in the code. Do not rename or move source files unless necessary and safe.

## 4. Suggested page structure

Build a focused product landing page. Keep the experience simple and visual.

### Header

- R&H GLACE brand identity using the supplied label or logo asset.
- Minimal navigation, for example: Accueil, Nos glaces, Nos saveurs, Contact.
- A clear call-to-action such as **Découvrir nos glaces**.
- On mobile, use a compact navigation that remains easy to use.

### Hero section

- A large, high-quality image of the R&H GLACE tub or the strongest available product visual.
- Main heading: **Le plaisir glacé à tout moment !**
- Supporting line: **Découvrez les saveurs de Menabe.**
- A clear button leading to the product section.
- Keep the layout close to the reference's split composition: message on one side, product visual on the other.
- Make the product image the visual focus. Do not overcrowd the hero with paragraphs or decorative elements.

### Product showcase

Present the actual products as a small, consistent collection:

- Barquettes de glace.
- Cornets.
- Esquimaux.

Use only categories for which real user-provided visuals exist. Each product card should contain:

- The relevant product image.
- A short product name.
- A concise description only when supported by information from the user.
- Flavor names only when they are confirmed by the supplied label or user.

For individual cones, show one cone per flavor rather than combining several flavors into one cone when the assets allow it.

### Flavor section

Use the confirmed flavors visible on the R&H GLACE label:

- Vanille
- Coco
- Baobab

Other individual product visuals may show flavors such as chocolate or strawberry when those are present in the supplied images. Do not claim that every flavor is available in every product format unless the user confirms it.

### Brand / label section

- Feature the original R&H GLACE label clearly and at a useful size.
- Preserve the wording **« Saveurs de Menabe »** and **« Le plaisir glacé à tout moment ! »** exactly as they appear in the supplied brand artwork.
- Do not recreate the label with HTML text if the original image asset is available.

### Footer

Keep it simple:

- R&H GLACE name.
- A short brand slogan.
- Contact details or social links only if the user has supplied them.
- Never invent an address, phone number, social account, opening hours, or business claim.

## 5. Design system

Use a consistent visual system rather than styling each section independently.

### Colors

Use the supplied label as the source of truth. A practical starting palette:

- Deep brand blue: `#064A9B` (adjust to match the label if needed).
- Bright blue: `#1685D8`.
- Golden yellow: `#F5AE16`.
- Warm cream: `#FFF8EC`.
- White: `#FFFFFF`.
- Dark text: `#17243A`.
- Muted text: `#667085`.

Do not force every color into every section. Blue and golden yellow should be accents, not overwhelming full-page fills.

### Typography

- Use a strong, rounded or geometric sans-serif for headings.
- Use a highly readable sans-serif for body text.
- Keep headings short and confident.
- Maintain clear hierarchy between page title, section titles, product names, and supporting text.
- Avoid excessive font styles and all-caps paragraphs.

### Shape and depth

- Use moderately rounded cards and buttons.
- Use soft, restrained shadows.
- Use subtle borders where they improve separation.
- Avoid excessive glassmorphism, gradients, animation, or decorative blobs.
- Keep the product images sharp and visually dominant.

## 6. Responsive behavior

The page must work well on mobile, tablet, and desktop.

- Desktop: use the split hero layout with a large product image.
- Tablet: reduce spacing and image size while preserving hierarchy.
- Mobile: stack the hero content, keep the product image prominent, and avoid horizontal overflow.
- Product cards should become a one-column or two-column grid depending on available width.
- Navigation, buttons, and touch targets must be comfortable on mobile.
- Do not crop off the cone tips, tub edges, label, or other important product details.

## 7. Interaction and motion

Use motion only when it improves the experience:

- Gentle fade or slide-in on initial appearance.
- Subtle hover elevation on product cards.
- Smooth scrolling for in-page navigation.
- Small, responsive transitions on buttons.

Respect reduced-motion preferences. Do not add autoplay carousels, distracting animations, or effects that slow down the page.

## 8. Development rules

1. Inspect the existing repository before coding.
2. Identify the current framework, package manager, styling system, routes, and existing components.
3. Follow the project's existing conventions. Do not migrate frameworks or replace libraries just to implement this design.
4. Reuse existing components and dependencies where practical.
5. Keep components small and organized by responsibility.
6. Use semantic HTML and accessible labels.
7. Ensure keyboard navigation and visible focus states.
8. Optimize image loading and avoid unnecessarily large assets.
9. Do not add a backend, authentication, database tables, or Supabase policies unless the user explicitly requests those features.
10. Do not invent product prices, ingredients, nutritional facts, delivery options, store locations, testimonials, or customer reviews.
11. Do not leave placeholder links or non-functional buttons in the finished page.
12. After implementation, run the project's available lint, type-check, and build commands. Fix errors introduced by the changes.

## 9. Recommended component organization

Adapt this structure to the existing project; do not force it if the repository already has a better convention.

- `Header`
- `HeroSection`
- `ProductShowcase`
- `ProductCard`
- `FlavorSection`
- `BrandLabelSection`
- `Footer`

Keep product information in a small data structure when that makes the UI easier to maintain. Reference the real image paths from the project rather than embedding base64 images or inventing remote URLs.

## 10. Quality checklist

Before considering the task complete, verify:

- [ ] The page clearly identifies the brand as R&H GLACE.
- [ ] The supplied R&H GLACE label is reused faithfully.
- [ ] The supplied ice-cream product images are used.
- [ ] No Pinkberry branding or copied wording remains.
- [ ] No unrelated stock images or invented products have been added.
- [ ] Product images keep their original proportions.
- [ ] Transparent product images do not display a fake checkerboard background.
- [ ] The hero is visually balanced and the product remains the focal point.
- [ ] Product cards are consistent and readable.
- [ ] The layout works on mobile, tablet, and desktop.
- [ ] All navigation links and buttons work.
- [ ] No business details or product claims have been invented.
- [ ] The project builds successfully.

## 11. How to use this skill

When asked to create or improve the R&H GLACE website:

1. Read this skill completely.
2. Inspect the repository and locate the supplied label and product images.
3. Briefly report the existing stack and the assets found.
4. Implement the requested page or change using the existing stack.
5. Check responsive behavior and image rendering.
6. Run the available project checks and summarize what changed and any remaining issue.

**Core principle:** the website should sell the appeal of the real R&H GLACE products through strong product photography and a faithful brand identity—not through invented content or unrelated decoration.
