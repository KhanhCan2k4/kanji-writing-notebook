function preloadSpread(index, force = false) {
    if (index < 0 || index >= spreadControllers.length) return;
    if (preloadedSpreadIndexes.has(index) && !force) return;
    spreadControllers[index].preload();
    preloadedSpreadIndexes.add(index);
}

function preloadNeighbours(centerIndex) {
    localStorage.setItem(CANVAS_KEY, centerIndex);
    [centerIndex - 1, centerIndex, centerIndex + 1].forEach((i) => preloadSpread(i, true));
}

function scheduleNeighbourPreload(centerIndex) {
    const run = () => preloadNeighbours(centerIndex);
    if ('requestIdleCallback' in window) window.requestIdleCallback(run, { timeout: 180 });
    else window.setTimeout(run, 48);
}

function prepareSpread(index) {
    // Activate an already-instantiated spread without rebuilding its content.
    // Keep this function synchronous so the browser cannot paint an old spread
    // between removing the turning leaf and revealing its preloaded destination.
    spreadRoots.forEach((spread, spreadIndex) => {
        spread.classList.remove('is-active', 'is-under', 'is-hidden', 'is-dragging', 'is-turning');
        spread.style.zIndex = '';
        spread.style.transform = '';
        spread.style.filter = '';
        spread.querySelectorAll('.page').forEach(page => { page.style.visibility = ''; });
        spread.setAttribute('aria-hidden', spreadIndex === index ? 'false' : 'true');
        if (spreadIndex === index) spread.classList.add('is-active');
        else spread.classList.add('is-hidden');
    });
    // Intentionally do not call preload()/resizeCanvas() here. The destination
    // Canvas, guide, header and exercise state already live in its persistent
    // NotebookSpread instance and must be shown exactly as they were prepared.
}

function getNextSpreadIndex(direction) {
    const index = activeSpreadIndex + direction;
    return index < 0 || index >= spreadRoots.length ? -1 : index;
}

function clonePageFace(sourcePage) {
    const clone = sourcePage.cloneNode(true);
    clone.style.visibility = 'visible';
    clone.querySelectorAll('.page-actions, .right-topline, .entry-cover, .page-corner').forEach(el => el.remove());
    const originalCanvas = sourcePage.querySelector('.writing-canvas');
    const clonedCanvas = clone.querySelector('.writing-canvas');
    if (originalCanvas && clonedCanvas) {
        // Copy the current bitmap synchronously. Using a data-URL <img> here
        // requires a separate image decode and can make the turning leaf pop
        // from a blank/old state to the final state while it is moving.
        clonedCanvas.width = originalCanvas.width;
        clonedCanvas.height = originalCanvas.height;
        clonedCanvas.classList.add('writing-canvas-snapshot');
        clonedCanvas.setAttribute('aria-hidden', 'true');
        const snapshotContext = clonedCanvas.getContext('2d');
        try { snapshotContext.drawImage(originalCanvas, 0, 0); } catch (_) { /* keep an empty but stable snapshot */ }
    }
    return clone;
}

function beginPageFlip(direction) {
    if (turnInProgress) return null;
    const nextIndex = getNextSpreadIndex(direction);
    if (nextIndex < 0) return null;

    // The destination instance is prepared before a leaf snapshot is taken.
    // No lesson content is fetched or recreated during the visible animation.
    preloadSpread(nextIndex);
    const outgoing = spreadRoots[activeSpreadIndex];
    const incoming = spreadRoots[nextIndex];
    const outgoingPage = outgoing.querySelector(direction > 0 ? '.right-page' : '.left-page');
    const incomingPage = incoming.querySelector(direction > 0 ? '.left-page' : '.right-page');

    incoming.classList.remove('is-hidden');
    incoming.classList.add('is-under');
    incoming.setAttribute('aria-hidden', 'false');
    incoming.style.zIndex = '1';
    // The page behind the turning leaf is visible; the other half is revealed by the leaf's back.
    incoming.querySelector(direction > 0 ? '.left-page' : '.right-page').style.visibility = 'hidden';
    outgoing.style.zIndex = '3';

    const overlay = document.createElement('div');
    overlay.className = `page-flip-overlay ${direction > 0 ? 'next' : 'prev'}`;
    overlay.dataset.direction = direction > 0 ? 'next' : 'prev';
    const sheet = document.createElement('div');
    sheet.className = 'page-flip-sheet';
    const front = document.createElement('div');
    front.className = 'flip-face front';
    const frontPage = clonePageFace(outgoingPage);
    front.append(frontPage);
    const back = document.createElement('div');
    back.className = 'flip-face back';
    const backPage = clonePageFace(incomingPage);
    back.append(backPage);
    sheet.append(front, back);
    overlay.append(sheet);
    book.append(overlay);

    turnInProgress = true;
    return { direction, nextIndex, outgoing, incoming, overlay, sheet, frontPage, backPage, progress: 0 };
}

function setPageFlipProgress(state, progress) {
    if (!state) return;
    const bounded = Math.max(0, Math.min(1, progress));
    state.progress = bounded;
    const angle = bounded * 180 * (state.direction > 0 ? -1 : 1);
    state.sheet.style.transform = `rotateY(${angle}deg)`;
    state.sheet.style.filter = `drop-shadow(${(1 - bounded) * (state.direction > 0 ? -7 : 7)}px 2px ${5 + bounded * 8}px rgba(54,46,34,${.12 + bounded * .08}))`;
    state.overlay.style.setProperty('--fold-shadow', String(Math.sin(bounded * Math.PI) * .82));
    // The text, sample strokes and controls on the moving leaf fade with its
    // rotation. At 100% turn the sheet is still visible, but its content is not.
    setFlipSnapshotOpacity(state, 1 - bounded, 'none');
}

function setPageContentOpacity(page, opacity, transition = 'none') {
    if (!page) return;
    // Only the ink/UI layer fades. The paper texture, ruled lines, page edge,
    // spine and page curl remain fully visible throughout the interaction.
    [...page.children].forEach(child => {
        child.style.transition = transition;
        child.style.opacity = String(opacity);
    });
}

function clearPageContentOpacity(page) {
    if (!page) return;
    [...page.children].forEach(child => {
        child.style.removeProperty('transition');
        child.style.removeProperty('opacity');
    });
}

function fadeInExposedPage(page) {
    if (!page) return;
    setPageContentOpacity(page, 0, 'none');
    // Establish the transparent state before revealing the destination page.
    void page.offsetWidth;
    requestAnimationFrame(() => {
        setPageContentOpacity(page, 1, 'opacity .24s ease-out');
        window.setTimeout(() => clearPageContentOpacity(page), 290);
    });
}

function setFlipSnapshotOpacity(state, opacity, transition = 'none') {
    setPageContentOpacity(state.frontPage, opacity, transition);
    setPageContentOpacity(state.backPage, opacity, transition);
}

function finishPageFlip(state, shouldTurn) {
    if (!state) return;
    const finalAngle = shouldTurn ? 180 : 0;
    const signedAngle = finalAngle * (state.direction > 0 ? -1 : 1);
    state.sheet.style.transition = 'transform .48s cubic-bezier(.66,0,.24,1), filter .48s ease';
    state.overlay.style.transition = 'opacity .48s ease';
    // Fade only the printed/written content on the moving leaf as it turns.
    // The paper itself and the stationary page remain visible and unchanged.
    setFlipSnapshotOpacity(state, shouldTurn ? 0 : 1, 'opacity .24s ease-out');
    state.sheet.style.transform = `rotateY(${signedAngle}deg)`;
    state.sheet.style.filter = shouldTurn
        ? 'drop-shadow(0 1px 2px rgba(54,46,34,.05))'
        : 'drop-shadow(0 2px 3px rgba(60,52,40,.10))';
    state.overlay.style.setProperty('--fold-shadow', '0');

    let committed = false;
    const commit = () => {
        if (committed) return;
        committed = true;
        if (shouldTurn) {
            book.classList.add('is-interaction-locked');
            // The reverse side of the turning leaf becomes this page in the new
            // spread. Hide its content before removing the leaf overlay, then
            // reveal it smoothly. The opposite, stationary page does not blink.
            const exposedPage = state.direction > 0
                ? state.incoming.querySelector('.left-page')
                : state.incoming.querySelector('.right-page');
            setPageContentOpacity(exposedPage, 0, 'none');
            activeSpreadIndex = state.nextIndex;
            prepareSpread(activeSpreadIndex);
            state.overlay.remove();
            fadeInExposedPage(exposedPage);
            window.setTimeout(() => {
                book.classList.remove('is-interaction-locked');
                turnInProgress = false;
                scheduleNeighbourPreload(activeSpreadIndex);
            }, 300);
        } else {
            state.incoming.querySelectorAll('.page').forEach(page => { page.style.visibility = ''; });
            state.incoming.classList.remove('is-under');
            state.incoming.classList.add('is-hidden');
            state.incoming.style.zIndex = '';
            state.incoming.setAttribute('aria-hidden', 'true');
            state.outgoing.style.zIndex = '';
            state.overlay.remove();
            turnInProgress = false;
        }
    };

    const targetProgress = shouldTurn ? 1 : 0;
    const alreadyAtTarget = Math.abs(state.progress - targetProgress) < 0.002;
    if (alreadyAtTarget) {
        requestAnimationFrame(commit);
        return;
    }
    const onTransitionEnd = event => {
        if (event.target === state.sheet && event.propertyName === 'transform') {
            state.sheet.removeEventListener('transitionend', onTransitionEnd);
            requestAnimationFrame(commit);
        }
    };
    state.sheet.addEventListener('transitionend', onTransitionEnd);
    // Fallback for reduced-motion settings or browsers that omit transitionend.
    window.setTimeout(() => requestAnimationFrame(commit), 540);
}

function turnSpread(direction) {
    if (turnInProgress) return;
    if (getNextSpreadIndex(direction) < 0) {
        showToast(direction > 0 ? 'Đây là trang cuối của demo' : 'Đây là trang đầu của demo', 'error');
        return;
    }
    const state = beginPageFlip(direction);
    if (!state) return;
    // Keyboard navigation uses the same preloaded destination and the same
    // atomic spread swap as a completed edge drag.
    finishPageFlip(state, true);
}
