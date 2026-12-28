import { createOptimizedPicture } from '../../scripts/aem.js';

/* each row: name or logo image | optional description */
export default function decorate(block) {
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const [name, note] = row.children;
    if (!name) return;
    const li = document.createElement('li');
    const img = name.querySelector('img');
    if (img) {
      li.append(createOptimizedPicture(img.src, img.alt, false, [{ width: '400' }]));
    } else {
      const strong = document.createElement('strong');
      strong.textContent = name.textContent.trim();
      li.append(strong);
    }
    if (note && note.textContent.trim()) {
      const span = document.createElement('span');
      span.textContent = note.textContent.trim();
      li.append(span);
    }
    ul.append(li);
  });
  block.replaceChildren(ul);
}
