// =====================================================
// main.js — دليل فعاليات الجامعة الافتراضية السورية
// =====================================================


// ============================================================
// 1. فلترة الفعاليات (events.html)
// ============================================================
function initFilter() {
    var filterForm = document.getElementById('filter-form');
    if (!filterForm) return;

    var eventCols   = document.querySelectorAll('.event-col');
    var noResultMsg = document.getElementById('no-results-msg');

    // قراءة التصنيف من الرابط عند الفتح من زر تصنيف في الرئيسية
    var search = window.location.search;
    var cat = '';
    if (search.indexOf('cat=') !== -1) {
        cat = search.split('cat=')[1];
        cat = cat.split('&')[0];
    }
    if (cat !== '' && cat !== 'all') {
        var catSelect = document.getElementById('filter-category');
        if (catSelect) {
            catSelect.value = cat;
            applyFilter();
        }
    }

    // تفعيل زر التصفية
    filterForm.addEventListener('submit', function (e) {
        e.preventDefault();
        applyFilter();
    });

    // تفعيل زر إعادة التعيين
    filterForm.addEventListener('reset', function () {
        setTimeout(function () {
            eventCols.forEach(function (col) { col.style.display = ''; });
            if (noResultMsg) noResultMsg.style.display = 'none';
        }, 0);
    });

    function applyFilter() {
        var selCat  = document.getElementById('filter-category').value;
        var selDate = document.getElementById('filter-date').value;
        var selLoc  = document.getElementById('filter-location').value.trim().toLowerCase();

        var visible = 0;

        eventCols.forEach(function (col) {
            var cat  = col.getAttribute('data-category') || '';
            var date = col.getAttribute('data-date')     || '';
            var loc  = (col.getAttribute('data-location') || '').toLowerCase();

            var matchCat  = (selCat  === 'all' || selCat  === '' || cat  === selCat);
            var matchDate = (selDate === ''     || date    === selDate);
            var matchLoc  = (selLoc  === ''     || loc.indexOf(selLoc) !== -1);

            if (matchCat && matchDate && matchLoc) {
                col.style.display = '';
                visible++;
            } else {
                col.style.display = 'none';
            }
        });

        if (noResultMsg) {
            noResultMsg.style.display = (visible === 0) ? 'block' : 'none';
        }
    }
}


// ============================================================
// 2. التحقق من نموذج اتصل بنا (contact.html)
// ============================================================
function initContactForm() {
    var form = document.getElementById('contact-form-el');
    if (!form) return;

    var alertDiv  = document.getElementById('form-alert');
    var alertText = document.getElementById('alert-text');

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        var name    = document.getElementById('user-name').value.trim();
        var email   = document.getElementById('user-email').value.trim();
        var message = document.getElementById('user-message').value.trim();

        if (name === '' || email === '' || message === '') {
            showFormAlert('يرجى تعبئة جميع الحقول المطلوبة.', 'danger');
            return;
        }

        if (name.length < 3) {
            showFormAlert('الاسم يجب أن يكون 3 أحرف على الأقل.', 'danger');
            return;
        }

        // التحقق من صيغة البريد الإلكتروني
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showFormAlert('يرجى إدخال بريد إلكتروني صحيح: example@domain.com', 'danger');
            return;
        }

        if (message.length < 10) {
            showFormAlert('الرسالة قصيرة جداً، يرجى كتابة 10 أحرف على الأقل.', 'danger');
            return;
        }

        showFormAlert('تم إرسال رسالتك بنجاح! سنتواصل معك في أقرب وقت.', 'success');
        form.reset();
    });

    function showFormAlert(text, type) {
        alertDiv.style.display      = 'block';
        alertText.textContent       = text;
        alertDiv.style.background   = (type === 'success') ? '#d4edda' : '#f8d7da';
        alertDiv.style.color        = (type === 'success') ? '#155724' : '#721c24';
        alertDiv.style.border       = (type === 'success') ? '1px solid #c3e6cb' : '1px solid #f5c6cb';
        alertDiv.style.borderRadius = '8px';
        alertDiv.style.padding      = '12px 16px';

        // إخفاء الرسالة تلقائياً بعد 5 ثوانٍ
        setTimeout(function () {
            alertDiv.style.display = 'none';
        }, 5000);
    }
}


// ============================================================
// 3. Dark Mode (Bonus)
// ============================================================
function initDarkMode() {
    var btn      = document.getElementById('dark-mode-btn');
    var htmlRoot = document.getElementById('html-root');
    if (!btn || !htmlRoot) return;

    // تطبيق التفضيل المحفوظ عند تحميل الصفحة
    if (localStorage.getItem('darkMode') === 'true') {
        htmlRoot.classList.add('dark-mode');
        btn.textContent = '☀️';
    }

    btn.addEventListener('click', function () {
        if (htmlRoot.classList.contains('dark-mode')) {
            htmlRoot.classList.remove('dark-mode');
            btn.textContent = '🌙';
            localStorage.setItem('darkMode', 'false');
        } else {
            htmlRoot.classList.add('dark-mode');
            btn.textContent = '☀️';
            localStorage.setItem('darkMode', 'true');
        }
    });
}


// ============================================================
// 4. Scroll-to-top (Bonus)
// ============================================================
function initScrollTop() {
    var btn = document.getElementById('scroll-top-btn');
    if (!btn) return;

    // إظهار الزر عند التمرير لأسفل
    window.addEventListener('scroll', function () {
        btn.style.display = (window.scrollY > 300) ? 'block' : 'none';
    });

    btn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}


// ============================================================
// 5. أزرار التصنيف السريع (index.html)
// ============================================================
function initCategoryButtons() {
    var catBtns = document.querySelectorAll('.cat-btn');
    catBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            localStorage.setItem('selectedCategory', btn.getAttribute('data-cat') || 'all');
        });
    });
}


// ============================================================
// 6. أضف للتقويم + شارك (event.html)
// ============================================================
function addToCalendar(eventName, date) {
    var dateFormatted = date.replace(/-/g, '');
    var url = 'https://calendar.google.com/calendar/render?action=TEMPLATE'
            + '&text='    + eventName
            + '&dates='   + dateFormatted + '/' + dateFormatted
            + '&details=' + 'فعالية من دليل SVU';
    window.open(url, '_blank');
}

function shareEvent(eventName) {
    var url = window.location.href;
    prompt('انسخ الرابط لمشاركة فعالية: ' + eventName, url);
}


// ============================================================
// 7. Image Modal — تكبير الصور عند النقر عليها
// ============================================================
function initImageModal() {
    // إنشاء هيكل النافذة وإضافته للصفحة
    var modalDiv = document.createElement('div');
    modalDiv.id        = 'myImageModal';
    modalDiv.className = 'custom-image-modal';
    modalDiv.innerHTML = '<span class="close-modal-btn">&times;</span>'
                       + '<img class="custom-modal-content" id="enlargedImg">';
    document.body.appendChild(modalDiv);

    var modal    = document.getElementById('myImageModal');
    var modalImg = document.getElementById('enlargedImg');

    // إضافة حدث النقر لكل صورة في الصفحة
    var images = document.querySelectorAll('img');
    images.forEach(function (img) {
        img.style.cursor = 'pointer';
        img.onclick = function () {
            modal.style.display = 'block';
            modalImg.src        = this.src;
        };
    });

    // إغلاق النافذة بالنقر على X
    var closeBtn = document.getElementsByClassName('close-modal-btn')[0];
    closeBtn.onclick = function () {
        modal.style.display = 'none';
    };

    // إغلاق النافذة بالنقر خارج الصورة
    modal.onclick = function (e) {
        if (e.target !== modalImg) {
            modal.style.display = 'none';
        }
    };
}


// ============================================================
// تشغيل كل الدوال عند اكتمال تحميل الصفحة
// ============================================================
document.addEventListener('DOMContentLoaded', function () {
    initFilter();
    initContactForm();
    initDarkMode();
    initScrollTop();
    initCategoryButtons();
    initImageModal();
});
