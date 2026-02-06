(function(){
    // ===== фиксируем высоту header в CSS переменную =====
    const header = document.querySelector('.site-header');
    const setHeaderH = () => {
        if(!header) return;
        const h = header.getBoundingClientRect().height;
        document.documentElement.style.setProperty('--header-h', `${Math.round(h)}px`);
    };
    window.addEventListener('resize', setHeaderH);
    setHeaderH();

    // ===== скрытие header при прокрутке вниз =====
    let lastY = window.scrollY;
    const threshold = 8;

    window.addEventListener('scroll', () => {
        if(!header) return;

        const y = window.scrollY;
        const diff = y - lastY;

        if (Math.abs(diff) < threshold) return;

        if (diff > 0 && y > 120) {
            // вниз
            header.classList.add('header--hidden');
        } else {
            // вверх
            header.classList.remove('header--hidden');
        }

        lastY = y;
    }, { passive: true });

    // ===== модалка =====
    const backdrop = document.getElementById('backdrop');
    const modalTitle = document.getElementById('modalTitle');
    const msgWrap = document.getElementById('msgWrap');
    const submitBtn = document.getElementById('submitBtn');
    const ok = document.getElementById('ok');
    const form = document.getElementById('form');
    const closeBtn = document.getElementById('modalClose');

    if (!backdrop || !modalTitle || !form) return;

    let lastFocus = null;

    function openModal(kind){
        lastFocus = document.activeElement;
        ok.style.display = 'none';
        submitBtn.disabled = false;
        form.reset();

        if(kind === 'call'){
            modalTitle.textContent = 'Заказать звонок';
            msgWrap.style.display = 'none';
            submitBtn.textContent = 'Заказать звонок';
        }else{
            modalTitle.textContent = 'Напишите нам';
            msgWrap.style.display = '';
            submitBtn.textContent = 'Отправить';
        }

        backdrop.style.display = 'flex';
        backdrop.setAttribute('aria-hidden','false');
        setTimeout(()=>document.getElementById('name')?.focus(), 0);
    }

    function closeModal(){
        backdrop.style.display = 'none';
        backdrop.setAttribute('aria-hidden','true');
        if(lastFocus) lastFocus.focus();
    }

    document.getElementById('btnCall')?.addEventListener('click', ()=>openModal('call'));
    document.getElementById('btnWrite')?.addEventListener('click', ()=>openModal('write'));
    closeBtn?.addEventListener('click', closeModal);

    backdrop.addEventListener('click', (e)=>{ if(e.target === backdrop) closeModal(); });
    document.addEventListener('keydown', (e)=>{ if(e.key === 'Escape' && backdrop.style.display === 'flex') closeModal(); });

    form.addEventListener('submit', (e)=>{
        e.preventDefault();
        submitBtn.disabled = true;
        ok.style.display = 'block';
    });
})();
