
---
name: rh-glace-exact-menu-design
description: Reproduce the exact layout, visual composition, typography and pastel illustration style of the provided vintage ice cream menu reference for R&H GLACE.
---

# R&H GLACE — Exact Vintage Ice Cream Menu

## CRITICAL INSTRUCTION

Reproduce the provided reference image as faithfully as possible.

This is NOT a redesign.
This is NOT a modern interpretation.
This is NOT a generic e-commerce menu.

The reference image is the single source of truth for the visual composition.

Preserve its layout, proportions, decorative placement, typography hierarchy and spacing.

Only adapt the content to R&H GLACE.

## 1. Canvas

Create a vertically oriented menu card.

- Desktop aspect ratio: approximately 7:10.
- Background: uniform warm cream (#F8F7E8).
- No outer border.
- No card shadow.
- No rounded outer container.
- No gradients.

The card must resemble a printed vintage ice cream menu poster.

## 2. Header Layout

The header occupies the upper portion of the composition.

### Upper-left illustration

Place a large hand-painted ice cream illustration.

- Position: top-left corner.
- Partially cropped by the card boundaries.
- Behind or beside the illustration, add a large pastel yellow circular shape.
- Illustration should have organic painted contours.

### Main title

Position the title in the upper-right area.

Text:
ICE CREAM

- Large decorative condensed typography.
- Muted burgundy color (#A65E62).
- Tall narrow letters.
- No bold geometric fonts.

Below the title:

MENU

- Smaller size.
- Dark brown color (#512B27).
- Thin condensed typography.
- Right-aligned with the main title.

## 3. Exact Category Grid

This section is essential.

Reproduce the original three-category composition.

Desktop layout:

- Category 1: upper-left.
- Category 2: upper-right.
- Category 3: lower-left.
- Large decorative ice cream illustration: lower-right.

Do not transform this into a conventional grid of cards.

Do not place categories inside bordered containers.

Each category is directly placed on the cream background.

## 4. Category Labels

Every category has a horizontally elongated rounded pill.

Use these colors:

- Category 1: #F7E84D.
- Category 2: #F5B5BC.
- Category 3: #76D7E3.

Label specifications:

- Approximately 170px wide on the reference desktop proportions.
- Approximately 48px tall.
- Fully rounded corners.
- Centered uppercase text.
- Dark brown typography.
- No shadow.
- No border.

## 5. Product Lists

Each category contains four products.

Every product row follows this exact composition:

PRODUCT NAME ........ PRICE

Layout:

- Product name aligned left.
- Fine dotted separator occupying available space.
- Price aligned right.
- Consistent baseline.
- Equal vertical spacing.

Typography:

- Clean geometric sans-serif.
- Dark charcoal/brown color.
- Regular weight.
- Approximately 16px on desktop reference proportions.

Avoid using continuous solid separator lines.

Use dotted separators.

Never place products inside individual cards.

## 6. Lower-right Illustration

Place a large decorative ice cream illustration in the bottom-right corner.

- Large hand-painted ice cream sundae.
- Chocolate details.
- Cream whipped topping.
- Organic watercolor-like shapes.
- Pastel pink circular background.
- Partially cropped by the bottom and right edges.

This illustration must occupy a significant portion of the lower-right composition.

It must not overlap the product list.

## 7. Illustration Style

Both illustrations must share the same visual style.

Requirements:

- Hand-drawn appearance.
- Vintage food illustration.
- Painterly contours.
- Organic shapes.
- Soft color transitions.
- Slightly imperfect outlines.

Do not use:
- Modern 3D renders.
- Photorealistic food photography.
- Flat corporate vector icons.
- Emoji.
- Generic stock iconography.

## 8. Web Implementation

Use the existing project architecture.

- React / Next.js.
- TypeScript.
- Tailwind CSS.
- Existing Supabase integration.

Separate the composition into reusable components:

- IceCreamMenu
- MenuHeader
- MenuCategory
- MenuProductRow
- DecorativeIceCream

Keep the content data-driven.

Retrieve actual categories, products and prices from the existing database.

Never invent prices.

Do not modify the database schema just to reproduce the visual design.

## 9. Responsive Behavior

Desktop:
Preserve the original three-section arrangement exactly.

Tablet:
Reduce the scale while maintaining the same relative positions.

Mobile:
Keep the same visual hierarchy and reading order.
Stack categories only when necessary to prevent overlap.
Keep decorative illustrations in their corresponding corners.

Do not redesign the mobile version into generic product cards.

## 10. Final Validation

Before finishing, compare the implementation with the reference.

Check:

- Header position.
- Illustration positions.
- Category positions.
- Label dimensions.
- Product alignment.
- Dotted separators.
- Typography proportions.
- Background color.
- Overall composition.

The result must be immediately recognizable as the same menu design.
