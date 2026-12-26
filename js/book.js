/**
 * APEX ARCHIVE — Row 5 Interactive 3D History Book
 * Sağ/sol ok tuşlarıyla gerçekçi 3D sayfa çevirme animasyonu.
 */

(function initHistoryBook() {
  const spread = document.getElementById('bookSpread');
  const flipper = document.getElementById('bookFlipper');
  const prevBtn = document.getElementById('bookPrevBtn');
  const nextBtn = document.getElementById('bookNextBtn');
  const dotsWrap = document.getElementById('bookDots');
  if (!spread || !flipper || !prevBtn || !nextBtn || typeof BOOK_CHAPTERS === 'undefined') return;

  const chapterEl = document.getElementById('bookChapterNum');
  const titleEl = document.getElementById('bookPageTitle');
  const textEl = document.getElementById('bookPageText');
  const learnMoreEl = document.getElementById('bookLearnMore');
  const imageEl = document.getElementById('bookPageImg');
  const captionEl = document.getElementById('bookFigureCaption');
  const pageNumEl = document.getElementById('bookPageNum');

  let currentPage = 0;
  let isAnimating = false;

  // Render pagination dots
  if (dotsWrap) {
    dotsWrap.innerHTML = BOOK_CHAPTERS.map((_, i) => `
      <button type="button" class="book-dot ${i === 0 ? 'active' : ''}" data-page="${i}" aria-label="Bölüm ${i + 1}"></button>
    `).join('');
  }

  function applyContent(index) {
    const ch = BOOK_CHAPTERS[index];
    chapterEl.textContent = ch.chapter;
    titleEl.textContent = ch.title;
    textEl.textContent = ch.text;
    learnMoreEl.href = `${resolvePage('html/detay.html')}?id=${ch.vehicleId}`;
    imageEl.src = resolveAsset(ch.image);
    imageEl.alt = ch.title;
    captionEl.textContent = ch.caption;
    pageNumEl.textContent = ch.pageNum;

    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === BOOK_CHAPTERS.length - 1;

    if (dotsWrap) {
      dotsWrap.querySelectorAll('.book-dot').forEach((d, i) => {
        d.classList.toggle('active', i === index);
      });
    }
  }

  function turnToPage(targetIndex, direction) {
    if (isAnimating) return;
    if (targetIndex < 0 || targetIndex >= BOOK_CHAPTERS.length || targetIndex === currentPage) return;

    isAnimating = true;
    const dir = direction || (targetIndex > currentPage ? 'next' : 'prev');

    // Reset animation classes cleanly
    flipper.classList.remove('flip-next', 'flip-prev');
    spread.classList.remove('turning');
    void flipper.offsetWidth; // trigger reflow

    flipper.classList.add(dir === 'next' ? 'flip-next' : 'flip-prev');
    spread.classList.add('turning');

    setTimeout(() => {
      currentPage = targetIndex;
      applyContent(currentPage);
    }, 260);

    setTimeout(() => {
      flipper.classList.remove('flip-next', 'flip-prev');
      spread.classList.remove('turning');
      isAnimating = false;
    }, 750);
  }

  prevBtn.addEventListener('click', () => turnToPage(currentPage - 1, 'prev'));
  nextBtn.addEventListener('click', () => turnToPage(currentPage + 1, 'next'));

  if (dotsWrap) {
    dotsWrap.querySelectorAll('.book-dot').forEach((dot) => {
      dot.addEventListener('click', () => {
        turnToPage(Number(dot.dataset.page));
      });
    });
  }

  // Initial load
  applyContent(0);
})();
