# Wedding invitation website: specification

## 1. Goal and stack
- A single-page, scroll-driven Bengali wedding invitation for mobile and desktop.
- Vite + plain HTML/CSS/JavaScript. GSAP with ScrollTrigger for all scroll animation. No backend, no framework.
- Static build that can be deployed to Netlify, Vercel or GitHub Pages.
- `reference/page-01.png` ... `page-14.png` are the approved mobile design (1080x1920). Match layout, art style, colours and elements. Never place a reference page on the site as a flat picture (page 12 is the only full illustration). Build pages from separate layers in `assets/`.

## 2. Rules that must not be broken
- Do not redraw, restyle, replace or regenerate characters, faces, clothes, betel leaves, motorbike, house, scroll paper, topor, mukut or cloth knot. Use the files in `assets/`.
- If an asset is missing, show a labelled placeholder and list it. Do not invent a substitute.
- Copy Bengali text exactly from this file. Real HTML text, never text inside images.
- If text in a reference image differs from this file, this file wins.

## 3. Visual system
- Background: #FFF4E4. Main text: #550000. Bright heading red: #A80000.
- Soft pink panels: #FFD0D2 at about 85% opacity, border #5C1414.
- Pages 10, 12 and 13 keep their own backgrounds.
- Bengali font: Noto Serif Bengali. English: a matching serif (page 10 names use a hand-drawn style as shown). Check that conjuncts render correctly. Never split Bengali text letter by letter in animations; animate whole words or lines.

## 4. Layout
- Mobile first, 9:16 composition, using 100svh. Nothing important cropped from 360x640 to 430x932.
- Desktop (1024px and up): a real wide layout, not a stretched phone screen. Petals and background fill the full width; content is centred with a sensible maximum height. Pairs of parents sit further apart; page 9 puts the two families side by side around the knot; page 11 puts the two scrolls side by side; page 13 uses a wider card with map and details in two columns; pages 10 and 12 extend the background without stretching the art.

## 5. Scroll behaviour
- All entrances and transitions are scrubbed by scroll and reverse when scrolling up.
- Only ambient loops run on their own: petals, butterflies, sparkles, chakra, trunks, leaves, hair.
- Pinned groups (scenes change in place): [1-2], [4-4B-5-6-7-8-9].
- [3], [10], [11], [14] are separate sections that scroll in normally.
- [12-13] is one pinned group.
- Each scene must hold still long enough to be read before the next transition starts.
- Petals: one shared looping layer, slightly transparent, behind content, on pages 3-9, 11 and 14. Not on 1, 2, 10, 12, 13.

## 6. Scenes
**1.** Butterfly flies slowly; sparkles glow and twinkle. On scroll the butterfly flies and moves across, bursts into sparkles, and the sparkles reveal page 2.

**2.** Top and bottom ornaments, Brahma (no white box, no watermark), a small chakra rotating slowly behind his head as a halo, small butterflies drifting slowly.
Text: শ্রী শ্রী প্রজাপতয়ে নমঃ

**3.** Falling petals. Two golden elephants at the bottom; trunks rise and swing gently as if trumpeting. Large betel leaves show the English date, smaller ones the Bengali date; they appear one by one. Keep betel leaves.
Text: মহাশয়/ মহাশয়া, | আগামী, | 12 · 02 · 2027 | ২৮ · মাঘ · ১৪৩৩ | শুক্রবার

**4.** Groom's father pans in from the left, then his name; then এবং; then the mother pans in from the right with her name; then জ্যেষ্ঠপুত্র.
Text: শ্রী পঙ্কজ চক্রবর্ত্তী | এবং | শ্রীমতী অনুশ্রী চক্রবর্ত্তী | জ্যেষ্ঠপুত্র

**4B.** Elder brother grows outward from the centre (gentle breathe-out zoom) matching Scene 5 groom character height and baseline, then Line 1 (parents' name size), then Line 2 (matches "জ্যেষ্ঠপুত্র", single line on mobile). Holds to read, then fades out completely before Scene 5 enters.
Text: অভ্রনীল চক্রবর্ত্তী-র | জ্যেষ্ঠ ভ্রাতা (দাদা)

**5.** Groom grows outward from the centre (breathe-out zoom), then his name, then the suffix. Then the groom's family picture appears, shrinks to the upper left and becomes slightly blurred and faded.
Text: শ্রীমান পবিত্রার্ঘ্য চক্রবর্ত্তী | -এর সহিত

**6.** Groom's family stays upper left. Bride's father pans in from the left with name, then এবং, then mother from the right with name, then একমাত্র, then কন্যা.
Text: শ্রী রবি শঙ্কর ব্যানার্জ্জী | এবং | শ্রীমতী বাণী ব্যানার্জ্জী | একমাত্র | কন্যা

**7.** Bride, face hidden by two betel leaves with white-and-red design, grows outward from the centre. On scroll the lower (back) leaf moves left and the upper (front) leaf moves right.

**8.** Both leaves leave the frame completely; the bride grows slightly; her name appears.
Text: কল্যাণীয়া ঐন্দ্রিলা ব্যানার্জ্জী

**9.** At the start, the red cloth enters from the left and the off-white cloth from the right at the same time; they meet at the centre and become the tied knot (cross-fade to the knot image at the meeting moment). Then শুভ বিবাহ appears. Then both family pictures and both information boxes (topor above the groom's box, mukut above the bride's box). Optional very slow moving border. The groom's family has four people; the fourth is his brother.
Bengali:
- Heading: শুভ বিবাহ | চক্রবর্ত্তী পরিবার | ব্যানার্জ্জী পরিবার
- Groom box: কল্যাণীয় পবিত্রার্ঘ্য চক্রবর্ত্তী / পিতা : শ্রী পঙ্কজ চক্রবর্ত্তী / মাতা : শ্রীমতী অনুশ্রী চক্রবর্ত্তী / ভাই : অভ্রনীল চক্রবর্ত্তী / ঠিকানা : স্থান- অনুর বাড়ি, মণিরামপুর, ডাকঘর- মণিরামপুর, জেলা- হুগলি, পিন- ৭১২৩০৪
- Bride box: কল্যাণীয়া ঐন্দ্রিলা ব্যানার্জ্জী / পিতা : শ্রী রবি শঙ্কর ব্যানার্জ্জী / মাতা : শ্রীমতী বাণী ব্যানার্জ্জী / ঠিকানা : গ্রাম- হাঁসনান, ডাকঘর- মাকালপুর, থানা- দাদপুর, জেলা- হুগলি, পিন- ৭১২৩০৫

English:
- Shubho Bibaho
- The Chakraborty Family / Groom: Pabitrarghya Chakraborty / Father: Mr. Pankaj Chakraborty / Mother: Mrs. Anushree Chakraborty / Brother: Abhraneel Chakraborty / Residence: Anur Bari, Manirampur, P.O. Manirampur, Dist. Hooghly – 712304
- The Banerjee Family / Bride: Aindrila Banerjee / Father: Mr. Rabi Shankar Banerjee / Mother: Mrs. Bani Banerjee / Residence: Vill. Hasnan, P.O. Makalpur, P.S. Dadpur, Dist. Hooghly – 712305

**10.** Wall, window and plants as shown; plants sway slowly; bride's hair waves softly. The groom rides in from the left on the same motorbike, stops at the shown position, then looks up to the bride (swap to the looking-up image). Then the text appears. This section has no language toggle.
Text: || আমাদের বিয়ে || / AINDRILA & PABITRARGHYA / Two hearts, one promise—we are tying the knot to spend the rest of our lives together. / We are very excited to share these special days with you. / Wedding Ceremony : 12th February 2027 / Reception : 14th February 2027 at Anur Bari

**11.** Heading, then two paper scrolls start rolled up; on scroll they unroll one after the other and reveal the text (left and right rollers move apart while the paper is unclipped). Petals.
Bengali:
- সময়সূচী
- শুভ বিবাহ / তারিখ: ১২ই ফেব্রুয়ারি, ২০২৭ (ইংরেজি) | ২৮শে মাঘ, ১৪৩৩ (বাংলা) / দিন: শুক্রবার / স্থান: কন্যার নিজস্ব বাসভবন / গ্রাম- হাঁসনান, ডাকঘর- মাকালপুর, থানা- দাদপুর, জেলা- হুগলি, পিন- ৭১২৩০৫
- বৌভাত / তারিখ: ১৪ই ফেব্রুয়ারি, ২০২৭ (ইংরেজি) | ১লা ফাল্গুন, ১৪৩৩ (বাংলা) / দিন: রবিবার / স্থান: অনুর বাড়ি / মণিরামপুর, ডাকঘর- মণিরামপুর, জেলা- হুগলি, পিন- ৭১২৩০৪

English:
- Schedule
- Subho Bibaho (The Wedding Ceremony) / Date: 12th February, 2027 (English) | 28th Magh, 1433 (Bengali) / Day: Friday / Venue: Bride’s Own Residence / Vill- Hasnan, P.O.- Makalpur, P.S.- Dadpur, Dist.- Hooghly, PIN- 712305
- Boubhat (The Wedding Reception) / Date: 14th February, 2027 (English) | 1st Falgun, 1433 (Bengali) / Day: Sunday / Venue: Anur Bari / Manirampur, P.O.- Manirampur, Dist.- Hooghly, PIN- 712304

**12.** The house illustration (page-12.png) unchanged, shown alone first.

**13.** The house stays in place and gradually blurs (~8px via pre-blurred `house-blur.webp`) under a 25% light cream overlay (`#FFF4E4` at 0.25), then the title pill and details box rise in sequentially. The map picture is a link to MAP_URL (opens in a new tab; on phones this opens the maps app where supported).
Bengali:
- প্রীতিভোজ (বৌভাত) / অনুর বাড়ি
- তারিখ: ১৪ই ফেব্রুয়ারি, ২০২৭ (ইংরেজি) | ১লা ফাল্গুন, ১৪৩৩ (বাংলা) / দিন: রবিবার / মণিরামপুর, ডাকঘর- মণিরামপুর, / জেলা- হুগলি, পিন- ৭১২৩০৪ / (পথনির্দেশ: বেগমপুর রেল স্টেশন থেকে টোটোযোগে মাত্র ১০ মিনিটের পথ)
- Map caption (English in both modes): Click on the map to see your distance

English:
- Pritibhoj (Boubhat / Wedding Reception) / Venue: Anur Bari
- Date: 14th February, 2027 (English) | 1st Falgun, 1433 (Bengali) / Day: Sunday / Address: Manirampur, P.O.- Manirampur, Dist.- Hooghly, PIN- 712304 / Directions: Only a 10-minute ride by Toto (e-rickshaw) from Begampur Railway Station / Click on the map to see your distance

**14.** Petals, couple, heading, live countdown to WEDDING_TIME, updating every second, plus creator credit below the countdown box. Never show negative numbers; at zero show আজ শুভ বিবাহ / Today is the wedding, and after 12 February show শুভেচ্ছার জন্য ধন্যবাদ / Thank you for your blessings.
Bengali: অবশ্যই আসবেন! | আর মাত্র | দিন | ঘণ্টা | মিনিট | সেকেন্ড (Bengali digits) | পরিকল্পনা ও নির্মাণে - **অমলীনা গুঁই** (ছোট বোন)
English: We Look Forward to Your Presence! | Only | Days | Hours | Minutes | Seconds (English digits) | Concept & Created by **Amalina Guin** (Little Sister)

## 7. Language toggle
- Small floating button in a corner, labelled "English" in Bengali mode and "বাংলা" in English mode.
- Default Bengali. Visible only while page 9, 11, 13 or 14 is on screen; hidden everywhere else.
- One shared choice for those four pages. Switching must not move the scroll position or replay animations. Longer English text must fit its box.

## 8. Config (one file, easy to edit)
- WEDDING_TIME = "2027-02-12T00:00:00+05:30"
- MAP_URL = "https://maps.app.goo.gl/zz4EkPCmiX9YhYqv7?g_st=aw"

## 9. Quality
- Smooth on mid-range Android phones: animate transform and opacity, fewer petals on small screens, pause loops that are off screen.
- Compress images to WebP, preload the first group, lazy-load the rest, show a small loader.
- Respect prefers-reduced-motion with simple fades.
- Works in Chrome, Safari (iPhone) and the WhatsApp in-app browser.
- Add a page title, favicon and a share preview image (Open Graph).

## 10. Asset & implementation decisions (overrides)
- **Map**: Use `assets/map.jpeg`.
- **Petals**: Crop individual petals from `assets/petal.png` and vary their size, rotation and speed.
- **Cover leaves (Scene 7–8)**: Use `assets/leaf-cover.png` for both cover leaves.
- **Elephants (Scene 3)**: Stop using `elephant-body.png` and `elephant-trunk.png` (no trunk masking). Use `assets/elephant-1.png` (normal frame) and `assets/elephant-2.png` (trumpeting frame with spray) stacked at the same size and position. Drive both elephants from one shared animation timeline with no delay or offset so both switch together (frame 1 for ~1.8s, quick 0.15s cross-fade to frame 2 with slight upward tilt, hold 0.8s, return); mirror one side.
- **Brahma & Chakra (Scene 2)**: Use the new `assets/brahma.png` (no old halo, 100% opacity, no blur). Show only ONE `assets/chakra.png` behind Brahma at ~45% opacity with slightly softened colour, centered on his middle face at ~44.7% from the left and 26% from the top, visible width ~55% of Brahma width, rotating slowly around its own center. Make Brahma slightly larger on desktop.
- **Butterfly (Scenes 1 & 2)**: Replace `butterfly.png` with `assets/butterfly-open.png` and `assets/butterfly-closed.png` (both 1024×1024, stacked identically). Scene 1 butterfly always faces left (no mirroring), flaps smoothly with a short frame blend around joint `34%` left / `65%` top, floats gently in place with a small tilt, and on scroll flies toward upper-left while facing left before bursting into sparkles. Scene 2 small butterflies fly continuously across the full screen (off-screen to off-screen, 10–18s crossing, 5–6 on desktop / 3–4 on mobile, staggered with some already on screen on entry), mixing both directions (mirrored when flying right, never flipped while visible), with gentle curved paths, varied flap timings, re-entering with a new height/size/speed, layered behind Brahma and the Bengali text, and paused when off screen.
- **Sparkles (Scene 1)**: Separate individual stars from `assets/sparkle.png` with code; place groups closer around the butterfly plus 4–6 more small ones in varied sizes (without covering butterfly or text). On desktop (`>=1024px`), add 10–14 extra sparkles on each side across the outer 25% from top to bottom. Every star twinkles independently with random delay and duration (`1.2–3s`).
- **Scene 10 (Desktop, Mobile, Entry, Wheels, Plants & Wind)**:
  - **Desktop (`>=1024px`)**: Full-screen `assets/p10-desktop-background.png` (no side bars), heading/names/first paragraph at upper left-centre, bride in window at upper right, second paragraph/dates below window towards centre, groom & bike at lower left (~30% larger, anchored from bottom); whole window, bride, bike, plants, and text visible at `1366×768`, `1536×864`, and `1920×1080`. Corner garlands use unmirrored, completely still `p10-garland-left.png` (`left: 0%, top: 0%, width: 37.28%`) and `p10-garland-right.png` (`left: 64.03%, top: 0%, width: 35.97%`) flush with the top of the scene. Bottom `p10-plant-1` flowers sit partly outside screen edges (`left: -4%` mirrored / `left: 92%`, `bottom: -1%`, `width: 12.5%`).
  - **Mobile (`<1024px`)**: Background locked to `1536:2752` at `bottom: 0` so both window shutters and road are never cropped and any extra height fills naturally with terracotta wall; one completely still `p10-plant-2.png` garland in top-left (`left: -16%, top: -2%, width: 52%`, behind all text, leaving >=8px clearance from heading/names/paragraph) and no top-right garland so window arch is clear; bride (`68%` of frame, `top: 11%`, `left: 62.5%`) sized so tiara-to-hands equals shutter height, tiara level with shutter top, elbows/hands resting on sill, head at `~72–75%` width just right of left shutter and vase, hair hanging slightly below sill and saree trail extending past right edge; bike ~15% larger anchored from bottom; heading/names/first paragraph strictly left of shutter and details below window (`top: 39%, right: 3%, width: 52%`) clear of bride and bike; body paragraphs & event dates sized `clamp(15px, 4vw, 18px)` (`#FFF8EC`, semi-bold, `1.35` line-height, soft dark shadow, clean date line breaks) (`360×640`, `390×844`, `430×932`).
  - **Groom Entry & Wheels**: Preloads all Scene 10 images. Uses one `971:887` bike container with `bike-body.webp` on top and two square `bike-wheel.webp` copies behind (rear centre `18.33%` left / `79.82%` top / `33.78%` width; front centre `83.21%` left / `81.62%` top / `33.78%` width). Pinned scroll-controlled (`pin: true, start: 'top top', end: '+=190%', scrub: 0.5`): as the user scrolls, the groom rides in from off-screen left (`power2.out`) with wheel rotation synchronized to travel distance (capped at <=1.5 turns/sec) and text revealing together in order (heading & names → first paragraph → second paragraph & dates), all fully visible when the bike stops (`0.62`), then holds for ~60%+ extra scroll height before unpinning. Reverses cleanly on scroll-up; hair, saree, and plants loop on their own.
  - **Plants & Wind**: Separate animated plant layers (`p10-plant-2` corner garlands top-left & mirrored top-right pivoting from corner; `p10-plant-3` hanging in window clear of bride's face swinging from top; `p10-plant-4` right pot & `p10-plant-5` left pot behind bike with static pots and swaying leaves; `p10-plant-1` bottom-right & mirrored bottom-left clumps rotating from base, left behind wheels on mobile), each swaying `2–4°` on `3–5s` cycles with distinct timings. Weighted mesh warp on `p10-bride.png` (`572×436` inside padded canvas) waves only outer hair ends (~3px at 390px) and saree trail (~5px at 390px) on a `~2.5s` cycle, scaling up on desktop while face and body stay still.
- **Scene 11 Scrolls**: Rotate `assets/scroll-paper.png` 90 degrees so rollers sit left and right. Heading and both complete closed scrolls (two rollers touching at the centre) fit on screen before opening starts (stacked on mobile, side by side on desktop up to `530px` each, reduced empty space above heading). Pinned on scroll (`scrub: 0.6`) so both scrolls open simultaneously from the centre outward: rollers move apart with a slight rolling effect and soft curl shadows inside the paper (`top/bottom: 19%`), revealing flat paper and non-stretched text inside (`19%` horizontal safe padding on mobile, `25%` on desktop — at least `8%` inside each roller's inner edge — with `clip-path` ending at `16.5%` and English/Bengali dates on separate lines on desktop); reverses when scrolling up, with petals behind.
- **Image cleanup**: Leave the Gemini corner mark on `bride.png` and `p10-bride.png` as-is; remove only the stray orange specks on `p10-bride.png`.
- **Music**: Loop `assets/wedding-music.mp3` at `35%` volume (`0.35`). Loader displays a deep red SVG/CSS envelope opening button (`~384px` desktop, `78%` mobile, gold edges, pointed top flap with scalloped gold flower seal and `"আমন্ত্রণ পত্র"` in cream-white) once critical assets finish loading; tapping it starts music immediately, animates the flap open (`~0.8s`), and fades into Scene 1. A compact floating mute/play button (`z-index: 100`) sits in the bottom-left corner across all pages, separate from the top-right language toggle. Pauses automatically when the tab is hidden (`visibilitychange`) or when the Google Maps link is opened, resuming only if it was playing, and remembers the mute preference in `localStorage`.
- **Petal layering**: Strict root stacking order on all petal scenes (`3–9`, `11`, `14`): cream `body` background → `#petal-layer` (`position: fixed; z-index: 1`) → `#app` (`position: relative; z-index: 2`, transparent backgrounds on petal scenes so petals stay strictly behind all characters, family pictures, text, betel leaves, elephants, cloth knot, info boxes, scrolls, and countdown boxes) → language toggle (`z-index: 100`).
- **Scenes 6→7 & 7–8 (Leaf Reveal)**: Scene 6 fades out completely before Scene 7 appears. Bride and both `leaf-cover.png` leaves appear together as one fully opaque group growing from center (never opacity-faded on entrance). Left leaf is horizontally mirrored (`scaleX(-1)`) and both sit symmetrically covering the face; on scroll, both move apart symmetrically at equal distance/speed staying 100% opaque. Right cut edge of `bride.png` saree trail softened via gradient mask.
- **Scene 9 (Cloth, Knot & Boxes)**: Extended `cloth-red` (from upper-left at 45°) and `cloth-white` (from upper-right at 45°) meet at center and cross-fade into a large `knot.png`, hold briefly, then shrink into final position before revealing heading, larger trimmed family pictures (+30% on mobile with equal visual person size, +35% on desktop with aligned bottoms/headings), and +10–15% scaled boxes. Groom's and bride's boxes have identical width and height (CSS grid `1fr`, no fixed px height), with names/parents top-aligned and address panel at bottom; topor ~60% larger seated on groom's box top border, mukut centered on bride's box top border. Mobile uses 46%/54% zigzag columns with tight margins and vertical centering of family+heading beside each box, panning upward inside the pinned scene on small phones if needed.
