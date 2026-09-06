/* Project cards open a one-page comic in a modal.
   Panel markup lives in a <template> inside each card, so the comics are
   edited in index.html — this file only moves them into the dialog. */
(function () {
  var modal = document.getElementById('comic-modal');
  if (!modal || typeof modal.showModal !== 'function') return;

  var stage = modal.querySelector('.comic-stage');
  var closeBtn = modal.querySelector('.comic-close');

  function openComic(trigger) {
    var source = document.getElementById(trigger.dataset.comic);
    if (!source) return;

    stage.replaceChildren(source.content.cloneNode(true));
    modal.setAttribute('aria-label', trigger.dataset.title + ' — comic page');
    modal.showModal();
    stage.scrollTop = 0;
    document.body.classList.add('modal-open');
  }

  document.querySelectorAll('.card-trigger').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      openComic(trigger);
    });
  });

  closeBtn.addEventListener('click', function () {
    modal.close();
  });

  // Clicking the backdrop lands on the dialog itself (it has no padding)
  modal.addEventListener('click', function (event) {
    if (event.target === modal) modal.close();
  });

  // Esc is handled natively; just clean up after any close
  modal.addEventListener('close', function () {
    stage.replaceChildren();
    document.body.classList.remove('modal-open');
  });
})();
