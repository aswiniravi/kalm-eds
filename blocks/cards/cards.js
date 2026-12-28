import { createOptimizedPicture } from '../../scripts/aem.js';

/* each row: image (or empty) | text. Variant "event": first line is a tag */
export default function decorate(block) {
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    [...row.children].forEach((div) => {
      const img = div.querySelector('img');
      if (img && !div.textContent.trim()) {
        div.className = 'cards-card-image';
        div.replaceChildren(createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]));
      } else if (div.textContent.trim()) {
        div.className = 'cards-card-body';
      } else {
        return; // image cell left empty by the author
      }
      li.append(div);
    });
    if (!li.children.length) return;
    if (block.classList.contains('event')) {
      li.querySelector('.cards-card-body > p:first-child')?.classList.add('cards-card-tag');
    }
    ul.append(li);
  });
  block.replaceChildren(ul);
}
