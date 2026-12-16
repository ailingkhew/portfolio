# Khew Ai Ling · Portfolio

[Open the portfolio](https://ailingkhew.github.io/portfolio/)  ·  [Projects](https://ailingkhew.github.io/portfolio/#projects)  ·  [Research and activities](https://ailingkhew.github.io/portfolio/#activities)

Khew Ai Ling’s bilingual portfolio for applied AI, mechanical engineering, imaging and materials research. The capsule machine pairs each project with a collectible miniature. The Projects and Activities links go straight to the work.

## Explore

- **Projects** (`#projects`) filters nine projects by field. Use the project picker or the arrows to change pages within this section. Open a project for contributions, tools and available evidence, then return to the same card.
- [Tako](https://ailingkhew.github.io/portfolio/#projects/tako) and [Aletheia](https://ailingkhew.github.io/portfolio/#projects/aletheia) include short, interactive examples. Choose **Try example** to focus the three steps.
- **Photos** (`#photos`) connects event photographs and an award poster to the corresponding projects.
- **Activities** (`#activities`) groups research, hackathons, programs and press, community activities, teaching, and achievements. [Achievements](https://ailingkhew.github.io/portfolio/#activities/achievements) and [Community](https://ailingkhew.github.io/portfolio/#activities/community) also open directly.
- **About** (`#about`) and **Contact** (`#contact`) cover experience, skills and professional profiles.

Insert a free coin and turn the dial, or choose **Open a capsule to explore my projects**. Each discovery adds a collectible to a card you can save as a PNG. Look for a dachshund near the machine.

## Preview locally

Open `index.html` in a modern browser. The site uses relative asset paths and runs without a build step. To test it through a local server, run the following command from this directory.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the portfolio](http://127.0.0.1:8000/) or [jump to Projects](http://127.0.0.1:8000/#projects). The site can be served from the repository root or a subdirectory.

To create an optional self-contained copy, run `node build.cjs`. This generates `Khew-Ai-Ling.html` locally. The generated file is ignored by Git. External evidence and contact links need an internet connection.

## Editing

| Files | Purpose |
| --- | --- |
| `index.html`, `style.css` | Page structure, navigation, responsive layout and themes |
| `data.js`, `activities.js` | English and Japanese project and activity records |
| `app.js` | Project contributions, evidence, gallery, interactions and focus handling |
| `screens.js` | Direct chapter links, page controls and content sizing |
| `machine.js`, `toys.js`, `figures.js` | 3D machine, miniature models and rendered previews |
| `assets/` | Photographs, poster, fallback artwork, fonts and Three.js |

## Accessibility checks

Try the direct Projects link, filter for Applied AI and open Tako. Enlarge the evidence photo and press Escape twice. Focus should return to the Tako card. Repeat in Japanese. The language and theme preferences use local storage when available. The collection uses session storage.

On a phone, tapping the coin and handle works without dragging. With reduced motion enabled or WebGL unavailable, the static machine keeps the same project controls.

## Third-party licenses

[Three.js](assets/three-LICENSE.txt) is distributed under the MIT License. [Caveat](assets/caveat-OFL.txt) and [Nunito](assets/nunito-OFL.txt) are distributed under the SIL Open Font License.
