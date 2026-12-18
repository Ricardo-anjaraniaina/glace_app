---
name: rh-glace-boutique-layout
description: Build a complete R&H GLACE ice-cream boutique website using the supplied bakery-site reference for its page layout, navigation, section order, spacing, and visual rhythm, adapted to the R&H GLACE brand and real ice-cream assets.
---

# R&H GLACE — Boutique Website Layout Skill

## 1. Goal

Build a polished, complete, responsive website for **R&H GLACE**, using the supplied bakery website screenshot as the primary reference for:

- Overall page composition and section order.
- Navbar layout and spacing.
- Hero arrangement.
- Featured-product carousel/grid.
- Category-based product menu.
- Brand/story section.
- Newsletter-style call-to-action.
- Large multi-column footer.
- Rounded shapes, warm background, typography hierarchy, and subtle decorative details.

The result must be an ice-cream brand website, not a bakery website. Replace every bakery-specific product, image, text, and concept with R&H GLACE content.

The reference is for layout and visual direction only. Do not copy the bakery's logo, brand name, wording, product names, exact colors, or assets.

## 2. Critical brand rule: the label is NOT the website logo

The user has supplied an illustrated **R&H GLACE product label**. It is a packaging label, not the final website logo.

- Do not use the label as the navbar logo.
- Do not crop the label and pretend it is a standalone logo.
- Do not redraw the label into a logo.
- Do not invent a replacement logo, icon, monogram, or wordmark.
- Keep a clean, intentionally empty logo slot in the navbar and footer. The user will add the real logo later.
- Until the real logo is supplied, show the brand name **R&H GLACE** as simple text in the logo slot. Treat it as temporary text, not a designed logo.
- The original illustrated label may be used on the actual ice-cream tub/barquette product image, where it belongs.
- Never add the packaging label to cones or esquimaux unless the supplied product photo genuinely shows it.

Brand copy confirmed by the label:

- Brand: **R&H GLACE**
- Main slogan: **« Le plaisir glacé à tout moment ! »**
- Brand phrase: **« Saveurs de Menabe »**
- Confirmed label flavors: **Vanille**, **Coco**, **Baobab**

Do not invent contact details, prices, delivery claims, store addresses, opening hours, customer reviews, nutritional information, or product ingredients.

## 3. Visual direction

The reference website has a warm, premium, editorial dessert-shop appearance. Reproduce its design principles while making the site unmistakably R&H GLACE.

### Mood

- Fresh, appetizing, warm, welcoming, premium but accessible.
- Spacious layout with clear visual hierarchy.
- Product photography is the main visual attraction.
- Use rounded product cards and soft shadows.
- Use a few small decorative stars, dots, curves, or organic shapes only where they support the composition.
- Avoid clutter, excessive gradients, excessive glass effects, and oversized animations.

### R&H GLACE palette

Use the supplied R&H GLACE label as the color source of truth. Suggested starting tokens:

- Deep blue: `#064A9B`
- Bright blue: `#1685D8`
- Golden yellow: `#F5AE16`
- Warm cream: `#FFF6EA`
- Soft peach: `#F8E2D4`
- White: `#FFFFFF`
- Dark navy text: `#17243A`
- Muted text: `#71665D`

The bakery reference uses a strong warm beige/brown identity. For R&H GLACE, keep the same warm, light foundation but replace brown accents with the brand's blue and golden yellow. Do not recolor the supplied product images or label.

### Typography

- Use an elegant display serif for large editorial headings, if compatible with the existing project.
- Use a clean, highly readable sans-serif for navigation, body copy, product details, and buttons.
- Keep headings concise.
- Maintain consistent text sizes and line heights.
- Avoid using multiple unrelated font families.

## 4. Required page layout

Follow the order and visual proportions below. Adapt dimensions responsively; do not reproduce the screenshot pixel-for-pixel.

### A. Header / Navbar

Create a clean horizontal navbar at the top of the page.

Desktop layout:

1. **Left:** a reserved logo area. Until the user provides the real logo, display the temporary text `R&H GLACE` in a restrained typographic treatment. Do not use the packaging label here.
2. **Center:** navigation links:
   - Accueil
   - Nos glaces
   - Nos saveurs
   - Notre histoire
   - Galerie
   - Contact
3. **Right:** optional search icon only if search is actually implemented, then a clear primary CTA such as `Découvrir nos glaces` or `Nous contacter`.
4. Use a light warm background, generous horizontal padding, and balanced spacing.
5. Keep the navbar visually light; it should not compete with the hero.

Mobile layout:

- Show the temporary text brand name at left.
- Use an accessible menu toggle at right.
- Open a clear vertical or dropdown navigation panel.
- Keep the CTA visible in the menu.
- Prevent horizontal overflow.

Do not add a shopping cart, account icon, or order button unless the project has a real functional ordering flow.

### B. Hero section

The hero should closely follow the reference's split editorial composition.

Desktop:

- Left side: small eyebrow text, large two-line heading, short supporting paragraph, and a prominent CTA.
- Right side: one large, high-quality R&H GLACE product image (prefer the barquette with its real label, or the strongest available isolated ice-cream visual).
- Use an organic soft circle, oval, or rounded decorative backdrop behind the product image if helpful.
- Keep the product image large, fully visible, and visually dominant.
- Add a small amount of decorative detail, not a large number of floating objects.

Suggested copy:

Eyebrow: `SAVEURS DE MENABE`

Heading: `Le plaisir glacé à tout moment !`

Supporting text: `Découvrez les glaces R&H GLACE et laissez-vous tenter par des saveurs gourmandes.`

CTA: `Découvrir nos glaces`

Use the exact slogan as supplied. The supporting sentence may be adapted, but do not make unsupported claims.

Mobile:

- Stack text first and product visual second, or use the order that best preserves the product's impact.
- Keep the heading readable and avoid excessive vertical height.
- Do not crop the tub, label, cone tip, or esquimau sticks.

### C. Featured products / Nos incontournables

Recreate the reference's horizontal featured-products section immediately after the hero.

Section heading:

`Nos incontournables`

Supporting line:

`Découvrez nos glaces préférées.`

Layout:

- A row of 3–5 compact product cards on desktop.
- Each card uses a large product image in a soft circular, arched, or rounded image area.
- Beneath the image: product/category name and a short factual descriptor.
- Optional arrows may scroll the row only if the carousel works.
- On mobile, use a responsive grid or horizontally scrollable row with visible affordance.

Use the real available assets for:

- Barquettes de glace.
- Cornets.
- Esquimaux.

Do not show a category if no corresponding real asset is available in the project. Do not invent flavors for a product format.

### D. Main menu / Product catalog

This section is the main product-discovery area and should reproduce the reference's strong heading-plus-filter-tabs layout.

Section heading:

`Nos glaces`

Supporting line:

`Une pause fraîche et gourmande à chaque instant.`

Category tabs or filters:

- Tout
- Barquettes
- Cornets
- Esquimaux

Behavior:

- Tabs must filter the displayed products if implemented as interactive controls.
- The selected tab must have a clear active style.
- If there are too few products for meaningful filtering, use static category navigation instead of fake filters.

Product display:

- Use a spacious feature card or editorial split card for one highlighted product.
- Show smaller product cards beside it or below it.
- Each card should use a real product image, name, and only verified details.
- Do not invent product prices. If prices are not supplied, omit them.
- Use the actual barquette image with the original label visible.
- Use individual cone visuals where one cone corresponds to one flavor.
- Use the actual esquimau images.

The reference's large featured cake panel should become a featured R&H GLACE product panel, not a cake-like layout with ice cream pasted into it.

### E. Flavors / Nos saveurs

Create a dedicated flavor section with a visual treatment that feels light and appetizing.

Confirmed flavors from the supplied label:

- Vanille
- Coco
- Baobab

Use these as the core flavor entries. Each may have a small image, color accent, or simple card. Do not invent ingredients or claim that a flavor is available in every format unless confirmed.

Other flavors shown in separate supplied product visuals, such as chocolate or strawberry, may be displayed only when the corresponding asset and product context are clear. Do not treat a generated visual alone as confirmation of the actual product range.

### F. Brand story / Notre histoire

Recreate the reference's two-column story section:

- Left: a large rounded image or product/brand visual.
- Right: heading, short brand paragraph, and a simple CTA only if a destination exists.
- Optional small facts or values can appear in a narrow side column, but only when the user has supplied verified facts.

Suggested heading:

`L’univers R&H GLACE`

Suggested paragraph:

`R&H GLACE vous invite à découvrir le plaisir glacé à travers une sélection de saveurs inspirées du Menabe.`

Do not invent a founding year, company history, production method, awards, certifications, or customer statistics.

### G. Newsletter / Contact CTA band

Recreate the wide, visually distinctive CTA band above the footer.

Possible heading:

`Une envie de fraîcheur ?`

Supporting text:

`Découvrez nos glaces et prenez contact avec R&H GLACE.`

CTA:

`Nous contacter`

Use a deep blue or warm blue-to-navy surface with a golden accent, rounded corners, and a small product cutout on one side if a suitable image exists.

Do not add an email subscription form unless a real backend or email service is connected. Do not show a fake success state.

### H. Footer

Recreate the reference's large, dark, multi-column footer while adapting the palette to R&H GLACE.

Suggested structure:

1. **Brand column:** empty logo slot / temporary `R&H GLACE` text, plus the slogan.
2. **Navigation:** Accueil, Nos glaces, Nos saveurs, Notre histoire.
3. **Aide / Contact:** Contact and other real support links only.
4. **Informations:** address, phone, opening hours only if supplied.
5. **Social links:** show only real social profiles provided by the user.

Use a deep navy/blue background with white text and small golden accents. A soft wave or curved top edge may be used if it fits the implementation.

Do not fabricate links or contact information. If details are not known, omit the corresponding footer item rather than leaving a fake link.

## 5. Product asset rules

Inspect the project assets before coding. Reuse the actual images supplied by the user or already present in the repository.

Known visual assets from the design work may include:

- Barquette / tub with the R&H GLACE packaging label.
- Three individual cones, each with its own flavor.
- Esquimaux / ice lollies.
- The original illustrated R&H GLACE packaging label.

Important:

1. The packaging label is not the website logo.
2. Use the label only where it belongs on the barquette packaging or in a clearly identified packaging/brand showcase.
3. Do not add the label as a floating logo above the page.
4. Do not redraw, regenerate, crop into a new logo, or modify the label.
5. Do not stretch or squash any product image.
6. Use `object-fit: contain` for isolated product cutouts.
7. Use `object-fit: cover` only for images intended to fill a photographic frame.
8. Preserve the entire silhouette of each product.
9. Check transparent PNGs for a real alpha channel. A visible checkerboard may be part of a flattened image rather than transparency.
10. Do not add stock photos, bakery imagery, people, storefronts, or unrelated food.
11. Do not generate replacement product visuals if the actual supplied images are available.
12. If assets are missing, clearly report which images are needed rather than silently inventing them.

## 6. Component architecture

Adapt this to the current codebase. Do not force a new framework or restructure the entire project unnecessarily.

Suggested components:

- `Header`
- `MobileNavigation`
- `HeroSection`
- `FeaturedProducts`
- `ProductCategoryTabs`
- `ProductGrid`
- `ProductCard`
- `FlavorSection`
- `BrandStory`
- `ContactCta`
- `Footer`

Keep product data in a small typed data structure if it makes filtering and rendering easier. Use real asset paths from the repository.

## 7. Responsive layout rules

Desktop:

- Center the page in a readable max-width container.
- Keep the navbar horizontal.
- Use a two-column hero.
- Use a horizontal featured-products row.
- Use a broad product showcase with a featured panel and smaller cards.
- Use a two-column story section.
- Use a wide CTA band and multi-column footer.

Tablet:

- Reduce outer padding and gaps.
- Allow product grids to wrap naturally.
- Keep the hero split only when there is enough width.

Mobile:

- Stack the hero.
- Use a compact mobile navbar.
- Make product cards readable and touch-friendly.
- Convert multi-column story and footer layouts into vertical stacks.
- Avoid tiny text and narrow buttons.
- Prevent horizontal overflow.
- Preserve full product silhouettes and label readability.

## 8. Motion and interaction

Use subtle interactions only:

- Smooth anchor scrolling.
- Gentle fade/slide-in effects on section entry.
- Slight card elevation on hover.
- Small button transitions.
- Functional carousel controls only if a real carousel is implemented.
- Functional category filters only if actual filtering is implemented.

Respect reduced-motion preferences. Avoid autoplay carousels, excessive parallax, or animations that make the page feel slow.

## 9. Technical implementation rules

1. Inspect the existing repository before making changes.
2. Identify framework, routing, styling system, package manager, and existing components.
3. Follow the existing project conventions.
4. Do not migrate frameworks or install large dependencies without a clear need.
5. Use semantic HTML and accessible navigation.
6. Add keyboard support and visible focus states.
7. Ensure all buttons and links have real behavior.
8. Do not create a backend, authentication, database schema, Supabase policies, or checkout flow unless explicitly requested.
9. Do not invent prices, ingredients, nutrition details, delivery terms, reviews, contact details, or company facts.
10. Optimize images and avoid unnecessarily large assets.
11. Run the available lint, type-check, and build commands after implementation.
12. Fix errors introduced by the changes.

## 10. Final quality checklist

- [ ] The layout follows the supplied bakery reference's overall structure and section order.
- [ ] The site is clearly an R&H GLACE ice-cream website, not a bakery.
- [ ] The navbar has a reserved logo slot, not the packaging label.
- [ ] No invented website logo has been created.
- [ ] The original label remains faithful and appears only in the appropriate product/packaging context.
- [ ] The hero has a strong product visual and clear brand message.
- [ ] Featured products use real supplied assets.
- [ ] The catalog has working category navigation or filters.
- [ ] The flavor section uses confirmed flavor information.
- [ ] The story section contains no invented company facts.
- [ ] The CTA and footer contain no fake contact details or nonfunctional links.
- [ ] Images preserve their aspect ratios and complete silhouettes.
- [ ] The layout is responsive on desktop, tablet, and mobile.
- [ ] All interactions work and are accessible.
- [ ] The project passes its available checks.

## 11. Execution workflow

When asked to implement this design:

1. Read this skill fully.
2. Inspect the repository structure and identify the existing stack.
3. Locate and inspect all R&H GLACE image assets.
4. Identify which asset is the barquette, which are cones, which are esquimaux, and which is the packaging label.
5. Confirm that the navbar logo slot remains a temporary text placeholder until the real logo is supplied.
6. Implement the page in the section order defined above.
7. Test desktop, tablet, and mobile layouts.
8. Verify image transparency and cropping.
9. Run lint, type-check, and build commands available in the project.
10. Summarize the implementation and list any assets or real business details still needed.

**Core principle:** reproduce the reference's complete layout and visual rhythm, but make the experience authentically R&H GLACE. The product photography and real packaging label sell the ice cream; the packaging label must never be mistaken for the website logo.
