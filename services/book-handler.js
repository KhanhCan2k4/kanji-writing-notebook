class NotebookSpread {
    constructor(root, lesson, index) {
        this.root = root;
        this.lesson = lesson;
        this.index = index;
        this.leftPage = root.querySelector('.left-page');
        this.rightPage = root.querySelector('.right-page');
        this.notes = this.leftPage.querySelector('.lesson-notes');
        this.progress = this.rightPage.querySelector('.exercise-progress');
        this.entryCover = this.leftPage.querySelector('.entry-cover');
        this.guide = this.rightPage.querySelector('.trace-guide');
        this.canvas = this.rightPage.querySelector('.writing-canvas');
        this.ctx = this.canvas.getContext('2d', { desynchronized: true });
        this.clearButton = this.rightPage.querySelector('.clear');
        this.submitButton = this.rightPage.querySelector('.submit');

        this.currentExercise = 0;
        this.lessonComplete = false;
        this.isChecking = false;
        this.drawing = false;
        this.activePointerId = null;
        this.activeStroke = null;
        this.strokes = [];
        this.lastTap = null;
        this.suppressedPointerId = null;

        this.DOUBLE_TAP_WINDOW_MS = 360;
        this.DOUBLE_TAP_DISTANCE_PX = 38;
        this.TAP_MOVE_TOLERANCE_PX = 9;

        this.renderLessonHeader();
        this.renderProgress();
        this.updateHeaderCover();
        this.bindDrawingEvents();
        this.bindControls();
        this.bindHeaderCover();
        this.resizeCanvas();
    }

    fullSentence() { return `${this.lesson.before}${this.lesson.word}${this.lesson.after}`; }

    renderLessonHeader() {
        this.leftPage.querySelector('.word').textContent = this.lesson.word;
        this.leftPage.querySelector('.reading').textContent = this.lesson.reading;
        this.leftPage.querySelector('.meaning').textContent = this.lesson.meaning;
        this.leftPage.querySelector('.translation').textContent = this.lesson.translation;
        const sentence = this.leftPage.querySelector('.sentence');
        sentence.replaceChildren(
            document.createTextNode(this.lesson.before),
            Object.assign(document.createElement('span'), { className: 'focus', textContent: this.lesson.word }),
            document.createTextNode(this.lesson.after)
        );
    }

    renderProgress() {
        this.progress.replaceChildren();
        exercises.forEach((_, index) => {
            const dot = document.createElement('span');
            if (index < this.currentExercise || this.lessonComplete) dot.classList.add('done');
            if (index === this.currentExercise && !this.lessonComplete) dot.classList.add('current');
            this.progress.append(dot);
        });
        this.progress.setAttribute('aria-label', this.lessonComplete
            ? 'Đã hoàn thành 6 lượt luyện viết'
            : `Lượt ${this.currentExercise + 1} trên 6`);
    }

    updateHeaderCover() {
        const shouldConceal = exercises[this.currentExercise].concealHeader && !this.lessonComplete;
        this.entryCover.hidden = !shouldConceal;
        this.entryCover.classList.remove('is-revealed');
    }

    configureContext() {
        this.ctx.lineCap = 'round';
        this.ctx.lineJoin = 'round';
        this.ctx.strokeStyle = '#35413b';
        this.ctx.fillStyle = '#35413b';
    }

    canvasSize() {
        const rect = this.canvas.getBoundingClientRect();
        return { width: rect.width, height: rect.height };
    }

    updateTraceGuide() {
        const { width, height } = this.canvasSize();
        if (!width || !height) return;
        const exercise = exercises[this.currentExercise];
        const shouldShowGuide = exercise.showGuide !== false;
        this.guide.replaceChildren();

        const value = exercise.guide === 'word' ? this.lesson.word : this.fullSentence();
        const isWord = exercise.guide === 'word';
        const isDashed = exercise.style === 'dashed';
        const fontFamily = '"M PLUS Rounded 1c", "Hiragino Maru Gothic ProN", sans-serif';
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('font-family', fontFamily);
        text.setAttribute('font-weight', isWord ? '800' : '600');
        text.setAttribute('stroke-linejoin', 'round');

        let fontSize;
        if (isWord) {
            fontSize = Math.min(204, Math.max(132, width * 0.25));
            this.ctx.save();
            this.ctx.font = `800 ${fontSize}px ${fontFamily}`;
            const measured = this.ctx.measureText(value).width;
            const available = Math.max(80, width - 42);
            if (measured > available) fontSize *= available / measured;
            this.ctx.restore();
            text.textContent = value;
            text.setAttribute('x', String(width / 2));
            text.setAttribute('y', String(height / 2));
            text.setAttribute('text-anchor', 'middle');
            text.setAttribute('dominant-baseline', 'central');
            text.setAttribute('font-size', String(fontSize));
        } else {
            fontSize = Math.min(64, Math.max(44, width * 0.067));
            const available = Math.max(80, width - 48);
            this.ctx.save();
            this.ctx.font = `600 ${fontSize}px ${fontFamily}`;
            const lines = [];
            let line = '';
            for (const character of Array.from(value)) {
                const candidate = line + character;
                if (line && this.ctx.measureText(candidate).width > available) {
                    if (/^[、。，．！？）」』】］｝〕〉》]/u.test(character)) line += character;
                    else { lines.push(line); line = character; }
                } else line = candidate;
            }
            if (line) lines.push(line);
            this.ctx.restore();
            const lineHeight = fontSize * 1.36;
            // Sentence tracing prompts sit in the vertical middle of the writing page,
            // while remaining left-aligned like a line in a real notebook.
            const leftInset = Math.max(42, width * 0.065);
            const blockHeight = lines.length * lineHeight;
            const firstBaseline = Math.max(fontSize + 8, (height - blockHeight) / 2 + fontSize * 0.92);
            lines.forEach((lineText, index) => {
                const span = document.createElementNS('http://www.w3.org/2000/svg', 'tspan');
                span.textContent = lineText;
                span.setAttribute('x', String(leftInset));
                span.setAttribute('y', String(firstBaseline + index * lineHeight));
                text.append(span);
            });
            text.setAttribute('x', String(leftInset));
            text.setAttribute('font-size', String(fontSize));
            text.setAttribute('text-anchor', 'start');
        }

        if (isDashed) {
            text.setAttribute('fill', 'none');
            text.setAttribute('stroke', '#858982');
            text.setAttribute('stroke-width', isWord ? '3.4' : '2');
            text.setAttribute('stroke-dasharray', isWord ? '7 7' : '5 4');
            text.setAttribute('opacity', '.18');
        } else {
            text.setAttribute('fill', '#7c817a');
            text.setAttribute('opacity', '.21');
        }
        this.guide.setAttribute('viewBox', `0 0 ${width} ${height}`);
        this.guide.setAttribute('width', String(width));
        this.guide.setAttribute('height', String(height));
        this.guide.setAttribute('preserveAspectRatio', 'none');
        this.guide.append(text);
        this.guide.style.display = shouldShowGuide ? 'block' : 'none';
    }

    matchesGuide() {
        if (!this.strokes.some(stroke => stroke.points?.length)) return false;
        const referenceText = this.guide.querySelector('text');
        if (!referenceText) throw new Error('Không có mẫu để kiểm tra lượt luyện viết.');

        const { width, height } = this.canvasSize();
        if (!width || !height) throw new Error('Vùng viết chưa sẵn sàng để kiểm tra.');

        const sampleScale = Math.min(1, 320 / Math.max(width, height));
        const sampleWidth = Math.max(1, Math.round(width * sampleScale));
        const sampleHeight = Math.max(1, Math.round(height * sampleScale));
        const referenceCanvas = document.createElement('canvas');
        referenceCanvas.width = sampleWidth;
        referenceCanvas.height = sampleHeight;
        const referenceContext = referenceCanvas.getContext('2d', { willReadFrequently: true });
        if (!referenceContext) throw new Error('Không thể tạo vùng kiểm tra mẫu.');

        referenceContext.scale(sampleScale, sampleScale);
        referenceContext.fillStyle = '#000';
        referenceContext.font = `${referenceText.getAttribute('font-weight')} ${referenceText.getAttribute('font-size')}px ${referenceText.getAttribute('font-family')}`;
        const spans = [...referenceText.querySelectorAll('tspan')];
        if (spans.length) {
            for (const span of spans) {
                referenceContext.fillText(span.textContent, Number(span.getAttribute('x')), Number(span.getAttribute('y')));
            }
        } else {
            referenceContext.textAlign = referenceText.getAttribute('text-anchor') === 'middle' ? 'center' : 'left';
            referenceContext.textBaseline = referenceText.getAttribute('dominant-baseline') === 'central' ? 'middle' : 'alphabetic';
            referenceContext.fillText(
                referenceText.textContent,
                Number(referenceText.getAttribute('x')),
                Number(referenceText.getAttribute('y'))
            );
        }

        const writingCanvas = document.createElement('canvas');
        writingCanvas.width = sampleWidth;
        writingCanvas.height = sampleHeight;
        const writingContext = writingCanvas.getContext('2d', { willReadFrequently: true });
        if (!writingContext) throw new Error('Không thể tạo vùng kiểm tra nét viết.');
        writingContext.drawImage(this.canvas, 0, 0, sampleWidth, sampleHeight);

        const referencePixels = referenceContext.getImageData(0, 0, sampleWidth, sampleHeight).data;
        const writingPixels = writingContext.getImageData(0, 0, sampleWidth, sampleHeight).data;
        const pixelCount = sampleWidth * sampleHeight;
        const referenceMask = new Uint8Array(pixelCount);
        const writingMask = new Uint8Array(pixelCount);
        let referenceCount = 0;
        let writingCount = 0;

        for (let pixel = 0; pixel < pixelCount; pixel++) {
            if (referencePixels[pixel * 4 + 3] > 16) {
                referenceMask[pixel] = 1;
                referenceCount++;
            }
            if (writingPixels[pixel * 4 + 3] > 24) {
                writingMask[pixel] = 1;
                writingCount++;
            }
        }
        if (!referenceCount) throw new Error('Không thể dựng mẫu để kiểm tra lượt luyện viết.');
        if (!writingCount) return false;

        const radius = Math.max(1, Math.round(5 * sampleScale));
        const expandMask = mask => {
            const expanded = new Uint8Array(mask.length);
            for (let y = 0; y < sampleHeight; y++) {
                for (let x = 0; x < sampleWidth; x++) {
                    if (!mask[y * sampleWidth + x]) continue;
                    for (let dy = -radius; dy <= radius; dy++) {
                        const expandedY = y + dy;
                        if (expandedY < 0 || expandedY >= sampleHeight) continue;
                        for (let dx = -radius; dx <= radius; dx++) {
                            const expandedX = x + dx;
                            if (expandedX >= 0 && expandedX < sampleWidth) {
                                expanded[expandedY * sampleWidth + expandedX] = 1;
                            }
                        }
                    }
                }
            }
            return expanded;
        };

        const nearbyReference = expandMask(referenceMask);
        const nearbyWriting = expandMask(writingMask);
        let matchedReference = 0;
        let alignedWriting = 0;
        for (let pixel = 0; pixel < pixelCount; pixel++) {
            if (referenceMask[pixel] && nearbyWriting[pixel]) matchedReference++;
            if (writingMask[pixel] && nearbyReference[pixel]) alignedWriting++;
        }

        const referenceCoverage = matchedReference / referenceCount;
        const writingAlignment = alignedWriting / writingCount;
        return referenceCoverage >= 0.14 && writingAlignment >= 0.3;
    }

    drawDot(point, width, height) {
        this.ctx.beginPath();
        this.ctx.arc(point.x * width, point.y * height, (point.width * width) / 2, 0, Math.PI * 2);
        this.ctx.fill();
    }

    drawSegment(from, to, width, height) {
        this.ctx.beginPath();
        this.ctx.lineWidth = ((from.width + to.width) * width) / 2;
        this.ctx.moveTo(from.x * width, from.y * height);
        this.ctx.lineTo(to.x * width, to.y * height);
        this.ctx.stroke();
    }

    drawStoredStroke(stroke, width, height) {
        if (!stroke?.points?.length) return;
        this.drawDot(stroke.points[0], width, height);
        for (let i = 1; i < stroke.points.length; i++) this.drawSegment(stroke.points[i - 1], stroke.points[i], width, height);
    }

    redrawCanvas() {
        const { width, height } = this.canvasSize();
        this.ctx.clearRect(0, 0, width, height);
        for (const stroke of this.strokes) this.drawStoredStroke(stroke, width, height);
        if (this.activeStroke) this.drawStoredStroke(this.activeStroke, width, height);
    }

    resizeCanvas() {
        const rect = this.canvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return false;
        const dpr = Math.max(1, window.devicePixelRatio || 1);
        const pixelWidth = Math.round(rect.width * dpr);
        const pixelHeight = Math.round(rect.height * dpr);
        const sameBitmapSize = this.canvas.width === pixelWidth && this.canvas.height === pixelHeight;

        // Do not assign canvas.width/height when unchanged: doing so clears the
        // bitmap and was the source of the tiny flash after a page turn.
        this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        this.configureContext();
        if (!sameBitmapSize) {
            this.canvas.width = pixelWidth;
            this.canvas.height = pixelHeight;
            this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            this.configureContext();
            this.redrawCanvas();
        }
        this.updateTraceGuide();
        return !sameBitmapSize;
    }

    preload() {
        // Each spread is a persistent instance. Warm its layout, guide and
        // canvas before it is needed for a flip rather than rebuilding it mid-turn.
        this.leftPage.getBoundingClientRect();
        this.rightPage.getBoundingClientRect();
        this.resizeCanvas();
        this.root.dataset.preloaded = 'true';
    }

    getPoint(event) {
        const rect = this.canvas.getBoundingClientRect();
        const pressure = event.pointerType === 'pen' && event.pressure > 0 ? event.pressure : 0.45;
        const width = event.pointerType !== 'pen' ? 4.2 : Math.max(3.6, Math.min(8.3, 3.1 + pressure * 5.2));
        return { x: (event.clientX - rect.left) / rect.width, y: (event.clientY - rect.top) / rect.height, width: width / rect.width };
    }

    clearWriting() {
        this.drawing = false;
        this.activePointerId = null;
        this.activeStroke = null;
        this.lastTap = null;
        this.suppressedPointerId = null;
        this.strokes.length = 0;
        this.redrawCanvas();
    }

    bindDrawingEvents() {
        this.canvas.addEventListener('pointerdown', event => {
            if (this.isChecking) return;
            if (event.pointerType === 'mouse' && event.button !== 0) return;
            event.preventDefault();
            const now = performance.now();
            const isDoubleTap = this.lastTap &&
                now - this.lastTap.time <= this.DOUBLE_TAP_WINDOW_MS &&
                Math.hypot(event.clientX - this.lastTap.x, event.clientY - this.lastTap.y) <= this.DOUBLE_TAP_DISTANCE_PX;
            if (isDoubleTap) {
                const tapStrokeIndex = this.strokes.lastIndexOf(this.lastTap.stroke);
                if (tapStrokeIndex !== -1) this.strokes.splice(tapStrokeIndex, 1);
                this.lastTap = null;
                const didUndo = this.strokes.length > 0;
                if (didUndo) this.strokes.pop();
                this.redrawCanvas();
                showToast(didUndo ? 'Đã hoàn tác nét viết cuối cùng' : 'Chưa có nét nào để hoàn tác', didUndo ? 'success' : 'error');
                this.canvas.setPointerCapture(event.pointerId);
                this.suppressedPointerId = event.pointerId;
                return;
            }
            this.lastTap = null;
            this.canvas.setPointerCapture(event.pointerId);
            this.drawing = true;
            this.activePointerId = event.pointerId;
            const firstPoint = this.getPoint(event);
            this.activeStroke = { points: [firstPoint], startX: event.clientX, startY: event.clientY, startTime: now, moved: false };
            const size = this.canvasSize();
            this.drawDot(firstPoint, size.width, size.height);
        });

        this.canvas.addEventListener('pointermove', event => {
            if (!this.drawing || event.pointerId !== this.activePointerId || !this.activeStroke) return;
            event.preventDefault();
            if (Math.hypot(event.clientX - this.activeStroke.startX, event.clientY - this.activeStroke.startY) > this.TAP_MOVE_TOLERANCE_PX) this.activeStroke.moved = true;
            const nextPoint = this.getPoint(event);
            const previousPoint = this.activeStroke.points[this.activeStroke.points.length - 1];
            this.activeStroke.points.push(nextPoint);
            const size = this.canvasSize();
            this.drawSegment(previousPoint, nextPoint, size.width, size.height);
        });

        const finishStroke = event => {
            if (event && this.suppressedPointerId === event.pointerId) { this.suppressedPointerId = null; return; }
            if (event && this.activePointerId !== null && event.pointerId !== this.activePointerId) return;
            const completedStroke = this.activeStroke;
            if (completedStroke?.points?.length) {
                this.strokes.push(completedStroke);
                const duration = performance.now() - completedStroke.startTime;
                if (!completedStroke.moved && duration <= this.DOUBLE_TAP_WINDOW_MS) {
                    this.lastTap = { time: performance.now(), x: completedStroke.startX, y: completedStroke.startY, stroke: completedStroke };
                } else this.lastTap = null;
            }
            this.activeStroke = null;
            this.drawing = false;
            this.activePointerId = null;
        };
        this.canvas.addEventListener('pointerup', finishStroke);
        this.canvas.addEventListener('pointercancel', finishStroke);
        this.canvas.addEventListener('lostpointercapture', finishStroke);
    }

    bindControls() {
        this.clearButton.addEventListener('click', () => {
            if (this.isChecking) return;
            this.clearWriting();
            showToast('Đã xóa nét viết', 'success');
        });
        this.submitButton.addEventListener('click', () => {
            if (this.lessonComplete || this.isChecking) return;
            if (!this.strokes.some(stroke => stroke.points?.length)) {
                showToast('Hãy viết trước khi nộp bài.', 'error');
                return;
            }

            this.isChecking = true;
            this.submitButton.disabled = true;
            try {
                if (!this.matchesGuide()) {
                    showToast('Nét viết chưa khớp đủ với mẫu. Hãy thử lại.', 'error');
                    return;
                }

                if (this.currentExercise < exercises.length - 1) {
                    this.currentExercise += 1;
                    this.clearWriting();
                    this.renderProgress();
                    this.updateHeaderCover();
                    this.updateTraceGuide();
                    showToast('Độ khớp với mẫu đạt ngưỡng. Đang chuyển lượt tiếp theo.', 'success');
                } else {
                    this.lessonComplete = true;
                    this.renderProgress();
                    this.updateHeaderCover();
                    this.submitButton.style.opacity = '.55';
                    showToast('Độ khớp với mẫu đạt ngưỡng ở cả 6 lượt! 🌷', 'success');
                }
            } catch (error) {
                console.error('Không thể kiểm tra độ khớp nét viết với mẫu.', error);
                showToast('Không thể kiểm tra bài lúc này. Vui lòng thử lại.', 'error');
            } finally {
                this.isChecking = false;
                this.submitButton.disabled = this.lessonComplete;
            }
        });
    }

    bindHeaderCover() {
        const revealHeader = event => {
            event.preventDefault();
            this.entryCover.classList.add('is-revealed');
            try { this.entryCover.setPointerCapture(event.pointerId); } catch (_) { }
        };
        const concealHeader = () => this.entryCover.classList.remove('is-revealed');
        this.entryCover.addEventListener('pointerdown', revealHeader);
        this.entryCover.addEventListener('pointerup', concealHeader);
        this.entryCover.addEventListener('pointercancel', concealHeader);
        this.entryCover.addEventListener('lostpointercapture', concealHeader);
        this.entryCover.addEventListener('contextmenu', event => event.preventDefault());
    }

    onSpreadShown() { this.preload(); }
}

const spreadRoots = [...book.querySelectorAll('.spread')];
const spreadControllers = spreadRoots.map((root, index) => new NotebookSpread(root, lessons[index], index));
let turnInProgress = false;

// Keep the current spread and its immediate neighbours warm in memory.
// The demo data is local, so this prepares persistent DOM/Canvas instances;
// when a remote data source is added later, this is the single place to
// attach its promise/cache without changing the page-turn interaction.
const preloadedSpreadIndexes = new Set();

// All available demo spreads are instantiated before the first interaction.
// This ensures that the first turn never waits for content or canvas setup.
preloadNeighbours(activeSpreadIndex);

// Drag only the outer leaf. The writing surface and the opposite page remain stationary.
let edgeDrag = null;
book.addEventListener('pointerdown', event => {
    if (turnInProgress || event.target.closest('.clear, .submit, .entry-cover')) return;
    const rect = book.getBoundingClientRect();
    const localX = event.clientX - rect.left;
    const edgeWidth = Math.min(48, rect.width * .04);
    let direction = 0;
    if (localX >= rect.width - edgeWidth) direction = 1;
    else if (localX <= edgeWidth) direction = -1;
    if (!direction) return;
    if (getNextSpreadIndex(direction) < 0) return;

    event.preventDefault();
    event.stopPropagation();
    const state = beginPageFlip(direction);
    if (!state) return;
    edgeDrag = {
        pointerId: event.pointerId,
        direction,
        startX: event.clientX,
        rect,
        state,
        moved: false
    };
    try { book.setPointerCapture(event.pointerId); } catch (_) { }
}, true);

book.addEventListener('pointermove', event => {
    if (!edgeDrag || event.pointerId !== edgeDrag.pointerId) return;
    const dx = event.clientX - edgeDrag.startX;
    const distance = Math.max(0, Math.min(edgeDrag.rect.width / 2, -dx * edgeDrag.direction));
    const progress = distance / (edgeDrag.rect.width / 2);
    if (distance > 5) edgeDrag.moved = true;
    setPageFlipProgress(edgeDrag.state, progress);
});

const finishEdgeDrag = event => {
    if (!edgeDrag || (event && event.pointerId !== edgeDrag.pointerId)) return;
    const state = edgeDrag.state;
    const progress = state.progress;
    edgeDrag = null;
    const shouldTurn = progress >= .28;
    finishPageFlip(state, shouldTurn);
};
book.addEventListener('pointerup', finishEdgeDrag);
book.addEventListener('pointercancel', finishEdgeDrag);
book.addEventListener('lostpointercapture', finishEdgeDrag);

window.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') turnSpread(1);
    if (event.key === 'ArrowLeft') turnSpread(-1);
});

let resizeTimer;
window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
        // A resize/orientation change is the only time a preloaded instance
        // needs its canvas backing size and trace guide refreshed.
        [activeSpreadIndex - 1, activeSpreadIndex, activeSpreadIndex + 1]
            .forEach(index => preloadSpread(index, true));
    }, 120);
});

if (document.fonts?.ready) {
    document.fonts.ready.then(() => {
        spreadControllers.forEach(controller => controller.preload());
        preloadNeighbours(activeSpreadIndex);
    }).catch(() => { });
}