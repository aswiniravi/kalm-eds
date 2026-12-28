/* each row: label | value */
export default function decorate(block) {
  const dl = document.createElement('dl');
  [...block.children].forEach((row) => {
    const [label, value] = row.children;
    if (!label || !value) return;
    const item = document.createElement('div');
    const dt = document.createElement('dt');
    dt.textContent = label.textContent.trim();
    const dd = document.createElement('dd');
    dd.textContent = value.textContent.trim();
    item.append(dt, dd);
    dl.append(item);
  });
  block.replaceChildren(dl);
}
