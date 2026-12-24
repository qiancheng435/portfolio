# Visual review and validation

## Reference measurements

I inspected the [reference directory](https://bulgebracketelites.com/jobs/?utm_source=github) in Chrome with Playwright before implementation. I captured full pages at 1440 and 390 pixels and inspected intermediate widths. The reference captures stay outside the application so the original branding and business content are not redistributed with this site.

| Element | Measured design used here |
| --- | --- |
| Header | 69 px desktop and 61 px mobile including the bottom rule. Outer width 1240 px |
| Content | 1180 px maximum, 20 px gutters and 1140 px usable width. Mobile gutters 14 px |
| Type | System sans with Chinese system fallbacks. Headline 24–38 px, weight 800, tracking −0.02 em. Lead 15 px, line height 1.62 |
| Colors | Background #0b0b0d, panels #131318, stats #191921, text #f3efe6, secondary #a7a196 and gold #e2be58 |
| Directory | 14 px gaps, three columns above 960 px, two through 641 px and one at 640 px and below |
| Cards | 18 px insets, 16 px bottom and radius, 42 px icon tile, 16.5 px bold name, 12 px metadata and 22 px badges |
| Interaction | 140–150 ms transitions. Hover raises cards by 2 px with a gold edge and soft black shadow. Reduced motion disables movement |

The portfolio adds a section heading, roles, technology labels and an action row. Cards are taller than the source listings. Projects and Skills use a continuous horizontal row at each breakpoint. Projects follows the hero. About appears after Education, immediately before the contact section. The header, mobile menu and footer follow this order.

## Theme, résumé and interaction

The reference switch was measured in Chrome. Light mode uses a #f4f6fa page, #ffffff cards, #181c25 headings, #555e70 secondary text and #75530d accents. Local tests covered persistence after reload and case-study navigation.

All six English work experience bullets match the supplied PDF after normalizing whitespace. Only the two education cards show logos. All 30 course destinations were checked against the respective college catalogs. The [PSU preview](screenshots/desktop-psu.png) shows six courses. [Show More](screenshots/desktop-psu-all.png) reveals all 24 courses including five transferred from PCC. Both English and Chinese controls were tested, including keyboard activation and the [mobile layout](screenshots/light-mobile-psu.png). The homepage screenshots show the initial positions of both rows.

The standalone About section includes a [desktop photo stack](screenshots/desktop-photos.png) and [mobile layout](screenshots/chinese-photos.png). Browser tests verified photo order, caption and thumbnail synchronization, language changes, keyboard activation, looping and rapid clicks at 375 px. The stacking order returned to normal after a full cycle and the gallery height stayed constant. Playback tests covered hover pause, thumbnail selection, resumption and reduced motion. Tapping restarted the two-second timer and scrolling past the stack paused playback.

## Production checks

- Generated route types, checked TypeScript, linted and built all routes successfully.
- All 20 Playwright tests passed in local Chrome. They covered the localized next buttons, continuous movement and wraparound, pause on hover, mouse drag, keyboard navigation, mobile menu, direct skill links, language and theme persistence, full degree names, course URLs, logos, email copying, PDF download, four case studies, invalid paths, robots and sitemap.
- In Chrome touch emulation at 375 px, a swipe moved each row without navigating. A subsequent tap opened the intended case study.
- Checked 1440, 1280, 1024, 768, 390 and 375 px in English and simplified Chinese with reduced motion. No horizontal document overflow was detected.
- Automated axe scans reported no violations across seven English and Chinese homepage views in both themes and the English retail detail page. Manual assistive technology testing and physical devices were outside this run.
- Checked the four profile destinations on the homepage, contact area and footer. The public Kaggle and Tableau profile URLs responded, and GitHub redirected the old project URLs to the current repositories. LinkedIn required sign-in. No email was sent.
- Compared the downloaded PDF with the served file and verified that the file is byte-for-byte identical to the supplied original. The language menu now contains just English and Chinese.
- The [previous Lighthouse measurements](lighthouse.json) predate the profile and theme updates and do not represent the current build.
