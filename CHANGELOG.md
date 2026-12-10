# 8.0.0

Choose one look for the theme toggle, menu button and slotted header buttons, including search.

- Set `--esp-header-button-style` to `plain` for bare icons with fitted ink, visible keyboard focus and a minimum `2.75rem` target. Short fixed headers reserve space for visible plain buttons. The default `button` keeps the framed look.
- Replace `--esp-header-theme-toggle-style` and `--esp-header-menu-button-style` with `--esp-header-button-style` in each light and dark theme and in each context that sets a header button style. If the old settings differed, choose one style for all buttons in that header. Both old keys have been removed.

# 7.18.0

Fit breadcrumb trails on compact screens and keep artwork context checks focused on the paint they use.

- At 50em and narrower, set compact breadcrumb padding, gap and shape without changing the desktop trail. Use the compact `unframed` shape to show plain links with separators.
- Style trail alignment through the `esp-breadcrumbs` `nav` part.
- Artwork contexts skip automatic contrast warnings for input and action controls while keeping content checks and requested paint assessments.

# 7.17.0

Give breadcrumb pills more room, style info cards and action controls, and declare contexts dedicated to artwork.

- Set `--esp-breadcrumb-padding-block` and `--esp-breadcrumb-padding-inline` to size the space inside each crumb. Set `--esp-breadcrumb-gap` for the space between crumbs and their separators.
- Set `--esp-info-link-decoration` for resting links, `--esp-info-link-underline-offset` and `--esp-info-link-underline-thickness` for the line, and `--esp-info-icon-display` to `none` to hide the icon strip. Configured link decoration underlines on hover and keyboard focus.
- Set `--esp-info-icon-position` to `start` or `end` to move the strip with the writing direction. Host stylesheets can use `--esp-info-heading-size` for the message heading.
- Set `purpose: "artwork"` on a named theme context used only to tint decoration. The context keeps its semantic color checks and explicit paint assessments.
- Set `--esp-button-font-family` to `body` or `heading`, and `--esp-button-font-size` to a length from `0.75rem` to `2rem` for the label and icon.
- Set `--esp-badge-font-family` to `body` or `heading`, and `--esp-badge-size` to `small` or `medium`, in a scheme or context. An explicitly medium badge keeps that size. `--esp-overline-letter-spacing` exposes an optional letter spacing override for an application's overline label.
- A stylesheet can use `--esp-section-band-background` for an opted-in section such as a comments band. Choose `transparent` or a semantic surface. Set `--esp-section-band-border-width`, `--esp-section-band-border-style` and `--esp-section-band-border-color` for its top divider. A width of `0` or a style of `none` removes the divider.
- `esp-page::part(main)` exposes the main content track for styling. Its overflow clips by default.

# 7.16.0

Draw art behind a page, set the header's theme toggle and menu button plain, rule the footer, lay a footer link group in a row, and lint a context only for what it authors.

- Page decoration (ESP0288): `esp-page` gains a `decoration` slot, with a `decoration` part, that paints above the page background and below the content, so margin ornaments and textures can bleed past the content column. It is decorative: hidden from assistive technology, inert, never changes the page's size, and hidden under forced colors. Themes gain `pageBackgroundImageSize` (`auto`, `cover`, `contain`, or one or two lengths or `auto`) and `pageBackgroundImageBlendMode` (`normal`, `multiply`, `screen`, `overlay` or `soft-light`), per scheme; an invalid value is dropped. `--esp-page-canvas-background` is now settable in theme `componentProperties`, so a theme sets the gutter color per scheme. `--esp-page-footer-background` is a raw hook: set `transparent` to let the page image, canvas and decoration show behind slotted footer content. A standard `esp-footer` still paints its own surface. All of these leave a page unchanged when unset.
- Plain header controls, footer rules and link layout (ESP0289): set `--esp-header-theme-toggle-style` and `--esp-header-menu-button-style` to `plain` (or `button`, the default) to draw the theme toggle and the menu button as a bare icon with no fill, frame or shadow, and `--esp-header-plain-icon-color` for the icon. The icon color is fitted to the header with a WCAG 3:1 floor and an APCA Lc 60 target, so on a ground where no ink reaches Lc 60 the 3:1 floor still holds and the fit report says so. The promoted close control gets an ink fitted to the drawer, and a plain control keeps a 2.75rem minimum target, which the header's reserved height and the page's fixed-header offset include. Set `--esp-footer-border-width`, `--esp-footer-border-style` and `--esp-footer-border-color` for the footer's top rule (a raw `--esp-footer-border` still wins, and width `0` removes it), and `--esp-footer-bottom-border-width`, `--esp-footer-bottom-border-style` and `--esp-footer-bottom-border-color` for a rule above the bottom row (off by default). `esp-footer-link-group` takes `layout="inline"` to lay its links in a wrapping row instead of a column. `esp-header` exposes a `brand` part, beside the footer's, so a site can set properties such as `font-synthesis` on the brand text with `::part(brand)`.
- Fit report and paint derivations (ESP0290): a context's component pair is linted only where the context authors the ink or the ground it pairs with, so a root-authored header button no longer raises `apca-target-unmet` in a context that never renders one. A fit report row gains an optional `inherited: true` (and `inheritedInks` for a fill with several inks) on context surfaces, so committed expected fit reports that have context surfaces drift and must be regenerated. Each measured paint pair gains `groundColor`, the ground it was measured against as `color(srgb r g b / alpha)`. `describePaintDerivation(id)` from `@taprootio/espalier/shared/theme` returns one plain sentence for a header paint derivation, such as `header-button-ring-ground`, or `undefined` for an unknown id.
- Taproot applies these from the Taproot release that adopts 7.16.0; until then, setting them has no effect on Taproot pages.

# 7.15.0

Let themes lower contrast targets, tune chroma per context, style more components, shape the site page and request optical sizes.

- Set `contrastTargets` at the theme root or in a context to lower a paired ink's APCA target from its default toward Lc 60: `typeOverline`, `typeCaption`, `typeLabel`, `typeLead`, `text`, `link`, `linkHover` and `dangerText`. A theme only lowers a target, never raises it, and `actionText` is not settable. A lowered ink still holds WCAG 2 AA 4.5:1, so on a mid-tone ground it can land short of the declared Lc, and the fit report and `apca-target-unmet` lint say so. A context's map merges over the root's per token. A lowered row in the fit report carries `apca.targetFrom` (`theme` or `context`). A theme that declares no targets compiles as it did in 7.14.0.
- Set `chroma` (a `{ min, max }` range per semantic color) in a context. A context's range replaces the root's for that color only, and layered themes merge per color.
- Set `--esp-info-background`, `--esp-info-color`, `--esp-info-border-color`, `--esp-info-border-width`, `--esp-info-border-style` and `--esp-info-icon-color` for `esp-info` cards, with the text color fitted to an authored fill.
- Set `--esp-button-shape`, `--esp-breadcrumb-shape` and `--esp-header-button-shape` to `pill`, `theme` or `square`.
- Set `--esp-breadcrumb-background`, `--esp-breadcrumb-border-color` and `--esp-breadcrumb-border-width` to fill and frame breadcrumbs. The link and current-page inks are fitted to an authored fill.
- Set `--esp-header-button-background`, `--esp-header-button-color`, `--esp-header-button-border-color`, `--esp-header-button-border-width` and `--esp-header-button-shadow` to frame and fill header buttons. A pill or shadow insets the button but never clips its glyph. An authored fill, frame and shadow survive tall chrome, and the focus ring is checked against the fill and the border. Use shadow elevation 1 or 2 on header buttons: a step-3 shadow can be clipped by the header in a standard header.
- Set `--esp-image-border-color` and `--esp-image-overlay-color` for an image's frame and banner overlay.
- Set `--esp-shadow-1-opacity`, `--esp-shadow-2-opacity` and `--esp-shadow-3-opacity` to tune each elevation step's opacity.
- Set `--esp-heading-glow-color`, `--esp-heading-glow-blur` and `--esp-heading-glow-opacity` to give headings (h1 to h4) a glow. A context can turn it off or back on, and an author's own heading shadow wins when the glow is off.
- Set `--esp-page-sheet-max-width` on a `contained` `kind="site"` `esp-page` to show its header, main and footer as one centered sheet, with `--esp-page-sheet-radius` for its corners and `--esp-page-sheet-block-inset` for the canvas above and below. These are page properties, not theme properties. The page's background image paints on the sheet itself, and the canvas image shows in the gutters. The sheet is full width below the compact breakpoint, and an open flyout or preview takes the width it needs.
- Each font in `css/fonts/font-definitions.json` records its variable `axes` (`{ tag, min, max }` per axis, in Google's order) when it has any; static fonts gain nothing. `googleFontStylesheetUrl(family, weight, axes)` takes them and requests a family's whole `opsz` range, so large text uses the optical-size master. Without `axes` the URL is unchanged. Google serves no `opsz` range for Cal Sans, so it is requested weight-only.
- The theme fit report gains an optional `inks` array on a component property row, listing the further inks fitted to the same fill.
- Taproot applies these from the Taproot release that adopts 7.15.0; until then, setting them has no effect on Taproot pages.

# 7.14.0

Style the frame, body grid, header dividers and header separator of rich-text tables separately.

- Set `--esp-table-border-style` and `--esp-table-border-color` beside `--esp-table-border-width` for the table frame and its stacked row cards, and a width, style and color for each of `--esp-table-grid-*` (lines between body cells), `--esp-table-header-divider-*` (lines between header cells) and `--esp-table-header-separator-*` (the rule under the header row) in theme `componentProperties`, per scheme. Styles are `solid`, `dashed`, `dotted`, `double` or `none`; the frame has no `none`, so set its width to `0` to remove it. Author the colors as a semantic color name or an anchor-and-lightness mapping; a brand hex goes in `anchors`. Espalier emits each property only when a theme sets it, and the site that renders rich-text tables paints them with today's `0.0625rem` solid line in the zone border color as its fallback. Taproot applies them from the Taproot release that adopts 7.14.0; until then, setting them has no effect on Taproot tables.

# 7.13.0

Theme the border width and shadow of rich-text tables.

- Set `--esp-table-border-width` (from `0` to `0.25rem`) and `--esp-table-shadow` (`none`, `1`, `2` or `3` as a theme elevation step) in theme `componentProperties`. The site that renders rich-text tables paints its table frame and stacked row cards with them, so a theme sets the table's edge and depth once. Espalier emits neither property when a theme leaves it out, and the consumer supplies its own fallback. Taproot applies them, with `0.0625rem` and `none` as fallbacks, from the Taproot release that adopts 7.13.0; until then, setting them has no effect on Taproot tables.

# 7.12.0

Keep the layout and elevation of a box with the surrounding surface visible.

- Add `transparent` to `esp-box` to leave its background color and image unpainted. The box keeps its padding and shadow, and fields inside it follow the surrounding surface.

# 7.11.0

Style preformatted code blocks independently in each color scheme.

- Set `--esp-pre-background`, `--esp-pre-color` and `--esp-pre-shadow` in theme `componentProperties` to style code blocks. Espalier fits their text toward APCA Lc 75 against the block background and uses the theme's elevation steps for the shadow.

# 7.10.0

Ease button movement like cards, add a filled button border color, and name a derived outline hover fill in the fit lint.

- A button's hover and press move (`translate`) and its shadow step (`filter`) now ease over 0.2s, the timing of Taproot cards, instead of jumping, so a button beside a card moves with it. The fill fade keeps its 0.5s, and an outline button with a theme fill still changes fill at once. Reduced motion does not animate the move or the shadow.
- Set `--esp-button-border-color`, at the root or in a context, to color the border of filled buttons, intent buttons included. Hover and focus lighten it as they lighten the field border. Unset, the border is unchanged: `--esp-field-border-color`, then the zone's border color. Outline buttons keep `--esp-button-outline-border-color`, and incognito buttons have no border.
- The `apca-target-unmet` lint now says "the label on the unset `--esp-button-outline-hover-background`, derived as `--esp-button-outline-background` × 0.88" when a shortfall belongs to the hover fill Espalier derives from the resting fill, instead of "fitted to" a property the theme never set. A hover fill the theme authors is named as before. The lint's `tokens` and `measured` are unchanged.

# 7.9.0

Add theme controls for byline color, header depth, the footer's bottom row, badge shape, button hover toward the shadow, outline hover fills and heading size on phones, and report fitted label contrast.

- Set `--esp-byline-color` in `componentProperties` for article byline links. Espalier fits it to the page background at APCA Lc 75; the site that renders bylines paints with it.
- Set `--esp-header-shadow` to a theme elevation step (`none`, `1`, `2` or `3`), and `--esp-header-border-bottom-width` (from `0` to `0.5rem`) for the header's bottom border. Unset, the header keeps its soft shadow and 1px border.
- Set `--esp-footer-bottom-size` to `tiny`, `small` or `normal` to size the footer's bottom row. Content sized in `em`, such as social-link icons, scales with it. Unset, the row keeps the footer's text size.
- Set `--esp-badge-shape` to `pill`, `theme` (the theme's border radius) or `square`. Defaults to `pill`.
- `--esp-button-hover-offset` now accepts negative values, down to `-0.5rem`, which move the button down and right toward a hard offset shadow. For a button that presses into its shadow, rest on `--esp-button-shadow` `2`, hover with `--esp-button-hover-shadow` `1` and a hover offset of `-0.125rem`, and press with `--esp-button-press-offset` `0.25rem`. The hover and press hit areas follow the move, so the button does not flicker under the pointer.
- Keyboard focus now moves a button and changes its shadow as hover does, on a device that can hover; elsewhere it changes only the shadow. A theme that sets `--esp-button-hover-shadow` now shows it on a keyboard-focused button. Reduced motion keeps the shadow change and drops the move. A keyboard press now drops the shadow and the focus glow, as a pointer press does.
- A filled outline button now hovers on its own fill, darkened as a filled button's hover is, with a fitted label and border, instead of the link hover colors. Themes that set `--esp-button-outline-background` change on hover. Set `--esp-button-outline-hover-background` to choose the hover fill; its label is fitted to it. An outline button without either keeps the link hover colors.
- Set `typeRatioMin` in a theme for a smaller type ratio at the smallest viewport, so large headings stay smaller on phones while wide screens keep `typeRatio`. It must be above 1 and at most `typeRatio`; a theme loaded with any other value ignores it. With it set, every fluid type size, the display recipe included, keeps at least 0.0625rem (1px at a 16px document root) that scales with browser zoom, so text still grows when zoomed; a smallest size is raised where needed. A size whose bounds meet is a fixed `rem` value, which scales with zoom in full. Unset, the type scale is unchanged.
- Native headings now set `text-wrap-style: balance`, so wrapped headings break into lines of even length. A heading that does not wrap, such as one inside `white-space: nowrap`, still does not.
- The theme fit report adds an `ink` field to the `componentProperties` row of a fill with a fitted label, such as `--esp-button-outline-background` or `--esp-footer-heading-background`: the fitted ink, its APCA Lc against its target and its WCAG ratio. A filled outline button's derived hover fill gets its own row. `apca-target-unmet` now names a fill whose fitted label misses its APCA target, which can happen on a mid-tone fill, where the label holds WCAG 4.5:1 first. Footer paint measurements of a hovered or focused outline action measure the fitted hover ink on the hover fill.

# 7.8.0

Stop outline buttons printing a ghost label, and add a button shadow color, an outline fill and border color, and a settable footer heading color.

- An `outline` button now casts its drop shadow only on a theme fill. A drop shadow copies everything painted, so a transparent outline button printed its label and border twice, offset by the shadow. A transparent outline button no longer draws a shadow; a theme that wants one sets `--esp-button-outline-background`. Every other button look keeps its shadow.
- Set `--esp-button-shadow-color`, at the root or in a context, to recolor the theme elevation steps of `--esp-button-shadow` and `--esp-button-hover-shadow`. A raw shadow keeps its own color, the focus glow and other shadowed elements keep the zone's shadow color, and a theme that does not set it is unchanged.
- Set `--esp-button-outline-background` to fill an `outline` button at rest. Its label color is fitted to the fill, its border follows the label unless `--esp-button-outline-border-color` sets one, and a fill turns on the button's shadow. Hover and focus keep the link hover colors. A raw CSS declaration of the fill paints nothing.
- Set `--esp-footer-heading-color` in `componentProperties` to color footer headings and the configured brand. It wins over the fitted heading ink, and an explicit brand color wins over it for the brand.
- Fitted footer heading ink, and the outline label ink, now also reach a WCAG contrast of 4.5:1 against their fill. The fitted heading ink can change on a mid-tone fill, where a light ink used to pass APCA and fail WCAG. Footer paint measurements of an outline action now measure the fitted ink on its fill when one is set.

# 7.7.0

Add an outline button, button hover and focus controls, quote and code frames, tagged list numbers and a footer heading fill, and fix quote fonts and footer heading marks.

- Set `outline` on `esp-button` for a transparent button whose border and label use the link colors, with the link hover colors on hover. It keeps the filled button's border width, shadow, hover motion, press and focus outline.
- Set `--esp-button-hover-offset` to lift a button up and left on hover, `--esp-button-hover-shadow` to change its shadow while hovered, and `--esp-button-focus-color`, `--esp-button-focus-width` and `--esp-button-focus-offset` to draw an outline on keyboard focus in place of the soft glow. A disabled button does not move, a press wins over the hover, and reduced motion skips the move. Theme fit measures the focus outline against the page background and the surface it sits on.
- Fixed `--esp-blockquote-font-family` not reaching a quote's paragraphs and lists, which kept the body font.
- Set `--esp-blockquote-frame` to `full` to draw the quote bar on all four sides, `--esp-blockquote-glyph-size` (from `0` to `2.5em`, where `0` hides the opening mark and its padding) and `--esp-blockquote-surface` to fill the quote with `layer1`, `layer2` or `background`.
- Set `--esp-code-border-width` for inline code and `pre` borders, and `--esp-code-shadow` for inline code.
- Set `--esp-ordered-list-marker-frame` to `tag` to draw each ordered-list number as an inline-code tag, sized for three characters at a monospace code font. Lists with a `type`, `role="list"`, `reversed` or `li[value]`, or numbered in a Roman marker style, keep their own markers. In `tag` mode Espalier owns the marker geometry of the `ol > li` items: consumer `overflow`, `list-style` and `::before` on those items are not supported.
- Heading marks no longer reach headings inside `esp-footer`. Set `--esp-footer-heading-background` to fill behind both slotted and link-group footer headings; the default heading ink is fitted to the fill, and `--esp-footer-heading-color` still wins. Paint measurements use the `footerHeadingFill` flag for it, `footerActionOutline` for an outline footer action and `buttonFocusOutline` for the focus outline.
- The token manifest marks settable properties that can only repaint, never move layout, with `paintOnly`.
- Theme fit messages for a collision in a `contexts.<name>` that involves the action color no longer advise retuning through `intents`, which a context cannot set. A length that is out of range or written in px now says which unit is accepted, with an example.
- `compileFontPlan` adds a bold companion face for the body font to `requests`: the face CSS weight matching selects for `bolder`, added only when it is heavier than the body face. It is declared as an ordinary `@font-face`, so it downloads only when a page shows bold body text. Do not preload it.

# 7.6.0

Tune shadows, buttons, quotes, lists, code, navigation and footers through settable properties, and fix several paint and reach details.

- Set `--esp-shadow-1-geometry` to `--esp-shadow-3-geometry` in `componentProperties`, at the root or in a context, to change the offsets and blur of each elevation step. Defaults match the previous shadows.
- Set `--esp-box-shadow` and the new `--esp-button-shadow` to `none` or an elevation step `1`, `2` or `3`. The button draws its shadow as a drop shadow and has none by default.
- Set `--esp-button-border-width` and `--esp-button-press-offset` to change a button's border and how far it moves while pressed. The move is skipped under reduced motion.
- Set `--esp-menu-item-hover-indicator-color` and `--esp-menu-item-active-indicator-color` to color the bars under horizontal navigation items. Theme fit measures them against the background.
- Theme fit no longer measures the navigation focus ring against the hover bar; the ring is measured against the item background.
- Boxes paint the theme's `boxBackgroundImage` and its opacity unless `--esp-box-background` is set, so the "lines" preset now shows on boxes.
- Set `--esp-ordered-list-marker-style` and `--esp-list-marker-color` for ordered-list numbering and list markers in native prose.
- Set `--esp-blockquote-bar-width`, `--esp-blockquote-shadow` and `--esp-blockquote-font-family` to shape quotes; the family is left alone unless set.
- Set `--esp-heading-1-mark-color` through `--esp-heading-4-mark-color` and `--esp-heading-mark-height` to paint an underline or highlighter mark beneath native headings. Headings are unchanged until a mark color is set.
- Set `--esp-code-border-style`, `--esp-code-border-color` and `--esp-code-background` to restyle inline code, and the border of `pre` blocks.
- Set `--esp-footer-brand-hover-background` and `--esp-footer-brand-hover-transform` for the footer brand link alone, and `--esp-footer-link-hover-bg` through `componentProperties`.
- Set `--esp-section-decoration-repeat` to tile a section decoration mask. It does not repeat by default.
- In the token manifest, the footer and header surfaces list only layer 2 in `paints`, and each status color (danger, warning, success, info) now lists where it is painted.

# 7.5.0

Refine footer contrast, personalize breadcrumb separators, and style linked badges.

- Footer headings and links use branded colors fitted to the default raised footer surface in each scheme and context. Theme fit reports expose the requested and emitted colors for that surface.
- Set `--esp-breadcrumb-separator-stroke-width` to adjust built-in line marks. Directional marks mirror in right-to-left trails, including custom marks carrying `data-mirror-rtl`.
- Set `linked` on a badge inside an anchor for a decorative link mark and separate fill, border, and ink in the resting, hover, and keyboard focus states. Theme fitting measures the ink against the fill for each state.
- For an anchor in the light DOM under `esp-root` whose only content is a badge, add `data-esp-badge-link` to keep interaction paint on the rounded badge. Set `--esp-badge-link-focus-ring-color` independently of focus ink. The outside ring defaults to the link color.

# 7.3.0

Theme individual component details by color scheme and context, and see where semantic colors are painted.

- Set supported `componentProperties` in a theme or a named context. The token manifest describes accepted values, defaults and contrast pairings. Theme fit reports show authored and resolved values, including contrast adjustments.
- Look up `paints` on each semantic color in the token manifest to find the components, parts and states it reaches. Read `ROLE_DERIVED_SURFACE` and `ROLE_DERIVED_INK` from `@taprootio/espalier/shared/theme`.
- Set the decorative quote bar and opening mark colors independently, and theme native document headings from h1 through h4.
- Neutral badges use the local layer 2 background, semantic text and border by default. Status badges continue to use their intent colors.
- Set footer link decoration for each role and adjust footer heading size. The default heading size is `normal`, including the aside heading.
- Pick a breadcrumb separator and trail-end glyph independently. The default separator uses 70% of the crumb color mixed with transparency, and its size is themeable.

# 7.2.0

Measure the contrast of text, icons and focus indicators as Espalier actually paints them.

- Theme fit reports can measure enabled paint for headers and footers, including navigation drawers, hover and keyboard focus. View WCAG ratios for both color schemes.
- Browser tests can import `@taprootio/espalier/testing` or inject its standalone script to compare rendered paint with the catalog. Register consumer paint through the same API.
- Header controls show a keyboard focus indicator within the control, and the header brand link shows an outline in both normal and forced colors.
- Blank scheme-specific brand colors fall back to the generic brand color in the header, footer and fit report.

# 7.1.1

Keep navigation paint inside its theme context.

- Let focused buttons use their enclosing theme context's shadow color in dark mode, including headers and drawers, while preserving the existing dark shadow outside a context.
- Size a panel drawer's scrim from its existing insets so it covers the page below the header.

# 7.1.0

Configure footer placement and text independently, with faithful themed previews.

- Align the brand, link columns, aside and utility content across wide, wrapped and stacked footer layouts, with sparse overrides and independent text alignment.
- Opt into natural logo boxes to remove space left by a width-capped image while preserving existing fixed sizing by default.
- Consume public alignment context in custom footer content and read the current layout through a read-only property and change event.
- Preview theme scales at a virtual viewport width while preserving custom theme ratios, fonts and document-root font semantics.

# 7.0.0

Footers share equal tracks with configurable region spans and optional larger branding in the stacked layout.

## Breaking

- Removed the `esp-footer` `columns` attribute; choose widths with `brand-span` (1–3), `aside-span` (1–2), and `esp-footer-column` `span` (1–2).
- Removed the `groups` shadow part; link columns and bare link groups now participate directly in the shared row.
- Removed `--esp-footer-link-group-min-width`; track widths follow the available content width and region spans.
- Removed the exported `FooterColumns` type.
- Spans replace the nested layout: every span adds an equal track, with no total-track cap. Omitted or invalid spans become 1. Above 64rem of footer content-box width all regions share one row; above 48rem through 64rem the brand occupies its own full-width row. Long words can wrap mid-word within their region.
- At 48rem of footer content-box width and below, bare link groups now stack with every other region at full width, ignoring spans.

## Added

- Decorative footer examples keep brand ink readable over their artwork in both light and dark schemes.
- Set `--esp-footer-brand-text-size` to size configured brand text. In the stacked tier only, `--esp-footer-brand-logo-size-compact`, `--esp-footer-brand-logo-max-width-compact`, and `--esp-footer-brand-text-size-compact` can enlarge the brand; each falls back to its wide token and existing default.

# 6.15.1

Header controls stay in place while a pointer click takes over from keyboard focus.

- A scrolled header keeps its current height from a primary pointer press through activation, so opening navigation or a popover cannot lose its click to compaction. Cancelled presses, disabled controls and detached headers release the hold normally.

# 6.15.0

Footer colors now reach every paragraph and link inside `esp-footer`.

- Footer paragraphs, list items, headings and links follow `--esp-footer-color`, `--esp-footer-heading-color` and `--esp-footer-link-color` wherever they sit, including slotted link-group columns, aside text and the bottom row. Previously the page's text and link colors won, so a dark custom footer could show dark text and low-contrast links.
- Hovered footer links, including the brand link, use `--esp-footer-link-hover-color` and the new `--esp-footer-link-hover-bg`, which defaults to `var(--esp-color-link-hover-bg)`. Set it to `transparent` when the page's hover tint does not suit a custom footer background.
- The footer focus outline now defaults to `2px solid var(--esp-footer-link-color, var(--esp-color-link))`, so it follows a custom footer link color.
- Every footer link now shows the footer's focus ring at a 3px offset, not only link-group columns. Unclassed links also take the theme corner radius; a classed link keeps its own shape, and a classed link with its own focus rule keeps that rule.
- The footer color rules sit one element above the page's text and link rules. A consumer stylesheet that colors unclassed footer links with a selector below `(0,1,3)` now loses to them; use the `--esp-footer-*` variables instead. A classed link keeps any color rule on its own class, because the scope reaches classed links only at `(0,0,3)`.

# 6.14.0

Tall headers shrink with scrolling, and native quotations share one themed recipe.

- Tall fixed headers with compact behavior now shrink by the measured scroll distance, preserving stable page flow through partial and full compaction.
- Set `min-height-multiplier` with `compact-size="standard"` to choose a taller minimum row and logo while controls retain baseline sizes. The effective minimum is capped at the expanded scale; legacy compact sizing is unchanged.
- Compact logos appear at the first actual shrink. Tall header chrome stays expanded through partial shrink and at a minimum above the baseline; equal or larger minima keep expanded branding and geometry.
- Import `blockquoteStyles` from `@taprootio/espalier/shared/blockquote-styles` to give selected native quotations a themed panel, local lead typography and one decorative opening mark in document CSS or Lit editors. Pass an optional figure selector for native captions and work titles; unrelated quotes keep their styles. The SVG mark needs CSP `img-src data:` and disappears when blocked or in forced colors.

# 6.13.2

`esp-button` now passes its `aria-label` to the inner button or link.

- A button that shows text, an icon-only button and a link button expose the host `aria-label` as the inner control's accessible name, and the name updates when the attribute changes or is removed. Icon-only buttons still fall back to `label`.

# 6.13.1

Expanded headers align navigation, simplify icon controls and give calls to action room to breathe.

- Tall expanded headers center menu and end actions vertically, omit the current-item underline and remove icon-control backgrounds, borders and shadows. Compaction restores standard chrome.
- Header navigation buttons have themed margins between actions and at the header edge, with smaller default padding that respects explicit overrides. Tall rows retain every button border and theme corner radius.
- Full-screen drawers keep the existing close button's chrome at the viewport's top/end corner, with space above the brand and stable placement through resize.

# 6.13.0

Headers support button links, scalable height and compact logos, while sections gain responsive columns.

- Set menu-item appearance to button for a call to action; it keeps its link or action semantics in inline menus, header-end links and drawers.
- Button current state renders a noninteractive current-page label. Public wrapper, control and label parts support composed typography.
- Set `height-multiplier` from 1.0 to 5.0 in tenths. In a fixed `esp-page`, combine `scroll-behavior="compact"` with `compact-size="standard"` to compact to the standard height. Optional `compact-brand-logo`, `light-compact-brand-logo` and `dark-compact-brand-logo` sources have scheme-aware fallback; controls and extra rows retain their baseline sizes.
- Wait for initial header geometry with `esp-page.whenHeaderGeometryReady()` and read the `--esp-page-header-expanded-size` export for stable reservations and anchored content. Use `--esp-page-visible-header-offset` to override visible clearance through compaction.
- `esp-columns` lays out two or three independent regions with equal, 40/60 or 60/40 two-region ratios (three regions are equal only), stacking every region together when its container is too narrow for readable content. Its themed gap and original content order stay intact through layout changes.

# 6.12.1

Nested navigation disclosures keep their own expansion state.

- Collapsing or reopening a nested drawer group leaves its parent and the navigation drawer open, including keyboard activation.

# 6.12.0

Selected header links can sit beside the header controls while keeping one navigation tree.

- Set `header-end` (`headerEnd`) on a top-level linked `esp-menu-item` in a header's primary horizontal menu. Inline headers show these links before the action buttons; auto and forced drawers keep the full source order in one menu. Standalone, nested and button items retain their ordinary presentation.
- Auto fit accounts for both navigation regions at their natural widths. Explicit Inline keeps the menu and end links reachable within constrained columns, and also takes precedence over the minimal layout. Header actions retain their natural targets.
- Horizontal scrolling menus show dropdown panels in the top layer so they remain visible outside the scrolling rail. Existing disclosure keyboard, focus and outside-click behavior stays with the group.
- Radio groups preserve each option's own disabled setting when the group toggles, and release inherited disabled state safely when options move or disconnect.
- Link destinations, current-page state, icons and new-tab cues follow each presentation, with one active view through drawer changes and source updates.

# 6.11.0

Drawer navigation controls fit their labels, and trees can limit where children are added.

- Menu links and dropdown controls in drawers use content-sized hit regions; dropdown carets stay beside their labels instead of at the row edge.
- Tree nodes can set `graftTarget: false` to remove child-add controls and block Insert and pending graft commits, while omitted values retain existing behavior.
- Drawer labels retain their padding, keyboard controls, focus behavior and accessible disclosure state in panel and full-screen presentations.

# 6.10.0

Navigation can now carry plain HTML links that search engines and HTML-only readers can follow, and breadcrumb trails become a labeled landmark that wraps on narrow screens.

- `esp-menu-item`, `esp-menu-group` and `esp-breadcrumb` accept an optional `<a slot="link" href>` copy of their link, and `esp-header` and `esp-footer` accept an `<a slot="brand-link" href>` copy of the brand link. Crawlers, link previews and readers without JavaScript see a real link in the delivered HTML. Once a component loads, the copy is never shown, focused or announced; the attributes still drive what renders, so keep the copy equal to them (same `href`, the visible label as its text, and `target`/`rel` on menu links that set them).
- Before a component loads, its copy shows as an ordinary link. Pages that reveal content before components load and want no flash can hide copies, at the cost of readers without JavaScript: `:not(:defined) > [slot="link"], :not(:defined) > [slot="brand-link"] { display: none; }`.
- Focus traps in dialogs, flyouts, search and the lightbox skip the link copies of components that have loaded, so Tab never stops on a link that cannot take focus. Before a component loads, its copy is an ordinary link and stays reachable.
- A menu item now counts only children without a slot name (or with an empty one) as its icon, so a named-slot child no longer sets the icon layout.
- `esp-breadcrumbs` renders its trail as a `nav` landmark named `Breadcrumb`; set `aria-label` to name it in another language. If you already wrap the trail in your own `nav`, drop that wrapper to avoid a nested duplicate landmark.
- The current-page crumb (a crumb without `url`) renders as `<span aria-current="page">` instead of `<label>`, with the same bold, italic and color. Tests that look for `label` inside a crumb need updating.
- A trail too wide for its line now wraps between crumbs instead of overflowing, and a long current-page label wraps onto further lines, breaking an unbroken word if it must. Linked crumbs stay on one line.

# 6.9.1

Header navigation groups align with neighboring items and expose their disclosure panels to assistive technology.

- Group labels use the same default color, font weight and row geometry as neighboring menu items in inline headers and full-screen drawers. Explicit group color overrides remain supported.
- Disclosure indicators scale with the label size and stay centered. Each disclosure button names its panel with `aria-controls`; Escape closes the group and restores focus before dismissing a containing drawer.
- Optional linked group labels retain their separate link and disclosure controls, including target and relationship attributes.

# 6.9.0

Menu links can open in another tab, and buttons and menu links announce that destination to screen-reader users.

- `esp-menu-item` and `esp-menu-group` accept `target` and `rel`, passed through to their links without classifying the URL. Empty values omit the attributes.
- Every `target="_blank"` link rendered by `esp-button`, `esp-menu-item` or `esp-menu-group` now appends “(opens in a new tab)” to its accessible name, including icon-only buttons. This applies to all consumers; tests matching exact link names need updating. There is no visible change. Replace the phrase with `newTabLabel` (`new-tab-label`) for non-English sites; empty text falls back to English. Current-page menu labels and controls without links have no cue.
- Drawer copies preserve link targets, relationships and translated cues. Activating a new-tab link closes the drawer and restores focus to its trigger; cancelling navigation leaves it open.

# 6.8.0

Album previews can offer one action of your own on each image, and their remove button can now be reached from the keyboard and can no longer be tapped unseen.

- **New: `esp-image-upload.previewAction`** (`{ label, icon }`) shows a labelled icon button in the lower-right of each completed preview. It is off by default and always visible when set, with no hover needed. Existing images offer it straight away and selected images once `onComplete` has run; it is hidden while an image uploads, after a failed upload, and while a preview shows that its image failed to load. Using it never removes the image, opens the file picker or starts a drag.
- **New: `esp-image-upload-preview-action`** fires once per activation by pointer, touch or keyboard. `detail.image` is the object in `uploadedImages` itself and stays the same object through reorder and upload completion, so an album that holds the same image twice can keep each use apart. `ImagePreviewAction` and `ImagePreviewActionDetail` are exported from the package root; `ImagePreviewAction` is also available from `./image-upload/helpers`, and `ImagePreviewActionDetail` from `./shared/events`.
- **Fixed: `esp-image-upload`'s remove button could not be reached with Tab on a completed preview.** It now takes focus on every preview, with a two-tone ring that shows on any photo, and Enter or Space removes that image. Focus then moves to Add photos, scrolling it into view if a long album has pushed it off screen. With a mouse, the button still appears only on hover or focus.
- **Changed: a device without hover now always shows the remove button.** One tap on a photo's empty corner used to remove the image with nothing visible to warn the user. A touchscreen laptop whose primary pointer has hover keeps the mouse behaviour.
- **Changed: an existing image's controls now name its position,** such as `Remove image 3 of 12` and `Edit details: image 3 of 12`, so that screen-reader users can tell the images apart. Selected images still use their file name. Tests that look these controls up by exact name need the new names.

# 6.7.0

Update individual repeater items without resetting a scrolled collection.

- **New: `esp-repeater.updateItems(callback)`** replaces or removes already loaded items in place, preserving their order and the current paging state. Return an unchanged item or `undefined` to keep it, a replacement to refresh its card, or `null` to remove it. Pending page requests continue normally, and removing the loaded tail requests the next page when needed; replacements alone do not fetch pages.

# 6.6.0

Hover and focus fills follow the theme context they sit in, and the page canvas image can stay fixed while content scrolls.

- **Fixed: field hover and focus fills, and tab and details hover fills, moved toward the ink inside an inverted context.** A focused field in a dark zone on a light page turned light under light text. They now follow the zone's own polarity, emitted with its color table, rather than the page scheme. Explicit `--esp-field-hover-bg`, `--esp-field-focus-bg`, `--esp-tab-color-button-hover`, and `--esp-details-color-summary-hover-background` overrides still win.
- **New: `--esp-page-canvas-background-attachment`** (`scroll` by default) lets the canvas gutter image stay fixed to the viewport while the page scrolls. Browsers that ignore fixed backgrounds, such as iOS Safari, scroll it with the page.

# 6.5.0

An open preview takes the width a capped main leaves it, so a page that shows both never leaves canvas beside the preview.

- **Changed: a resized preview or help pane is a floor, not an exact size, while main sits at its configured maximum.** The preview, then open in-grid help, absorbs the spare width up to `--esp-page-preview-max-width` and `--esp-page-flyout-max-width`, and canvas appears only once both stand at their maximums, in equal gutters on a centered page. Before, dragging the preview narrower on a wide page (or setting a retained width) kept it exactly that wide and the surplus became canvas on both sides.
- **Dragging toward a narrower preview has no visible effect while main is capped**, and the seam holds where main reaches its cap; dragging wider still works. The chosen width is kept and applies again when the page narrows. On a page where a pane has been resized, the exposed outer-edge separators now appear only when the panes are at their maximums.
- **Unchanged:** pages whose main is not capped, `kind="site"`, and pages where no pane has been resized (configured `--esp-page-*-default-width` values stay exact targets until then) keep their exact widths. There is no opt-in attribute and no new token; to keep canvas, bound the panes with their maximum tokens. The Page alignment guide documents the rule.

# 6.4.0

A full-screen dialog can be bounded to a rectangle, so the rest of the page stays visible around it.

- **New: four inset custom properties on `esp-dialog`**: `--esp-dialog-inset-block-start`, `--esp-dialog-inset-inline-start`, `--esp-dialog-inset-inline-end`, and `--esp-dialog-inset-block-end`. Each is a length measured from the viewport edge and defaults to `0px`, so a dialog that sets none covers the viewport exactly as before. Set them on the `esp-dialog` host and the dialog's scrolling surface and both backdrop layers paint only inside the rectangle. They are logical: inline start is the left edge in left-to-right text and the right edge in right-to-left text.
- **`esp-box full-screen` fills the bounded rectangle.** It takes its position and size from the same four properties, from the dialog host or any ancestor, and its scroll container now follows the box instead of the viewport. Without the properties it still fills the viewport.
- **Bounds change where the dialog paints, not what is reachable.** The dialog has never closed on an outside click, so clicks on the uncovered region reach the page unless something there is `inert`. Inside `esp-page`'s markup the page's tracks are inert as before, so the uncovered header and preview are not clickable; a dialog that is a direct child of another component's shadow root leaves the page around it live. The Tab trap and `Escape` act only while focus is inside the dialog, so a click on an uncovered control takes focus out of it. Set `inert` on the uncovered regions that must not be reachable. The Dialog guide has the details.

# 6.3.0

A field fills one layer above the surface it sits on.

- Fields inside tab panels and boxes now follow the panel or box's declared layer: a layer-2 surface gives its fields layer 3, instead of the previous fixed layer 2. Default layer-1 panels and boxes still give fields layer 2. Dialogs give fields layer 4; headers, footers, and callouts give fields layer 3. Bare-page fields keep their layer-2 fill.
- New: `surface-layer="1|2|3|4"` selects an Espalier surface's default layer and declares depth for consumer-painted surfaces. The `@taprootio/espalier/shared/surface-layer` CSS helper supports consumer surfaces inside custom shadow roots. Nearest painted surface wins, independently of quiet/inverted contexts and color scheme.
- `--esp-field-background` overrides still win. Hover and focus derive from the resolved fill. At the layer-4 ceiling the resting field shares its container's fill, with the border and state treatments providing separation.

# 6.2.0

Banners gain a soft height contract, so a banner capped to the first fold or filling the viewport never clips its copy.

- **New: `--esp-image-banner-max-block-size`**, a soft cap. A banner is the smaller of its ratio height and the cap while its copy fits, exactly as with the same `max-block-size`, and grows past the cap when the copy (with its spacing) would not fit, giving the cap back once it does.
- **New: `--esp-image-banner-block-size`**, a soft target that replaces the ratio as the banner height (viewport-fill banners), and that copy grows the banner past in the same way.
- In the compact band (`compact-placement="below"`), the soft properties size only the image box and the band adds below it, so band copy is never clipped.
- `@taprootio/espalier/image/banner-static.css` reads both properties, so server-rendered banners lay out the same before and after upgrade (where container style queries exist: Chrome and Safari 18+; elsewhere a soft height applies at upgrade).
- **Fixed: a banner nested in another banner's overlay inherited the outer banner's ratio** when it had none of its own; it now keeps its image's own size. A real `max-block-size`, `block-size`, or `min-block-size` keeps its hard meaning, alongside a soft property too, and banners that set neither soft property are unchanged.

# 6.1.0

Banner overlays gain a copy-stack layout contract (supporting copy, one action, middle positions, a compact band, and a static first-paint layout), and pickers no longer pick the option a finger lands on when it starts scrolling.

- **New: middle content positions.** `esp-image`'s `content-position` takes `middle-start` and `middle-end`, centering the copy against the inline start or end edge and mirroring in right-to-left text. An `auto` scrim follows the copy to that edge.
- **New: a banner copy stack.** Beside `slot="overlay"` (the headline), banners take `slot="overlay-supporting"` for one supporting sentence and `slot="overlay-action"` for one native link or button. Together they lay out as one stack: grouped spacing (`--esp-image-overlay-gap`), the supporting sentence on the lead type role, a line length bounded by `--esp-image-overlay-measure` (`36rem` by default), and an action with a comfortable target and a two-tone focus ring that reads over any photograph. The scrim now covers every piece of overlay copy, not just the headline. A headline on its own lays out exactly as before.
- **New: `compact-placement="below"`.** Below the compact width the copy moves into a band under the image, on the banner scheme's own surface and ink, for crops that lose their quiet region at narrow widths. The default, `overlay`, keeps today's behavior.
- **New: `@taprootio/espalier/image/banner-static.css`.** A stylesheet that lays server-rendered banners out before `esp-image` upgrades, from the same attributes plus `--esp-image-static-ratio` and `--esp-image-static-compact-ratio`, so nothing shifts at hydration. The Image banners guide lists its inputs and limits.
- **Fixed: banner copy could be clipped.** Copy taller than the ratio's frame (text enlarged to 200%, long localized labels, a narrow column) was cut off; the banner now grows to fit it, the image covers the grown frame, and words too long for a line wrap. A banner whose copy fits keeps exactly its current geometry, and an explicit, capped, or stretched block size still wins.
- **Banner copy never moves with the image.** A transform or animation on a banner's projected image or `::part(image)` stays inside the image box, and under `prefers-reduced-motion` those animations and transitions stop.
- **Fixed: swiping a picker's option list picked the first option touched.** Pickers picked on the press, before the browser could tell a tap from a scroll, so on a phone every swipe chose an option and closed the menu; `esp-pick-one` also picked a hidden option behind its input when the input was tapped after scrolling. Options are now picked by the tap that ends on them, a press keeps focus (and a typeahead query) in the input, and a tap on the input only focuses it. This applies to `esp-pick-one`, `esp-pick-some`, and `esp-font-picker`, with or without typeahead.
- **Fixed: typing a typeahead filter after scrolling a long picker list could throw** while the list shrank.

# 6.0.0

Espalier 6 removes `esp-video`'s unused streaming adapter, and pickers now show an item's new label when its text changes after it was selected.

- **Breaking: `esp-video` no longer takes a streaming adapter.** The `adapter` property, `EspalierVideo.defaultAdapter`, and the `VideoAdapter` type are gone, along with the `"adapter"` value of `VideoSourceMode` (the `mode` in event details) and of `VideoErrorReason`. The element plays `src` where the browser can play `type`, and `fallback-src` otherwise; for a source every browser plays, set `type="video/mp4"`. Nothing else about the element changes: `type` still defaults to HLS, which Safari, iOS, and current Chrome play natively.
- **Fixed: a picker kept showing an item's old label after its text changed.** A picker copies its `esp-picker-item` children and removes them from the page, so a template that rewrote an item in place (Lit's `map` reusing elements by position, for example, when a placeholder entry is replaced by loaded data) changed nothing the picker saw, and `esp-pick-one` kept showing the placeholder. An item's `text`, `icon`, and `styles` changes now reach its picker: `esp-pick-one` re-renders the selected label, and `esp-pick-some` the selected chip. The selection follows the item's `value` and no `esp-value-changed` fires. `esp-pick-some` chips now also follow the new item when the items are replaced outright. An item element the picker no longer lists, whose `value` was rewritten, or whose items the host has since replaced from code, is ignored.
- **Fixed: a typeahead picker with `fetchItems` replaced the server's results when its items changed.** Picking in `esp-pick-some`, or any change to `pickerItems`, re-ran the local filter over the canonical items and swapped the remote results shown in the menu for them. The menu now keeps the server's results, with their selected marks updated, and a chip keeps the label of the remote result the visitor picked until the item with that value changes or first arrives. Clearing `fetchItems` while a query is typed shows the local matches at once, and a request still in flight from the cleared source no longer brings its results back, or empties the menu if it fails.

# 5.0.0

Espalier 5 removes the compatibility paths kept for older consumers, adds a native video player, `esp-video`, and makes form errors perceivable to assistive technology: form-item errors now mark, describe, and announce the field, `esp-input` accepts `step="any"`, and choice groups take their name from the form item. The "Migrating To Espalier 5" guide lists each replacement and the form behavior to check.

- **Breaking: removed attributes, properties, and methods.** `esp-page`'s `fixed-menus` / `fixedMenus` (use `header-position="fixed"`), `esp-menu`'s `collapsed` (use `mode="drawer"` or `mode="vertical"`) and `toggleOpened()` (use `toggleDrawer()`), and the `calculatePhotoLayout` export with its `PhotoRow` type (use `calculateAlbumLayout`; with `maxImagesPerRow` its final short row stays partial instead of stretching, and a row clamped by `maxRowHeight` keeps the full width with wider cells for `object-fit: cover`).
- **Breaking: removed CSS custom properties.** `--esp-page-max-width` (use `--esp-page-main-max-width`), `--esp-page-preview-min-main-width` (use `--esp-page-main-min-width`), `--esp-page-preview-width` (set `--esp-page-preview-min-width` and `--esp-page-preview-max-width`), and `--esp-page-flyout-width` (set `--esp-page-flyout-min-width` and `--esp-page-flyout-max-width`). Nothing forwards the old names.
- **Breaking: runtime font links carry only their owner key.** `esp-root` and `esp-font-picker` no longer write `data-esp-font`, `data-esp-font-picker`, or `data-esp-font-picker-root` on Google Fonts links, and no longer clean up links that older bundles wrote with only those attributes. Select them with `link[data-esp-google-font-owner]`.
- **Breaking: `espalier theme-check --expect` no longer recognizes fit tables written by 4.2.0 or earlier.** It reports them as not a fit-table suite; regenerate them with `--update-expect`.
- **New: `esp-video`** (`@taprootio/espalier/video`). It wraps a native `<video>`, never an iframe or a third-party player, and owns the poster, the aspect ratio, captions, native controls, keyboard and screen-reader access, theming, and visible loading and error states. With the default `preload="none"`, a video with a poster costs exactly one image request until the visitor presses play.
- **Attributes:** `src`, `type` (default `application/vnd.apple.mpegurl`; `video/mp4` plays a plain file), `poster`, `poster-alt`, `label`, `aspect-ratio` (default `16 / 9`), `preload` (`none`, `metadata`, or `auto`), `autoplay`, `muted`, `loop`, `playsinline`, `controls` (`native` or `none`), `defer-offscreen`, `fallback-src`, and `crossorigin`. Captions are `<track>` children; `srclang`, `label`, and `default` carry through, and with the default `preload` caption files load only after play intent.
- **Streaming without a dependency.** Where the browser plays HLS natively (Safari, iOS, current Chrome) the element sets `src`. Elsewhere it calls the `adapter` property, or `EspalierVideo.defaultAdapter`, once per source on the first play intent: `(video, src) => teardown` or a promise of one. The element calls the teardown when the source changes, when it is disconnected, or before falling back. A rejected adapter fires `esp-video-error` and plays `fallback-src` if set, or shows the error state if not. The video guide includes a copy-ready hls.js adapter; Espalier still has no runtime dependencies.
- **Autoplay is always muted.** While `autoplay` is set the video stays muted whatever `muted` says. Autoplay waits for `defer-offscreen` admission, does not start for visitors who prefer reduced motion, and leaves the play button in place when the browser blocks it.
- **Events:** `esp-video-ready` (`{ src, mode, duration }`), `esp-video-play` (`{ src, mode, currentTime, autoplay }`, once playback actually starts), and `esp-video-error` (`{ src, mode, reason, message, fallback }`), all composed and bubbling, named in `ESP_EVENTS` and typed by `EspalierVideoEventMap`. The element records no analytics itself.
- **Tokens:** `--esp-video-surface`, `--esp-video-border-radius`, `--esp-video-object-fit`, `--esp-video-accent`, `--esp-video-focus-outline`, `--esp-video-play-size`, `--esp-video-play-background`, `--esp-video-play-color`, `--esp-video-message-background`, and `--esp-video-message-color`.
- `parseImageRatio` is still exported; it now lives in a module shared by `esp-image` and `esp-video`, so both validate aspect ratios identically. **Fixed:** removing the `ratio` or `compact-ratio` attribute from an `esp-image` banner made the parser throw on every later update; a removed value now falls back as an invalid one does.
- **Fixed: `esp-form-item` errors were visible but not perceivable with assistive technology.** The error had no role, no live region, and no link to the field, and nothing set `aria-invalid`, so every form that binds `errorPool` or sets `error` told screen-reader users nothing. While an error shows, from `error`, the `errorPool`, or the control's own validation, the element that takes focus now has `aria-invalid="true"`, and the error joins its accessible description after the hint. That element is the native input inside `esp-input`, `esp-textarea`, `esp-date-picker`, and the pickers; the control inside `esp-checkbox`, `esp-radio-button`, `esp-switch`, and `esp-slider`; the group element of a radio-button or checkbox group; or a plain native field you slot directly. `aria-invalid` is removed when the error clears. A warning joins the description the same way, without `aria-invalid`. Nothing changes visually, and the required marker is unchanged. Removing the `error` or `warning` attribute now clears it; it used to throw and leave the badge stuck.
- **New: errors are announced.** A new or changed error is announced once through a polite status message, prefixed with the field's label (for example "Email: Enter a valid email."). Re-renders that leave the error unchanged announce nothing, and neither does clearing it. The same error shown again after a clear is announced again. Warnings are not announced.
- **Fixed: `esp-input` rejected `step="any"`.** `step` parsed `any` as `NaN`, and leaving it unset applied the native default step of `1`, which flags every decimal as a step mismatch, so decimal fields could not use `input-type="number"`. `step` now accepts `"any"` as an attribute or a property (`number | "any" | undefined`) and passes it to the native input. Numeric steps behave exactly as before.
- **Fixed: `esp-radio-button-group` and `esp-checkbox-group` had no accessible name.** Inside an `esp-form-item`, the group's `radiogroup` or `group` element now takes the form item's `label` as its name, so the wrapper `role="group"` and `aria-labelledby` consumers added can be removed. It also takes the hint and error description and `aria-invalid` described above. The hint used to be attached to each radio button or checkbox and is now attached once, to the group.
- **New: a choice clears its error.** When the visitor changes an `esp-radio-button-group`, `esp-checkbox-group`, `esp-checkbox`, `esp-switch`, or a picker (`esp-pick-one`, `esp-pick-some`, `esp-font-picker`, `esp-image-picker`), the wrapping form item clears an error it got from `error` or `errorPool`, since the change answers it (and a radio choice cannot be undone). A `required` checkbox or group raises its own error again when it is left empty, and an error that your own `esp-value-changed` listener on the control assigns for that change is kept. Text controls, the date picker, and the slider are unchanged: their error stays until you change it. Replacing a picker's `pickerItems` from code is not a visitor's change: `esp-pick-one` and `esp-pick-some` now sync the new selection quietly instead of emitting `esp-value-changed`, so a reloaded option list keeps its error, even while the menu is open.
- **Fixed: a date or phone `esp-input` ignored a value set from code after the visitor typed in it**, including a value a host writes back from the `esp-value-changed` the visitor's blur emits (for example, normalizing a date on change). The field now shows any value it did not produce itself.
- **Fixed: decimals could not be typed into an `esp-input` number field.** Typing the decimal point erased it, so "2.5" became "25", and editing a number ("2.5", Backspace, "7") or typing an exponent ("1e5") was mangled the same way. The input no longer writes the browser's interim value back over what the visitor is typing, while typing or while re-rendering.

# 4.20.2

Explore the range of Espalier themes directly in the Theming guide.

- The Theming guide now includes a gallery of twelve example light/dark theme pairs with copyable configurations (documentation only), distinct Google Fonts, color palettes, spacing, and surfaces. Color presets share the default categorical palette; monochrome presets use scheme-specific data colors. Choose a theme and apply it across the documentation, or reset to the documentation default. Saved gallery selections receive updated presets automatically, while later custom edits are preserved.
- Monochrome gallery themes preserve green success, amber warning, red danger, and blue information colors so status intent remains recognizable.
- The selected theme's description and copyable light/dark configuration appear immediately, including after applying a theme or reloading the guide.
- Expanding `esp-details` with long code lines or wide content keeps the disclosure within its grid or flex container; overflowing content remains scrollable inside the disclosure.

# 4.20.1

An image banner's scrim now follows the overlay content it protects, so every line of a long heading stays legible on a short banner.

- **Fixed: text on a short or wide `esp-image` banner could run off its scrim.** Directional scrims held full strength over a fixed 20% of the frame and faded out by 78%, whatever the overlay contained, so a three-line heading on a 16:9 card cover put its first line where the scrim had nearly faded away, and that line's contrast depended on the photograph. The banner now measures its overlay content and holds the scrim at full strength until the content is covered, with the fade keeping its shape in the space beyond. This holds for the `top`, `bottom`, `left`, and `right` scrims, with any overlay padding, at the `compact-ratio`, with `scrim-edge="flush"`, and as the content changes size when fonts load, the text changes, or the banner resizes. The measurement watches the elements slotted into the overlay, so slot a changing heading directly rather than through a `display: contents` wrapper. An overlay that already fits inside the 20% band renders exactly as before.
- **The radial scrim now covers centered content.** Its full-strength region used to be the exact center point, so centered text always sat on a fading scrim. It now grows an opaque core out to the overlay content's farthest corner. **Banners with centered overlay text look darker (or lighter, on a light banner) around the text as a result.**
- An explicit scrim that does not sit behind the content, such as `scrim="top"` or `scrim="radial"` over `bottom-start` content, keeps its original shape rather than stretching into a veil over the whole photograph.
- `prefers-reduced-transparency`, forced colors, and print treat the scrim as before.

# 4.20.0

Sections and pages stop failing accessibility audits they should pass: section decoration becomes an explicit opt-in, and page asides become landmarks only when they have content, each with its own name.

- **Fixed: every `esp-section` caused a false color-contrast failure in axe-core and Lighthouse.** Each section painted a full-bleed decoration plane in its heading color and hid it with a fully transparent mask. Neither auditor models `mask-image`, so both measured every line of section text against that invisible plane: body text in a light section against the heading color, and text in a `context="inverted"` section, including text inside a child component's shadow root, against the zone's near-white heading color instead of its dark canvas. The pages looked correct and failed anyway. An undecorated section now renders no decorative layer at all, so audits measure its text against the band behind it. Nothing changes visually.
- **New: the `decoration` attribute on `esp-section` (reflected boolean property `decoration`).** It turns on the decorative mask plane. **The `--esp-section-decoration-image`, `-color`, `-position`, `-size` and `-opacity` hooks now take effect only on a section that carries it**, so a section that sets the image hook without the attribute paints no decoration. Add `decoration` wherever you set the image: `<esp-section decoration style="--esp-section-decoration-image: url(...)">`. This is a minor release rather than a major one on purpose: every site that uses the hook is owner-managed and picks up the attribute when it moves to this version. With the attribute, a decorated section looks exactly as it did before. The contract is to set it together with an image, never on its own: a `decoration` section whose image is absent or `none` still paints nothing you can see, but auditors read its tint as the background again. Auditors treat a decorated section as though the tint covered it edge to edge, so text that passes an audit also reads where it crosses the mark. Keep `--esp-section-decoration-opacity` low (for example `0.09`): at its default of `1`, auditors measure the section's text against the solid tint.
- The other users of the shared overlay layers, `esp-footer` and `esp-image`, are unaffected. Neither paints a layer that only a transparent mask hides: the footer's overlay paints its real background color, and image textures are visible gradients, masked only (and partially) for halftone.
- **Fixed: every `esp-page` exposed two empty, unnamed complementary landmarks, failing axe-core's `landmark-unique` audit.** The page always rendered its left and right asides, whether or not anything was slotted into `sidebar` or `right`, and gave neither a name. Screen reader users met two indistinguishable, empty regions on every page, and Lighthouse flagged them. An aside whose slot is empty is now not a landmark at all (`role="none"`). It keeps its element and grid track and still collapses to zero width, so layout is unchanged. The aside becomes a landmark again as soon as content is slotted, and drops the role again when the content is removed.
- **New: `sidebar-label` and `right-label` on `esp-page` (reflected string properties `sidebarLabel` and `rightLabel`).** They name the left and right asides' complementary landmarks while the aside has content, the same way `preview-label` names the preview. The defaults are `Sidebar` and `Related`. If you rename one, keep the two different so the landmarks stay distinguishable.

# 4.19.0

Filled action labels meet their contrast target, and the theme fit report says when a brand colour did not survive the compile.

- **The default filled action changed colour in the light scheme, and this is visible on any site that has not pinned it.** `--esp-color-action-background` resolved to the `raised3` ramp stop in both schemes, which is L 0.80 in the light ramp — a lightness where no ink, not even pure black, reaches the Lc 75 that APCA asks of a button label. Contrast enforcement walked the label to black and stopped 3.7 short, so the stock light theme shipped a button it could not make legible. The mapping is now chosen per scheme: `muted` in light, giving a mid-band surface with a pale label at Lc 76.0, and `raised3` in dark, which is what it already was — **the dark scheme's action pair is unchanged**, at Lc 81.6. Those are the stops a theme declaring an `action` role has always compiled to, so naming a role no longer moves the button either. A theme that pins `semanticMappings.actionBackground` is unaffected.
- The date picker now reads each of its inks against the surface it sits on. Its focus rings take `--esp-color-text`, which is enforced against the page ground the calendar paints on; they had been taking `--esp-color-action-text`, which is only guaranteed on a filled action and happened to match only while the light theme's action label was near-black. A ring drawn *inside* a selected day is the exception — that cell paints the action surface, so its ring takes `--esp-color-action-text`, and so does today's marker when today is the selected day, where it previously took `--esp-color-border`. A selected day now paints the action pair itself — `--esp-color-action-background` under `--esp-color-action-text` — which is the one surface/ink pairing the engine enforces, reaching Lc 76.0 in light where the old layer-3 ground left its label at 71.3 with nothing guaranteeing it. **A selected day is a deeper, filled swatch in the light scheme as a result.** The dark scheme is unchanged: there the layer-3 and action surfaces resolve to the same colour.
- `themeFitLints()` gains **`action-anchor-inversion`**. It fires when a filled action renders the opposite way round from the swatches it names — a surface whose swatch wants dark ink took light ink instead, or a declared `action.color`/`action.ink` pair's lightness order reversed. This is the one case where reading the report's per-token deltas does not help: an action's ramp stop is chosen by the engine rather than named by the theme, so re-seating the ramp — the remedy for every other anchored token — cannot move it, and the fix is to pin the token. A brand whose action colour is a light gold or a pastel is the case to watch.
- `themeFitLints()` gains **`apca-target-unmet`**. It fires when enforcement moved a text token as far as its ramp allows and the pair still missed the legibility floor. The message says which of two things went wrong, measured rather than assumed: the emitted ink is on the weaker side when the opposite pole would have cleared that ground, or the ground itself cannot carry the floor under any ink. It judges against the token's own tier or Lc 75, whichever is lower, so a caption that misses the preferred Lc 90 tier on a tinted wash stays quiet while genuinely illegible text does not.
- **Both lints are gated.** `espalier theme check` already exits non-zero on any lint, so a theme that trips either one will start failing that command. The per-surface `lints` arrays are part of the committed `--expect` tables, so a theme whose action pair or contrast floor is affected needs one reviewed `--update-expect` refresh.
- `ThemeFitToken` gains `pairing`, `"declared"` or `"derived"`, on a role-paired ink. `action.ink` defaults to the canvas colour, so an ink that was *derived* is the page ground by contract and is re-lit to the far end of the ramp on purpose — its large `anchor.deltaE` is the contract working, not a brand that went missing. The field is what lets `action-anchor-inversion` leave that case alone. It validates as optional, so a fit table written before this release reports the addition as ordinary drift rather than an unreadable-file error.
- A theme that declares `action.ink` now derives that ink's ramp stop from the action surface it actually sits on, the same way an undeclared ink already did. Naming the slot still chooses the colour family; the ramp still supplies the lightness. In a light scheme both rules already agreed, so nothing moves there. In a dark scheme the named slot used to start on the wrong side of the ramp and rely on enforcement to carry it back, emitting a weaker label than the ramp could give.
- The lightness-ramp guide now says which stop its seating procedure cannot reach, and why pinning a light action swatch may still not give you a legible button: under APCA the Lc 75 label tier is unreachable across a mid band of roughly L 0.55 to L 0.83, so a swatch inside it cannot hold a button label at its own lightness — though pinning the stop just past the band often can.

# 4.18.0

A brand logo holds its place before it loads, the header's menu button is one button, and a stored theme's declared roles finally take effect.

- A configured brand logo now reserves its box before the image arrives. Previously the header and footer gave the logo a fixed height and let the image decide its width — so until the bytes landed there was nothing to decide it with: the brand region collapsed to nothing on first paint, and widened to fit the alt text whenever a logo failed to load. Because both schemes swap the logo at runtime, that happened again on every scheme change. A logo that loads is laid out exactly as before, at its own proportions.
- `--esp-header-brand-logo-aspect-ratio` and `--esp-footer-brand-logo-aspect-ratio` set the proportions of that reserved box (`3 / 1` by default). Set one to your logo's real ratio — per scheme, if your light and dark assets differ — and the region does not resize at all when the image arrives. A loaded image always wins over this value, so it can never crop or letterbox a logo that renders correctly today.
- The header's menu button is now a single control. It used to expose button semantics twice — once on the `esp-header-button` element and again on the button inside it, under the same name — so screen readers announced a button inside a button and `getByRole("button", { name: "Close navigation" })` matched two elements. It now matches one, and a strict-mode locator that used to fail on the ambiguity works as written. **The elements are unchanged** — same tags, same classes, same nesting — so selectors that name them are unaffected. Two things do change: the outer element no longer carries `role="button"`, so a selector matching on that attribute no longer matches; and a locator that worked around the double match by asking for the *second* of the two (`.nth(1)`) now resolves to nothing. `.first()` and `.last()` both still resolve, to the one remaining button. Keyboard activation, focus placement and return, and the single `esp-clicked` per click or key press are unchanged.
- `esp-header-button` forwards `aria-controls` and `aria-expanded` to its inner button, alongside the `aria-label` it already forwarded. Set them on the element and they reach the control that actually owns the semantics. Buttons that set neither are unaffected. One limit worth knowing, unchanged by this release: `aria-controls` is an id reference, and a browser resolves it only within the tree the referring element is in — so a value naming an element outside the button's shadow root, such as `esp-header`'s own `drawer-target`, is present as an attribute but resolves to no relationship. `aria-expanded` and `aria-label` are unaffected, since neither is a reference.
- A stored theme that carries cached color mappings no longer overrides the roles it declares. A theme document that records every resolved mapping plus a marker for which ones a person actually authored was having every mapping treated as authored, so declaring a new `canvas` or `ink` role changed nothing. The roles now recompile the mappings the marker does not claim. **This is visible**: a site whose stored theme carries cached mappings *and* declares roles will see its role-derived colors move to what those roles ask for — which is what it asked for. The rule is the one the marker states, and it is worth reading literally: any mapping the marker does not claim may now move — to what the theme's roles compile, or, where no role produces that token, to whatever it would have resolved to had the entry not been stored at all (the default, or for the type inks the body text mapping, which may itself be a pin you authored). An authored pin never moves. Documents with no marker at all are untouched, and so is a marked document whose stored mappings already match what this version resolves for it — which is why regenerating a default-theme artifact from this version produces identical output.

# 4.17.0

A banner can dissolve into the section beneath it, and a lightbox swipe stays in the lightbox.

- `esp-image` gains `scrim-edge`. Set it to `flush` on a banner with a directional scrim and the scrim reaches full opacity along the edge it is anchored to, relaxing to the ordinary `scrim-strength` over a short band — so a full-bleed banner sitting directly above an `esp-section` in the same context meets that band with no seam, instead of showing a quarter of the photograph through a visible line. It defaults to `none`, and is inert for `scrim="none"`, `scrim="flat"` and `scrim="radial"`, where a full-opacity edge has no meaning.
- The join works because both sides paint the same token: when a banner's polarity matches the page scheme its scrim ink *is* `--esp-color-background`, which is what a section paints its band with. A banner pinned to the opposite polarity with `banner-scheme` keeps that polarity, so its flush edge reads as a deliberate colour break rather than a dissolve.
- `--esp-image-scrim-edge-depth` sets how far the edge takes to relax (12% of the gradient axis by default), and `--esp-image-scrim-edge-image` with `--esp-image-scrim-edge-size` let a flush edge carry the adjoining band's own seamless tile up over the photograph, fading out with it. The component anchors its side of the tile to the scrim's edge; match the band's `background-size` and anchor its background to the top to keep the pattern continuous.
- Nothing about the existing scrim changes: `scrim-strength`, `--esp-image-scrim-color`, `--esp-image-scrim-opacity` and the reduced-transparency treatment all behave exactly as before, and a banner without `scrim-edge` renders pixel for pixel what it did in 4.16.0.
- Swiping inside an open `esp-lightbox` no longer opens the navigation drawer as well. A right-swipe for the previous image that started near the screen edge used to trigger both, dropping the menu over the photograph it had just turned to.

# 4.16.0

Breadcrumbs read as navigation, and a tab strip stays inside its own rounded corners.

- Breadcrumb links now take the same ink as the links in page content (`--esp-color-link`, with the matching hover color and hover background) instead of the heading color, so a trail no longer looks like a stray heading fragment.
- **Behavior change:** a crumb is a link whenever it has a `url`, including the last one, which previously always rendered as an inert italic label. A trail can now end at its deepest folder and stay clickable. If you have a final crumb that must not be clickable — a current-page crumb, say — remove its `url` and it renders the italic label exactly as before. Nothing else about the trail changes.
- The current-page crumb keeps the heading ink and is reachable on its own through `--esp-breadcrumb-current-color`, so it stays visibly distinct from the links beside it.
- Separator arrows have their own color — an accent derived from the link ink at a different hue — instead of matching headings, and `--esp-breadcrumb-separator-color` now works on a single `esp-breadcrumb` as well as on the whole trail.
- A breadcrumb that supplies its own separator is no longer skipped when the trail decides which crumb is last, and trails whose crumbs are added or removed after first render re-point their arrows.
- `esp-tab-group`'s tab strip rounds its own top corners to match the container instead of relying on the container's overflow clip, which WebKit drops over a scrolling tab strip — the strip no longer paints a square corner across the group's rounded border and shadow.
- A button with both a label and an icon no longer doubles the space between them. The label cell and the icon cell each carried a full `--esp-button-padding`, so the seam between them was twice the spacing every outer edge gets; the gap is now a single padding, matching the rest of the button. Buttons with an icon get correspondingly narrower. The incognito treatment sets its own spacing and is unchanged.

# 4.15.0

Lightbox slides show their photo instead of an empty box, and the bottom panel
is optional in both halves.

- The full-screen view loads its own copy of a gallery photo eagerly instead of inheriting the article image's lazy loading, which deferred every slide's request until after the next lazy pass.
- Paging warms the next and previous slides at their own contained width, so navigating to a photo no longer waits for a cold fetch.
- `esp-lightbox` gains `hide-comments`, which removes the comment count and the `comments` slot, and `hide-caption`, which removes the image caption. Both default to off, so existing galleries are unchanged.
- With only the caption showing, the bar puts it on one line with an ellipsis and slides up only when that line is actually clipped; a caption that already fits has no caret and takes no tab stop.
- With both hidden the bar is gone, while navigation dots remain for a multi-image gallery.

# 4.14.2

Documentation recovers from interrupted asset loading.

- Retry a failed documentation module load once and show a reload control if initialization cannot finish, instead of leaving a blank page.

# 4.14.1

Page motion and floating feedback retain their intended layout in real pages.

- Preserve document-driven scroll timelines through the page content well.
- Keep info icons inside rounded notice corners without clipping content.
- Wrap tooltip and status-indicator help independently of grid cell whitespace.

# 4.14.0

The repeater packs uneven cards into masonry columns, and page-scroll paging no
longer snaps the window back to the top.

- `esp-repeater` gains `layout="masonry"`: cards keep their order and flow into
  the same responsive column count as `grid` (`grid-columns` and
  `--esp-repeater-grid-columns`), but each card takes only the height it needs
  and the next card starts directly under the shortest column, so portrait and
  landscape images no longer leave blank space beside each other. Masonry
  keeps every loaded item in the DOM and pages from the trailing cards, so pair
  it with cursor paging for large collections.

- In `scroll-model="page"`, loading the next page no longer collapses the list
  for a frame; the window keeps its scroll position instead of jumping to the
  top when new items arrive.

# 4.13.2

Fullscreen mobile navigation keeps its close control within reach, and published
documentation includes discoverable pages and stable site icons.

- The fullscreen menu close button stays visible after page scrolling and viewport resizing, and closing restores the page scroll position.

- Documentation builds now include a production sitemap, a robots file referencing it, and stable favicon and touch-icon URLs for exact-site publishing.

# 4.13.0

Full-screen menu drawers keep long second-level labels on screen, and the font
picker offers device font stacks alongside the Google catalog.

- `esp-font-picker` gains `font-source="all"`: System Sans, System Serif, and
  System Monospace lead the list, then the classic web-safe stacks, then the
  Google catalog; every row carries a kind icon with a tooltip (a desktop for
  a device font, Google's mark for a catalog font) and selecting a device
  row fetches nothing. A stored device stack that differs from a
  preset's text still shows as that preset, and one that matches no preset
  shows as its own custom row; `value` is never rewritten by recognition.
- `extractWeights` accepts a web-safe font and reports the weights its device
  faces carry (300–700 for the System text stacks, 400 and 700 elsewhere).
  New `matchWebSafeFont`, `customWebSafeFont`, `isDeviceFontStack`,
  `classifyFontStack`, `parseFontStack`, and `canonicalFontStack` helpers
  expose the same recognition to consumers.

- Labels nested inside a group share one measured size in the full-screen
  drawer: it starts at 90% of the top-level size and shrinks only as far as the
  widest nested label needs to fit the viewport on one line. Top-level items
  keep their size.
- Below the readable floor, nested labels wrap instead of clipping. The cap and
  floor are tunable through `--esp-menu-drawer-nested-item-max-font-size` and
  `--esp-menu-drawer-nested-item-min-font-size`; the floor defaults to
  `max(14px, 0.875rem)`.
- The measurement runs from an idle callback after the page mounts, never on
  the first paint, and repeats on resize, item changes, and font loading.

# 4.12.0

Image selections can now use a reusable, accessible image picker.

- `esp-image-picker` presents large uncropped image choices with optional labels, a large selected-image preview above the control by default (or a compact beside layout), an Automatic choice, loading and empty states, and form participation while reporting the selected image ID through `esp-value-changed`.

# 4.11.0

Album previews support taller justified rows and restrained partial rows.

- Configure maximum album row height as a percentage of the viewport, defaulting to 90%.
- Fill completed rows across the available width; preserve partial-row photo proportions without enlarging them beyond earlier rows.
- Share explicit album cell geometry with published gallery consumers and update it on viewport resize.

# 4.10.0

Photo galleries can keep preview rows compact and predictable.

- `calculatePhotoLayout()` accepts an optional `maxImagesPerRow` argument, and
  `esp-image-upload` exposes the matching `max-images-per-row` property and
  attribute. Set a positive integer to cap each justified row; leave it unset
  for the existing unlimited layout.
- `normalizeMaxImagesPerRow(value, fallback, maximum)` is available to apply
  the same bounded positive-integer contract in gallery consumers.
- Projected lazy images can opt into `defer-offscreen`, which keeps their
  server-rendered `sizes` hint until the image approaches the viewport and
  avoids fetching a larger responsive candidate far below the fold.

# 4.9.1

Album previews recover from temporary image delivery failures.

- Load nearby image previews with bounded concurrency, retry temporary failures, and offer Retry image without re-uploading a photo.

# 4.9.0

The date picker reaches distant dates in a few taps.

- `esp-date-picker` makes the month and year in its calendar header
  tappable: the month opens a grid of the twelve months and the year opens a
  scrolling list of years, each replacing the day grid in place without
  changing the popover's footprint or the picker's value. Both surfaces are
  keyboard-operable, respect `min` / `max`, and return to the day grid on
  `Escape`. The title keeps its existing heading look; users discover the
  controls by clicking.

# 4.8.0

Non-browser tooling can read Espalier's shared vocabularies, and Linux
visitors get metric-matched serif and monospace fallbacks.

- New side-effect-free `shared/image-texture-registry` subpath exposes
  `BUILT_IN_IMAGE_TEXTURES`, `registerImageTexture`, and
  `registeredImageTextures` without registering `esp-root`, so generators and
  servers can read the built-in texture vocabulary without a DOM.
- New `shared/theme-properties` subpath resolves, from a theme and a scheme,
  the same `--esp-*` record `esp-root` hydrates, so a generator or server can
  compute semantic scheme colors outside the browser.
- Fallback font profiles add Liberation Serif aliases to the Times New Roman
  base and Liberation Mono aliases to the Courier New base, so serif and
  monospace text on Linux first paints in a metric-matched local face instead
  of reflowing from a generic font when the webfont arrives.

# 4.7.0

Published-site headers gain a centered menu, a full-screen drawer, and their
own navigation font.

- `esp-header` adds `layout="centered-menu"`: the brand at the inline start,
  the action buttons at the inline end, and the horizontal menu centered on
  the bar, with `brand-align` support and the existing compact-width and
  drawer fallbacks.
- `esp-menu` adds `drawer-presentation="full-screen"`: the drawer covers the
  viewport, centers the owning header's brand above large centered items,
  keeps the header's menu toggle usable on the top layer, and animates with a
  configurable `full-screen-transition`. The side panel stays the default.
- Themes can set `fontMenu` and `fontWeightMenu`, emitted as
  `--esp-font-menu` (only when configured) and `--esp-font-weight-menu`,
  loaded like the brand font and included in the metric-matched font plan
  only when set. Menu items and group labels read
  `--esp-menu-item-font-family` through the menu font to the body font, and
  horizontal items read `--esp-menu-item-font-weight` through
  `--esp-font-weight-menu`.
- Menu items no longer underline on hover; `--esp-menu-item-hover-decoration`
  restores it. The horizontal hover and active indicators take
  `--esp-menu-item-hover-indicator-color` and
  `--esp-menu-item-active-indicator-color`, and
  `--esp-menu-item-transition-duration` times color, background, and
  indicator changes, disabled under reduced motion.

# 4.6.0

Pickers adapt to compact screens, and form items can safely follow dynamic
field ownership.

- `esp-pick-one` and `esp-pick-some` use a full-viewport option presentation
  at the shared 50em compact rung, keep the real combobox reachable, and expose
  `esp-picker-menu-dismiss-requested` for coordinated dismissal.
- `esp-form-item` supports replacing its slotted field or moving fields between
  form items in one synchronous DOM update while preserving consumer-authored
  names and accessible descriptions.
- Anchored picker menus now position below the trigger field's full rendered
  height, avoiding overlap when labels, chips, or other field content wrap.
- `esp-flyout` close buttons show an inset `--esp-color-link` focus ring so
  keyboard focus remains visible without clipping at the panel edge.

# 4.5.0

Generated sites can keep infrastructure and optional workspace interactions
out of their initial component graph.

- New bundle-safe `shared/events` and `shared/toast-events` subpaths expose
  `ESP_EVENTS` and `showToast`. Together with the existing `shared/bus-events`
  and `shared/element-base` subpaths for `getEspBus` and
  `EspalierElementBase`, component leaf imports avoid the full-catalog
  registration performed by the package root.
- `esp-page` loads its pointer and keyboard resize session only when
  `workspace-resizable` is enabled. Resize handles wait for that capability to
  be ready; non-resizable pages do not fetch the session chunk.
- Workspace geometry, resize sessions, and page styling now have explicit
  internal seams with no change to `esp-page` properties, events, separator
  ARIA, or layout behavior.

# 4.0.0

Consumer-facing API names are deterministic before wider adoption.

- Every public bubbling DOM event now uses the `esp-` namespace. Shared
  controls use `esp-value-changed`, `esp-validity-changed`, and `esp-clicked`;
  other events use component-qualified names. Legacy event names are not
  dual-dispatched.
- `ESP_EVENTS` is exhaustive and component-qualified. Internal coordination
  events are absent from the registry and the Custom Elements Manifest.
- Remove the expired `getIconHref`, `RepeaterFetchParams`,
  `RepeaterFetchResult`, `scrollElementIntoView`, `isFixedInShadowDom`, and
  `isFixedOrAncestorFixed` exports.
- The Espalier 4 migration guide contains the exact event, registry-key, and
  export replacement tables. Form-associated components continue to compose
  the public `FormFieldController`; `esp-slider` remains always-valid.

# 3.9.0

Button icons can lead or trail without looking like a split action.

- `icon-position="left"` places an icon on the logical leading side and
  `icon-position="right"` places it on the logical trailing side. The trailing
  position remains the default, and both positions mirror automatically in
  right-to-left layouts.
- Positioning works the same for native buttons, links, loading indicators,
  slotted icons, and incognito buttons. Incognito buttons previously forced a
  leading icon and now follow the trailing default; add `icon-position="left"`
  to keep the previous layout.
- A labelled single-icon button now uses one continuous action background with
  no internal divider. `esp-button-group` keeps its divider between buttons.

# 3.8.0

One-off semantic lightness without moving a shared ramp stop.

- Themes and contexts can declare named `tones`; an explicit semantic mapping
  references one as `tone:<name>` and keeps the ordinary chroma, gamut, APCA,
  and fit-report pipeline.
- Tones are deliberately isolated: they do not emit `--esp-l-*`, join the
  eleven-stop ramp, or influence roles and automatic action placement. A
  context can override a root tone for its own semantic table.
- Validation rejects malformed or missing tone references and now catches
  unknown built-in lightness keys instead of silently discarding them.
- The theming and lightness-ramp guides show when to move a shared stop and
  when to use a custom tone for a recessed, pressed, or hovered ground.

# 3.7.0

Subtle category color behind ordinary copy.

- `--esp-color-series-1-tint` through `--esp-color-series-8-tint` mix 12%
  series identity over 88% of `--esp-color-background` in OKLab — a quieter
  companion for category-tinted rows, chips, cells, and tags.
- Tints are concrete per-surface emissions like wash and ink: the root mixes
  against its canvas, and each theme zone re-emits them against its own.
- The data-colors guide now distinguishes fill (`-wash`), tint (`-tint`), and
  ink (`-ink`), and calls out the background-composition and text-tier limits.

# 3.6.0

Named type roles without a generic text wrapper.

- Overline, label, lead, and caption each have a complete
  `--esp-type-<role>-*` recipe for size, weight, tracking, color, and — for
  overline — uppercase transform. Apply the recipes to native paragraphs,
  labels, captions, and inline elements so their semantics stay intact.
- Each role has its own semantic ink. Overline and caption clear APCA Lc 90;
  label and lead clear Lc 75. Theme `ink.color` or an existing raw `text`
  mapping supplies unbound and unpinned roles without weakening a distinct
  role family, and a context re-emits only the color aliases against its
  locally enforced colors so inherited recipe overrides survive.
- `esp-form-item` consumes the label recipe while retaining its component-level
  label-color override.
- Theme QA now recommends retuning the one-consumer `linkHoverBg` wash before
  changing the widely shared `linkHover` ink.
- Identical type-role APCA inputs share one background-aware enforcement
  derivation per surface while retaining every token's fit-report record.

### Migration note

`esp-form-item` labels now take their size and weight from the label role instead
of inheriting `--esp-form-item-font-size` and using literal `bold`. Themes with
normal-weight headings therefore render normal-weight form labels; compact
regions can override `--esp-type-label-font-size` or
`--esp-type-label-font-weight` on their wrapper.

# 3.5.0

No unthemed flash when the theme mounts from script.

- `<esp-root theme-pending>` holds the subtree's paint until the theme
  for the active scheme applies — no frame on the default palette, no
  layout shift on reveal. The hold ends on its own (and warns) if no
  theme arrives, so a broken mount shows the wrong colors, never a
  blank page, and the deadline survives a reattach.
- The hold runs from upgrade onward. To close the window before your
  scripts run, add the documented one-liner to your page:
  `esp-root[theme-pending]:not([data-theme-ready]) { visibility: hidden }`.
- Readiness is public: `themeSettled`, `whenThemeSettled()`, and a
  `data-theme-ready` attribute page CSS can gate on.
- The "context is not defined" warning now judges the settled theme, so
  a zone whose context the theme goes on to define stays quiet while a
  genuinely missing one still warns.

# 3.4.0

An offline story for icons: a fully self-contained page renders
Espalier icons with zero network requests.

- `import { installIconSprite } from "@taprootio/espalier/icons"` —
  inline the sprite once (idempotent) and point the root at it:
  `icon-sprite-url="#esp-icons"`.
- The same-document form works for any inline sprite, including your
  own: `<svg id="brand-icons"><symbol id="…">` +
  `icon-sprite-url="#brand-icons"`. Components adopt exactly the
  symbols they reference into their shadow roots; light-DOM
  `<use href="#id">` resolves against the document directly.
- Behavior note: a fragment-only `icon-sprite-url` previously disabled
  icons; it now selects same-document mode.

# 3.3.0

Theme QA: the fit report as a lint over every surface a themed site
has, a CLI that makes fit tables reviewable, and swatch intake.

- `themeFitReportSuite(lightPartial, darkPartial)`: root plus every
  context, both schemes, compiled through the exact zone path a
  `context` attribute uses (`resolveContextTheme`, now exported), with
  cross-token lints — action/canvas separation and link/hover ordering.
- `npx espalier theme check ./theme.json` — validate a pair, print the
  suite, and gate CI on committed fit tables (`--expect`, non-zero on
  drift; refresh deliberately with `--update-expect`).
- The action-surface placement steps past stops indistinguishable from
  the local canvas whenever a separated stop can carry the ink.
- Context declarations accept `semanticMappings` to correct inherited
  root-level pins; the fit report marks pins `declared` / `inherited`.
- New data companions per surface: `--esp-color-series-N-wash` (the
  documented 75% OKLab fill mix, baked against the local background)
  and `--esp-color-series-N-ink` (text-tier contrast).
- `themeFromSwatches` / `deriveLightnessRamp`: brand book in,
  reviewable paired theme starter out (names normalized to anchor
  slugs).
- Fix: `linkHover` is enforced against `linkHoverBg`, the wash hovered
  links actually paint on. Values move only where hover was under tier
  on its rendered wash.

# 3.2.0

Website-tier layout: the pieces a real marketing page proved were
missing (measured: a 297-line style block, 48% layout, none of it
novel).

- `esp-page kind="site"`: sections run edge to edge and the header,
  footer, and every section well share one centered column via
  `--esp-page-well-max-width` (default 72rem).
- `esp-section`: the full-bleed band with a centered well — and the
  natural `context` zone host, with no card identity to neutralize.
  Rhythm defaults to the new fluid `--esp-size-section` step.
- `esp-stack` and `esp-row`: column and wrapping-row flow with
  space-scale gaps. Stacks stretch like block flow while slotted
  buttons keep their natural width — the pairing a plain flex column
  cannot express.
- Layout tokens: `--esp-measure` / `--esp-measure-wide`,
  `--esp-size-section`, `--esp-shadow-1..3` (elevation; level 1 is
  exactly the shadow `esp-box` always painted, now overridable via
  `--esp-box-shadow`), and `--esp-card-min` for the auto-fit card-grid
  recipe.
- `esp-root` accepts theme objects directly: `root.lightTheme = {...}`
  / `root.darkTheme = {...}` encode through the same pipeline as the
  `light-theme` / `dark-theme` attributes.
- New export subpaths: `./section`, `./stack`, `./row`, and dedicated
  entries for `./flyout`, `./progress`, `./toaster`, `./tooltip`.

# Changelog

All notable changes to the public `@taprootio/espalier` package are documented
here. This file ships in the published npm package. It is a curated public
record and intentionally does not mirror the private `taproot-controls`
development history.

## 3.1.0 — Info becomes a real blue family, and intent colors become yours

- Give `intent="info"` its own fixed status family: blue (hue 244), derived
  and emitted like danger/success/warning as `--esp-color-info`. It no
  longer borrows the complementary family, which could render informational
  styling green on complementary-adjacent brand seeds and made `info` mean
  different colors on buttons versus badges.
- Add the `intents` theme field: retune any status family with an absolute
  color — an `anchor:` reference or a supported color form (hex,
  `rgb()`, `hsl()`, `oklch()`; CSS keywords are not parsed)
  (`"intents": { "danger": "#700007", "info": "anchor:sky" }`). One
  override drives the emitted family token, `intent=` pins on controls,
  class-styled chrome, and derived tokens such as `dangerText`; the legacy
  `semanticHues`/`variantChroma` knobs are ignored for an overridden
  family. Overrides retune a family, never reassign one: `validateTheme`
  rejects family names as values and warns when two status colors — or a
  status color and the action color — become hard to distinguish, with
  per-pair remediation advice counterfactual-tested as rendered at
  emitted-token precision: a remedy is offered alone only when it
  separates the pair by itself, as an explicit "widen/move, then
  retune" sequence only when a concrete retune is found under it, and
  never when it cannot work or is not proven to — a retune is
  promised only when a concrete emitted candidate clears the
  threshold, and a pair whose best candidate lands within the audit's
  search margin is flagged as unreliable to retune rather than
  impossible.
- Add the `accent.hover` role slot, so a hover can change family rather
  than only lightness; when absent, `linkHover` follows `accent.text`
  unchanged.
- Warn when an explicit `chroma` band targets an anchor-sourced token and
  would move a declared swatch off its color.

## 3.0.0 — Intent and context replace the variant attribute

- Remove the `variant` attribute. Its two jobs are now separate attributes:
  `intent` (`neutral`, `success`, `warning`, `danger`, `info`) states what an
  element means, and `context` selects a theme-defined zone that re-emits the
  complete, contrast-enforced semantic token table for its subtree.
- Rename status values mechanically (`variant="danger"` becomes
  `intent="danger"`; `variant="primary"` is deleted). Geometric values
  (`complementary`, `triadic-left`, and the rest) have no rename: express each
  usage as a named theme context. A leftover `variant` attribute is inert;
  unknown `intent` values warn once and render as `neutral`, with the
  attribute reflecting the normalized value, and removing the attribute
  restores the element's own default intent.
- Pin the filled-action pair on token-emitting controls to the intent's
  family — fixed status hues for danger/success/warning, the complementary
  family for info — derived over the governing context's theme with APCA
  contrast enforced. Intents never repaint the surrounding zone.
- Replace the `EspalierVariant` type with `EspalierIntentVariant` and
  `ToastConfig.variant` with `ToastConfig.intent`.
- Remove the protected variant hooks from `EspalierElementBase`:
  `variantBacker` becomes `intentBacker`, `applyVariantTokens()` becomes
  `applyScopedColorTokens()`, and `getVariantColorSource()` is gone;
  class-styled chrome opts out of inline emission with
  `intentEmitsTokens = false`.
- Change `esp-info`'s default appearance: instead of re-seeding inline tokens
  from the complementary family it renders a class-based informational surface
  themeable via the `--esp-info-*` custom properties, and toasts without an
  explicit intent render that same treatment.

## 2.14.0 — Stable workspace resizing and trailing-edge controls

- Yield a safely linked navigation rail after auxiliary panes contract and
  before reclaiming main below its natural maximum, then retain the drawer
  presentation whenever restoring the rail would change the settled workspace.
- Add a recovery margin so navigation settlement remains stable across repeated
  layout observation and restores only after expansion or pane contraction can
  preserve the main, preview, and help allocation.
- Keep the Main/Preview separator moving after main reaches its maximum by
  shrinking preview independently and placing the released width in the aligned
  outer canvas, including centered, keyboard, LTR, and RTL interactions.
- Keep separator ARIA accurate through the main-cap transition by capping its
  numeric main range and announcing the changing preview width in value text.
- Keep viewport-height full-document help sticky while the application scrolls
  through its footer, while compact contextual help continues to move with its
  originating field, and add a dedicated full-page workspace documentation lab.
- Expose the trailing edge of the last in-grid Preview or Help pane as an
  independent pointer and keyboard resize separator whenever outer canvas is
  available, with public parts and resize-event separator identities.
- Extend the exported `PageWorkspaceSeparator` union with `"preview-end"` and
  `"flyout-end"`; TypeScript consumers with exhaustive separator switches must
  handle the two new trailing-edge identities.
- Let an outward edge drag consume the complete aligned outside canvas, so
  reaching the page edge maximizes Preview or Help within its configured bound.
- Let Preview/Help consume trailing outside room before contraction, keeping
  Help at its current width until it reaches the page edge. Main/Preview may
  push the trailing group only while main can grow; a capped main instead
  shrinks Preview immediately and releases aligned outside surplus, with
  pointer tracking, centered settlement, keyboard access, and accurate value
  text.
- Control the workspace's logical leading position during pointer resizing so
  the active line follows the cursor through zero-sum and outward growth, then
  smoothly return the completed workspace to its configured alignment.

## 2.13.1 — Workspace allocation and centering

- Honor an explicit finite `--esp-page-main-max-width` on `kind="full"` pages.
- Allocate configured auxiliary defaults and retained resize preferences through
  the same contraction-first responsive path.
- Contract automatic defaults against natural spare canvas without reclaiming
  main merely to preserve them. Re-clamp a retained user choice monotonically
  to the complete capacity available down to main's minimum instead of changing
  policy at the minimum-fit threshold.
- Cap and center the complete main, preview, and in-grid help workspace on
  ultra-wide centered layouts.

Migration: an explicit `--esp-page-main-max-width` now caps a `kind="full"`
page. Consumers that previously relied on `kind="full"` to ignore a shared main
maximum should unset that token on the full page.

## 2.13.0 — Default page workspace widths

- Add `--esp-page-preview-default-width` and
  `--esp-page-flyout-default-width` as independent, min/max-clamped automatic
  allocation targets without changing the legacy fixed-width aliases or the
  established allocation when the new tokens are unset.
- Shrink defaulted help and preview widths toward their independent minimums,
  in help-before-preview order, before reclaiming the main well. Apply the same
  behavior to preview-only and help-only layouts while retaining the existing
  minimum-fit preview hiding and help overlay ladder.
- Keep pointer and keyboard resize preferences authoritative over configured
  defaults, with the existing responsive clamping, hiding, overlay recovery,
  restoration, and independent min/max resize travel.
- Document the new API and add unit and browser coverage for default bounds,
  contraction, one-pane allocation, preference precedence, responsive
  restoration, legacy aliases, and the unset-token fallback.

## 2.12.1 — URL help flyout fixes

- Change contextual help flyouts to the normalized document title when “View
  full document” expands the topic, while retaining the field anchor and
  scrolling the requested section into view.
- Avoid repeating a matching leading document `h1` inside embedded
  full-document help, and start each new unanchored document request at the top
  of the flyout's own scroll surface.

## 2.12.0 — Resizable page workspaces

- Add opt-in `esp-page workspace-resizable` separators for Main → Preview and
  Preview → in-grid Flyout/Help, supporting pointer drag, physical-direction
  Arrow keys, larger Shift+Arrow steps, LTR, and RTL. Both seams press on
  through preview's minimum — Main/Preview into open help, Preview/Help into
  main — and resize sessions apply widths directly, with no mid-interaction
  renegotiation and no track-transition glide, so pointer capture survives in
  every engine, drags track the cursor, each drag lands its complete delta,
  and a focused separator keeps keyboard focus across repeated Arrow steps
  (settling when focus leaves it). Navigation collapse triggered by a resize
  happens during the session, not after it. Separators announce pane widths
  that keep changing across their complete travel — main's width, then
  help's width — and without a visible preview the second seam becomes the
  distinct `main-flyout` separator (own part and event identity) sizing help
  directly against main.
- Retain selected pane sizes for the mounted page instance and feed them back
  through the existing allocator, preserving all main/preview/help min/max
  bounds, navigation collapse, preview hiding, responsive re-clamping and
  restoration, and help overlay promotion.
- Expose both seams as labelled, focusable vertical ARIA separators with live
  min/max/current values, a dashed keyboard-focus line drawn along the seam
  itself (one viewport tall, glowing in the line's own color), comfortable
  transparent hit targets, public parts and CSS interaction tokens, and the
  typed bubbling `esp-page-workspace-resize` event, whose width fields report
  the current allocated pane widths.
- Bound keyboard resize suspension to a short idle window so container/media
  changes resume allocator re-clamping while focus remains on a separator, and
  clean up interrupted measurement/collapse session state across disable,
  disconnect, and reconnect lifecycles.
- Hide unavailable separators when preview is hidden or help becomes an overlay,
  and suppress selection and touch-page scrolling while dragging.
- Hide the thick anchored-help seam terminus when no visible preview separates
  help from its field; the bridge and terminus now appear only for detached help.
- Add Page examples and layout guidance for preview-only and preview-plus-help
  resizing, plus pointer, keyboard, responsive, ordering, navigation, overlay,
  and real-browser regression coverage.

## 2.11.0 — Flexible preview and help workspace

- Arrange the `esp-page` authoring workspace as main, full-viewport preview,
  then help, with independent preview and flyout controls.
- Add min/max width contracts for main, preview, and help. Preview grows first,
  help grows after preview reaches its maximum, and all three participate in
  one spare-canvas, main-reclaim, and safe-navigation-collapse decision.
- Retain a validated collapsed navigation rail whenever its saved width keeps
  the complete workspace visible, restoring it only when all region minimums
  fit with the rail present.
- Bridge anchored help across a visible preview with a non-interactive,
  40%-opacity dotted connector, caret at the main edge, and a short thick
  terminus on the preview/help seam.
- Present preview as a default secondary surface with the main/page background,
  dotted tear-off edge, and outer shadow moved from main to preview.
- Promote auto-mode help to the accessible overlay drawer whenever sidebar +
  main + help minimums cannot fit, even above the mobile breakpoint, and restore
  its in-grid complementary presentation when space returns.
- Allocate preview and help widths from the visible page bounds, so a layout
  box slightly wider than the visual viewport — such as a `100vw` page beside
  a classic scrollbar — narrows help by the hidden sliver instead of promoting
  the modal drawer.
- Keep page-managed drawers stable across scroll-lock width changes, prevent
  rejected preview measurements from flashing, keep candidate tracks mounted
  until their geometry is stably valid or invalid, and raise nested drawers
  above ancestor page headers.
- Let preview and non-modal help scroll their own content first, then hand
  wheel/trackpad motion back to the main document at either boundary or when
  they have no intrinsic overflow.
- Add a live Page example showing an editable field, persistent preview, and
  anchored contextual help together, expanding main to full width when both
  auxiliary surfaces are closed. Help starts closed so the documentation never
  opens with an unsolicited modal drawer.

## 2.10.1 — Full-viewport persistent preview

- Correct `esp-page` persistent previews to begin at viewport top beside the
  application header and remain visible while tall main content scrolls.
- Give preview content an independent `100dvh` scroll surface with a zero sticky
  offset, including pages with normal, sticky, or fixed headers.
- Preserve spare-width negotiation, sidebar collapse, responsive hiding,
  flyout precedence, and the existing `preview` slot and preview-control APIs;
  consumers need no shadow-part styling or new compatibility attribute.

## 2.10.0 — Persistent spare-width preview

- Add a dedicated persistent `preview` slot to `esp-page`, separate from the
  always-present `right` aside and transient `flyout` surface.
- Use spare trailing canvas first, optionally reclaim main and linked navigation
  width down to a configured floor, and automatically hide and restore the
  preview as available space changes.
- Preserve flyout precedence and expose labelled complementary-landmark,
  visibility, toggle, width, and sidebar-collapse contracts for authoring tools.

## 2.8.0 — Popover collision strategies

- Add declarative `flip`, `shift`, and `none` collision strategies to
  `esp-popover`, preserving the existing side-flipping behavior by default.
- Allow placement-sensitive panels to remain on their requested side while
  shifting into the viewport across scroll, resize, and target or content
  geometry changes.
- Keep alignment and string/pixel offsets composable with collision handling,
  including valid negative `offset-x` and `offset-y` expressions.

## 2.7.2 — Popover outside-click dismissal

- Close target-triggered and programmatically opened `esp-popover` surfaces
  when the user clicks outside them.
- Preserve interactions within top-layer content, nested popovers, and picker
  menus while balancing dismissal, resize, and scroll listeners across the
  complete popover lifecycle.

## 2.7.1 — Picker and popover composition

- Keep every containing `esp-popover` open when an `esp-pick-one` or
  `esp-pick-some` menu opens or accepts a selection.
- Preserve normal close coordination for other pickers, unrelated popovers,
  and clicks outside the composed popover hierarchy.

## 2.7.0 — Focal image banners and texture assets

- Add focal-point-aware banner rendering to `esp-image`, with responsive
  ratios, content-positioned scrims, static procedural textures, semantic
  overlay content, and resilience fallbacks.
- Add `esp-focus-picker` for pointer and keyboard focal authoring with live wide
  and compact banner previews.
- Ship three deterministic first-party banner texture tiles, their convenience
  stylesheet, public package subpaths, and provenance/reproducibility checks.
- Consolidate the footer decorative image and banner layers on one neutral
  internal primitive without changing the footer's public styling contract.

## 2.6.0 — Scoped root events and explicit footer columns

- Add typed `esp-root.subscribeScoped()` subscriptions for scheme, seed color,
  theme, and icon-sprite changes so nested preview roots cannot trigger handlers
  owned by an outer application root.
- Make root theme events change-only: mounting a root establishes initial state
  without broadcasting global theme events.
- Clean up the shared document-click bridge and correlation-owned runtime Google
  Font links across root disconnect/reconnect cycles.
- Add `esp-footer-column` for creator-controlled stacks of footer link groups,
  including ordered compact-container stacking without changing bare-group
  auto-flow.

## 2.5.0 — Published-site header and branding contracts

- Export the `esp-header` option unions and normalize unsupported attribute or
  property values to their documented reflected defaults.
- Add light/dark configured logos and brand colors to `esp-header` and
  `esp-footer`, with reactive scheme selection and generic fallbacks.
- Emit `esp-theme-toggle` only when a visitor activates the header's built-in
  theme control, allowing hosts to persist explicit choices safely.

## 2.4.0 — Customizable footer and page-shell refinements

- Add `esp-footer` and `esp-footer-link-group` with responsive brand, media,
  link-group, aside, bottom, background-pattern, and large-image regions.
- Align footer content to `esp-page` surfaces while keeping footer backgrounds
  full-bleed, with an explicit full-bleed content opt-out.
- Keep expanded inline sidebar navigation reachable through ordinary document
  scrolling instead of requiring a separate pointer-hovered rail scroller.

### Migration note

Inline `esp-menu mode="vertical"` rails no longer cap themselves to the
viewport or create an internal vertical scroller. This lets page shells move a
tall rail naturally as the document scrolls. Standalone menus in fixed-height
or overflow-hidden shells can retain the old bounded presentation by setting
`max-height` and `overflow-y: auto` on the `esp-menu` host.

## 2.3.1 — Lightbox reliability and semantic contrast

- Keep projected lightbox images constrained across repeated close and reopen
  cycles, including projected `<picture>` and bare `<img>` sources.
- Size portrait, landscape, square, and panoramic lightbox images explicitly to
  their largest contained box and advertise the visible width to responsive
  image selection across viewport changes.
- Keep lightbox focus, scroll locking, observers, captions, and gallery
  navigation synchronized across lifecycle and source-gallery changes.
- Increase the default contrast of breadcrumb separators, image-upload drop
  boundaries, and progress fills in light and dark themes while preserving
  public CSS overrides.

## 2.0.0 — Initial public release

The first public release of Espalier, Taproot's enterprise-grade web component
design system, distributed as the `@taprootio/espalier` npm package.

- Compiled, obfuscated ES module components built on Lit and browser standards.
- Public TypeScript declarations for every supported component subpath.
- Machine-readable API surface: `custom-elements.json`,
  `espalier.token-manifest.json`, and `espalier.css-data.json`.
- Runtime CSS reset and generated font preview assets under `css/`.
- Third-party notices and asset provenance under `licenses/`.

The package ships compiled artifacts only. See `LICENSE` for license terms;
production use requires a paid order form or another written agreement with
Taproot unless the license expressly allows the use case.
