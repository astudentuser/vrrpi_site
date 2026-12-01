const citation = document.querySelector('#citation-text code').textContent;
document.querySelector('#copy-citation').addEventListener('click', async (event) => {
  const button = event.currentTarget;
  try {
    await navigator.clipboard.writeText(citation);
    button.textContent = 'Copied';
    window.setTimeout(() => { button.textContent = 'Copy BibTeX'; }, 1800);
  } catch {
    button.textContent = 'Select BibTeX below';
  }
});
