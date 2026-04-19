# Design System Strategy: The Sonic Architect

## 1. Overview & Creative North Star
The "Creative North Star" for this design system is **"The Sonic Architect."** In the realm of speech-to-text technology, reliability is often mistaken for rigidity. We are moving away from the cold, industrial feel of standard SaaS platforms toward a "High-End Editorial" experience. 

The system treats sound—and its subsequent transcription—as a physical material to be shaped. By utilizing intentional asymmetry, expansive negative space, and a sophisticated layering of tonal surfaces, we create an environment that feels both high-tech and human-centric. This system avoids the "template" look by eschewing traditional borders in favor of depth, transparency, and a typographic hierarchy that prioritizes clarity above all else.

## 2. Colors: Tonal Depth vs. Structural Lines
Our palette is rooted in the interplay between deep violet (`primary`) and high-energy vermillion (`secondary`), set against a sophisticated range of neutral surfaces.

### The "No-Line" Rule
Standard 1px borders are strictly prohibited for sectioning. Structural boundaries must be defined through background color shifts. For instance, a main content area (`surface`) transitions into a sidebar or navigation panel by shifting to `surface-container-low`. This "edge-to-edge" philosophy creates a seamless, fluid interface that feels like a single, cohesive canvas rather than a collection of boxes.

### Surface Hierarchy & Nesting
Depth is built through "Tonal Stacking."
*   **Base Layer:** `surface` (#fbf9f8)
*   **Secondary Layer:** `surface-container-low` (#f5f3f2) for structural grouping.
*   **Active/Elevated Layer:** `surface-container-lowest` (#ffffff) for the most critical interactive elements (e.g., the active transcript editor).

### The "Glass & Gradient" Rule
To elevate the "tech-forward" persona, use Glassmorphism for floating UI (modals, popovers, or floating action bars). Apply `surface` with 80% opacity and a 12px-20px backdrop-blur. 
*   **Signature Textures:** For high-impact CTAs or "Recording" states, utilize a subtle linear gradient from `primary` (#4c00e2) to `primary-container` (#6534ff) at a 135-degree angle. This adds a "digital soul" that flat color cannot replicate.

## 3. Typography: The Editorial Voice
We utilize a dual-font approach to balance technical precision with high-end readability.

*   **Display & Headlines (Manrope):** Chosen for its geometric modernism. These should be set with tight tracking (-2%) and generous leading. Use `display-lg` for hero statements to create an authoritative, editorial impact.
*   **Body & Labels (Inter):** A workhorse for legibility. At `body-md` (0.875rem), Inter provides the necessary clarity for long-form transcripts.
*   **Hierarchy as Identity:** The massive scale jump from `display-md` (2.75rem) to `body-lg` (1rem) creates a sense of "Information Architecture." It tells the user exactly where to look, mirroring the way a professional editor scans a document.

## 4. Elevation & Depth: Atmospheric Layering
We reject the heavy, muddy shadows of legacy web design. Elevation in this system is a result of light and transparency.

*   **The Layering Principle:** Place a `surface-container-lowest` card on top of a `surface-container-low` background. The subtle shift in hex value provides enough contrast for the human eye to perceive depth without a single line of CSS border.
*   **Ambient Shadows:** If an element must float (e.g., a context menu), use a "Long-Tail Shadow": `box-shadow: 0 20px 40px rgba(27, 28, 28, 0.06)`. This mimics soft, natural ambient light.
*   **The "Ghost Border" Fallback:** If accessibility requirements demand a container boundary, use the `outline-variant` token at 15% opacity. It should be felt, not seen.

## 5. Components: Precision Utilitarianism

### Buttons
*   **Primary:** Gradient fill (`primary` to `primary-container`), `xl` (0.75rem) corner radius. No border. Text is `on-primary`.
*   **Secondary:** `surface-container-highest` background with `on-surface` text. This feels "embedded" rather than "pasted."
*   **Tertiary:** Ghost style—no background, `primary` text. Use for low-emphasis actions like "Cancel."

### Chips (Audio Tags/Speakers)
*   Use `surface-container-high` backgrounds with `sm` (0.125rem) roundedness for a sharper, more technical "tag" look. Avoid the "pill" shape unless it is a primary filter.

### Transcription Cards & Lists
*   **Forbid Dividers:** Do not use `<hr>` or border-bottom. Separate speakers or paragraphs using the Spacing Scale (e.g., 2rem of vertical whitespace).
*   **Active State:** The current "speaking" paragraph should be wrapped in a container with a `surface-container-lowest` background and a subtle `primary` accent bar (2px) on the far left.

### Audio Waveform Input
*   Input fields for search or editing should use a `surface-container-low` background. Upon focus, transition to `surface-container-lowest` with a subtle `primary` Ghost Border (20% opacity).

### Floating Recording Controller
*   A glassmorphic bar (backdrop-blur: 16px) using `surface-container-high` at 70% opacity. Use the `secondary` (#af300c) color exclusively for the "Record/Stop" action to signal urgency and importance.

## 6. Do's and Don'ts

### Do
*   **DO** use whitespace as a structural tool. If a layout feels cluttered, increase the margin—don't add a border.
*   **DO** use `secondary` (#af300c) sparingly. It is a "high-alert" or "active-state" color meant for focus, not for general decoration.
*   **DO** leverage the `xl` (0.75rem) corner radius for large containers to soften the "tech" edge and make it feel premium.

### Don't
*   **DON'T** use 100% black (#000000). Always use `on-surface` (#1b1c1c) for text to maintain a soft, professional contrast.
*   **DON'T** stack more than three layers of surfaces. If you need more depth, use a Backdrop Blur rather than a fourth grey tone.
*   **DON'T** use standard "drop shadows" on buttons. They should feel flush with their container or significantly elevated via glassmorphism.