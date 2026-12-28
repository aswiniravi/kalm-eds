# KAL-M website: AEM Edge Delivery Services rebuild

Portfolio demo that rebuilds kal-m.com as an authorable EDS site, based on [adobe/aem-boilerplate](https://github.com/adobe/aem-boilerplate). The original page is made of images; here every heading, figure and link is real content.

Not the official KAL-M website. The page is set to `noindex`.

## Run locally

```sh
npm install -g @adobe/aem-cli
npm ci
aem up --html-folder drafts --html-mount /
```

Run `aem up` inside a Git repository that has an `origin` remote. The sample content is in `drafts/`.

## Publish

1. Create an empty public GitHub repository, for example `kalm-eds`, and push this folder to `main`.
2. Install the [AEM Code Sync app](https://github.com/apps/aem-code-sync) on that repository.
3. Open `https://da.live/#/<username>/<repository>` and create documents named `index`, `nav` and `footer`.
4. Open `authoring/copy-content.html` in Chrome, enter your GitHub details, then copy each document and paste it into DA.live.
5. Preview and publish all three documents.
6. Check `https://main--<repository>--<username>.aem.live/` in an incognito window.

## Blocks

| Block | Content model | Notes |
|---|---|---|
| `hero` | One cell of text, optional picture | Shows the UGV line-up artwork when no picture is authored |
| `stats` | Label, value | Rendered as a definition list |
| `logos` | Name or logo image, optional note | `compact` variant for a line of names |
| `cards` | Image (optional), text | `event` variant styles the first line as a tag |
| `icon-grid` | `:icon:`, label | Icons come from `/icons` |
| `gallery` | Image (optional), caption | Shows UGV artwork when no image is authored |
| `columns` | Two cells | `contact` variant for the contact band |

Section styles: `light`, `dark`, `accent`.

## Design decisions

- **Loading:** only the hero is needed for the first view. Other sections, the header and the footer load after it.
- **Section Metadata:** newer EDS sites apply it on the server. `applySectionMetadata` in `scripts/scripts.js` covers older configurations and local drafts.
- **Mobile menu:** `header.js` closes the menu when an in-page link is tapped.
- **Missing content:** blocks skip empty rows and cells instead of failing.

## Licences

Boilerplate: Apache 2.0. Saira font: SIL Open Font License (`fonts/saira-LICENSE.txt`). Icons: Lucide, ISC licence.

## Checks

```sh
npm run lint
```
