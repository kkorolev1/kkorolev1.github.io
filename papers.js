const paperDialog = document.querySelector('.paper-dialog');
const dialogContent = paperDialog.querySelector('.dialog-content');
let detailTrigger;

function openPaper(card) {
  detailTrigger = card.querySelector('.paper-title-button');
  const heading = document.createElement('h2');
  heading.id = 'paper-dialog-title';
  heading.textContent = detailTrigger.textContent;
  dialogContent.replaceChildren(heading);
  card.querySelectorAll('.publication-meta, .paper-actions').forEach(meta => {
    dialogContent.append(meta.cloneNode(true));
  });
  dialogContent.append(card.querySelector('.paper-content').content.cloneNode(true));
  dialogContent.querySelector('img').loading = 'eager';
  paperDialog.showModal();
}

if (typeof paperDialog.showModal === 'function') {
  document.querySelectorAll('.publication-list > li').forEach(card => {
    card.classList.add('has-details');
    card.addEventListener('click', event => {
      if (event.target.closest('a') || window.getSelection().toString()) return;
      openPaper(card);
    });
  });
}

paperDialog.querySelector('.dialog-close').addEventListener('click', () => paperDialog.close());
paperDialog.addEventListener('click', event => {
  const bounds = paperDialog.getBoundingClientRect();
  if (event.target === paperDialog &&
      (event.clientX < bounds.left || event.clientX > bounds.right ||
       event.clientY < bounds.top || event.clientY > bounds.bottom)) paperDialog.close();
});
paperDialog.addEventListener('close', () => {
  dialogContent.replaceChildren();
  detailTrigger?.focus();
});
