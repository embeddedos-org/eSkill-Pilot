# ui-ux (built in)

No upstream. Fallback only: the router sends UI work to `ui-ux-pro-max` when `vendor/uipro` is installed. If it is, use that and stop reading here.

**Before designing:** know the platform, the user's goal on this screen, and the existing design system. Reuse its tokens and components; never invent a second style.

**Layout:** one primary action per screen. Group by task, not by data type. 4/8 px spacing scale. Readable line length (45-75 chars). Mobile first; check 360 px and 1440 px.

**Type and color:** at most 2 font families, 4-5 sizes. Text contrast >= 4.5:1 (3:1 for large text and UI borders). Color is never the only signal. Support dark mode through semantic tokens.

**Interaction:** hit targets >= 44x44 px. Visible focus ring. Every async action shows loading, success and error states. Empty states explain the next step. Destructive actions confirm or allow undo.

**Accessibility:** semantic HTML first, ARIA only to fill gaps. Labels on every input. Keyboard path through every flow. Respect `prefers-reduced-motion`.

**Review output:** list issues as `severity · element · problem · fix`, most severe first. Then give the code change.
