/* each row: :icon: | label */
export default function decorate(block) {
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const [iconCell, label] = row.children;
    const text = (label || iconCell)?.textContent.trim();
    if (!text) return;
    const li = document.createElement('li');
    const icon = row.querySelector('.icon');
    if (icon) li.append(icon);
    const span = document.createElement('span');
    span.className = 'icon-grid-label';
    span.textContent = text;
    li.append(span);
    ul.append(li);
  });
  block.replaceChildren(ul);
}
