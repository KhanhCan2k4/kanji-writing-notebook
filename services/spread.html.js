const SPREAD = `
<article class="page left-page" aria-label="Nội dung từ vựng 通勤">
    <div class="topline">
        <span class="folio">01</span>
    </div>
    <section class="lesson-notes">
        <div class="wordline">
            <span class="word"></span>
            <span class="reading"></span>
        </div>
        <div class="meaning"></div>
        <div class="sentence"></div>
        <div class="translation"></div>
        <button class="entry-cover" type="button" aria-label="Nhấn giữ để xem phần gợi ý" hidden></button>
    </section>
</article>
<article class="page right-page" aria-label="Vùng luyện viết 通勤">
    <div class="writing-surface">
        <svg class="trace-guide" aria-hidden="true"></svg>
        <canvas class="writing-canvas" aria-label="Vùng viết Kanji bằng Apple Pencil"></canvas>
    </div>
    <div class="right-topline">
        <div class="exercise-progress" aria-label="Tiến độ 6 lượt luyện viết"></div>
        <span class="right-folio">02</span>
    </div>
    <div class="page-actions" aria-label="Công cụ viết">
        <button class="action-button clear" type="button" aria-label="Xóa toàn bộ nét viết" title="Clear">
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 7h16" />
                <path d="M10 11v6M14 11v6" />
                <path d="M6 7l1 13h10l1-13" />
                <path d="M9 7V4h6v3" />
            </svg>
        </button>
        <button class="action-button submit" type="button" aria-label="Nộp bài, kiểm tra độ khớp hình học với mẫu" title="Kiểm tra độ khớp với mẫu">
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m5 12.5 4.2 4.2L19.5 6.5" />
                <path d="M12 2.8a9.2 9.2 0 1 0 9.2 9.2" />
            </svg>
        </button>
    </div>
</article>
`