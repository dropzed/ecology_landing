// smooth anchors
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
        const id = a.getAttribute('href');
        const el = document.querySelector(id);
        if (!el) return;
        e.preventDefault();
        el.scrollIntoView({behavior: 'smooth', block: 'start'});
        history.pushState(null, '', id);
    });
});

const backdrop = document.getElementById('backdrop');
const modalTitle = document.getElementById('modalTitle');
const msgWrap = document.getElementById('msgWrap');
const submitBtn = document.getElementById('submitBtn');
const ok = document.getElementById('ok');
const form = document.getElementById('form');

let lastFocus = null;

function openModal(kind) {
    lastFocus = document.activeElement;
    ok.style.display = 'none';
    submitBtn.disabled = false;
    form.reset();

    if (kind === 'call') {
        modalTitle.textContent = 'Заказать звонок';
        msgWrap.style.display = 'none';
        submitBtn.textContent = 'Заказать звонок';
    } else {
        modalTitle.textContent = 'Напишите нам';
        msgWrap.style.display = '';
        submitBtn.textContent = 'Отправить';
    }

    backdrop.style.display = 'flex';
    backdrop.setAttribute('aria-hidden', 'false');
    setTimeout(() => document.getElementById('name').focus(), 0);
}

function closeModal() {
    backdrop.style.display = 'none';
    backdrop.setAttribute('aria-hidden', 'true');
    if (lastFocus) lastFocus.focus();
}

document.getElementById('btnCall').addEventListener('click', () => openModal('call'));
document.getElementById('btnWrite').addEventListener('click', () => openModal('write'));
document.getElementById('modalClose').addEventListener('click', closeModal);
backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop.style.display === 'flex') closeModal();
});

// fake submit
form.addEventListener('submit', (e) => {
    e.preventDefault();
    submitBtn.disabled = true;
    ok.style.display = 'block';
});
