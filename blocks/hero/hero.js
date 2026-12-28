/* artwork shown until an author adds a picture to the block */
function defaultArt() {
  const img = document.createElement('img');
  img.src = `${window.hlx.codeBasePath}/images/ugv-lineup.svg`;
  img.alt = 'Illustration of five unmanned ground vehicles, from compact to full size';
  img.width = 1538;
  img.height = 382;
  img.loading = 'eager';
  return img;
}

export default function decorate(block) {
  const picture = block.querySelector('picture');
  const art = document.createElement('div');
  art.className = 'hero-art';

  const text = document.createElement('div');
  text.className = 'hero-text';

  if (picture) {
    const parent = picture.parentElement;
    art.append(picture);
    if (parent.tagName === 'P' && !parent.textContent.trim()) parent.remove();
  } else {
    art.append(defaultArt());
  }

  block.querySelectorAll(':scope > div > div').forEach((cell) => text.append(...cell.childNodes));
  block.replaceChildren(text, art);
}
