# Path to Success: An Appreciative Coaching Guide

**[Open the guide](https://octc-instructional-design.github.io/Path-to-Success-Coaching/)**

A living reference for OCTC Success Coaches and anyone working with students one-on-one, built on the six phases of Appreciative Advising. Part of OCTC's Appreciative Campus Project.

> The repository name in the link is **case-sensitive**. `Path-to-Success-Coaching` works; `path-to-success-coaching` does not.

## Structure

```
index.html              Cover and table of contents
about.html              About Appreciative Advising, plus Sources and credits
getting-ready.html      Getting Ready to Connect (appointment prep)
disarm.html             Phase 1
discover.html           Phase 2
dream.html              Phase 3
design.html             Phase 4
deliver.html            Phase 5
dont-settle.html        Phase 6
resources.html          Resources and Referrals
prep-sheet.html         Printable tool: Appointment Prep Sheet (for coaches)
my-path-plan.html       Printable tool: My Path to Success Plan (filled in with a student, given to them)
coaches/                For Success Coaches section (access code): index.html lists each term; one page per term for student results (fall-2025.html, spring-2026.html, fall-2026.html, ...) and for the advisor self-assessment (coaches-fall-2025.html, ...); student-voice.html forwards to index.html
js/gate.js              Access-code gate for the coaches section
js/tools.js             Print button, two-step clear, plain-text paste, picked resources
fonts/                  Patrick Hand (SIL Open Font License) for typed answers on the printable tools
css/book.css            One stylesheet for every page, including the six phase colors
js/book.js              Chapter order, contents menu, phase road, previous/next links, last-updated date
images/                 Sunrise artwork and OCTC logo
```

Each phase page has the same three parts, carried over from the 2025 Path to Success Advising Guide: **Goal** (in the colored header, under the phase name), **How it looks**, and **Questions to try**.

## Adding or changing a page

1. Copy an existing page as a template. Phase pages set `data-phase="1"` through `"6"` on `<body>` to pick up their color.
2. Add the page to the `CHAPTERS` list at the top of `js/book.js`. The contents menu, the road, and previous/next links all build from that list.
3. Add it to the table of contents in `index.html`.

## Rules

1. **Never rename or move a published file.** Blackboard links and bookmarks point to these paths.
2. **Lowercase, with hyphens instead of spaces**, for every new file.
3. **Last updated is automatic.** Each page shows the date of its latest commit, looked up from GitHub. Also update the date typed in the page's footer; it shows if GitHub can't be reached.
4. **Outside links open in a new tab.** `js/book.js` adds this and the screen-reader notice to every link that leaves the site.
5. **No student information, ever.** The site is public. Example students must be clearly made up.
6. **Resource names and links live on `resources.html`.** Phase pages link there so a renamed office means one edit.
7. **Credit what we use.** The six phases and their names come from the Appreciative Advising model (Bloom, Hutson, & He). Explain ideas in our own words and cite the source. Workbook activities and FAU instruments (the advisor self-assessment and the Appreciative Advising Inventory) are not reproduced here without permission.
8. **After changing `css/book.css` or `js/book.js`**, raise the `?v=` number on every page so browsers load the new version.

## For Success Coaches section

`coaches/` holds working material for coaches, starting with **What Our Students Tell Us** (term results from the Appreciative Advising Inventory in FYE 100). It is linked from the cover and the Contents menu, and `js/gate.js` asks for an access code. Pages in this folder set `data-root="../"` on `<body>` so the shared navigation links work, and carry `noindex` so search engines skip them.

**The gate is a courtesy, not security.** GitHub Pages serves every file publicly, and the page text is visible in this repository. Use it to keep material out of casual view; never put student names, individual results, or anything confidential here. To change the code, replace `CODE` in `js/gate.js` with `btoa('newcode')` (run that in any browser console). Codes are not case-sensitive.

**Adding a new term's student results:** after the AAI term report is approved (Week 8, fall and spring), copy the latest term page (for example `fall-2026.html` to `spring-2027.html`), change the term name and the numbers, and add it at the top of the "What Our Students Told Us" list in `coaches/index.html`, moving "Most recent term" to it. Keep earlier term pages as they are. Name topics in plain words, not the inventory's item wording, and keep the FAU credit.

## Printable tools (experimental)

The prep sheet and the student plan are web forms built for printing on letter-size paper. The student plan prints the plan on the front and the checked resources on the back. **They store nothing**: no submit button, no saving in the browser, and closing the page clears them. Fields are outlined boxes; typed answers print in Patrick Hand so they read as filled in, and empty boxes leave room to write by hand. On the student plan, only the resources the coach checks will print.

A printed or saved copy with a student's name on it is a record about that student. Coaches save it to their OneDrive advising folder, not email or shared drives; the note of record stays in PeopleSoft.

## Design

The theme is the road and the sunrise from the original guide's cover and OCTC's logo, with a rainbow of six phase colors. OCTC navy (`#011d41`), blue (`#00467f`), and gold (`#e7a614`) frame the pages. Bright phase colors are for bars and accents only; text uses the deep version of each color, which meets WCAG AA contrast. A phase is always labeled with its name and number, so color is never the only signal.

The OCTC logo in every page footer (`images/owensboro-logo-horizontal.png`) is the approved full-name horizontal RGB version from [stephs-stuff/steph-ai-style](https://github.com/stephs-stuff/steph-ai-style/blob/main/OCTC-Brand-Assets.md). Don't recolor, crop, or redraw it, and don't use the state-and-sun icon by itself; follow the [KCTCS brand guide](https://kctcs.edu/newsroom/marketing/brand-guide/).

## Sources

- Adapted from OCTC's *Path to Success Advising Guide* (2025).
- Bloom, J. L., Hutson, B. L., & He, Y. (2008). *The appreciative advising revolution*. Stipes Publishing.
- Bloom, J. L., Hutson, B. L., He, Y., & Konkle, E. (2014). *The appreciative advising revolution training workbook: Translating theory to practice*. Stipes Publishing.
- [Office of Appreciative Education, Florida Atlantic University](https://www.fau.edu/education/programs/appreciative-education/)

Questions or corrections: Stephanie Self, Instructional Designer & eLearning Coordinator, stephanie.self@kctcs.edu
