import { createOptimizedPicture } from '../../scripts/aem.js';

const ART = ['ugv-compact', 'ugv-tracked', 'ugv-wheeled'];

/* each row: image (or empty) | caption */
export default function decorate(block) {
  const ul = document.createElement('ul');
  [...block.children].forEach((row, i) => {
    const img = row.querySelector('img');
    const caption = [...row.children].map((c) => c.textContent.trim()).find((t) => t);
    if (!img && !caption) return;

    const li = document.createElement('li');
    const figure = document.createElement('figure');
    if (img) {
      figure.append(createOptimizedPicture(img.src, img.alt || caption || '', false, [{ width: '750' }]));
    } else {
      const art = document.createElement('img');
      art.src = `${window.hlx.codeBasePath}/images/${ART[i % ART.length]}.svg`;
      art.alt = '';
      art.loading = 'lazy';
      art.className = 'gallery-art';
      figure.append(art);
    }
    if (caption) {
      const figcaption = document.createElement('figcaption');
      figcaption.textContent = caption;
      figure.append(figcaption);
    }
    li.append(figure);
    ul.append(li);
  });
  block.replaceChildren(ul);
}
