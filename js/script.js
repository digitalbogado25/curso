// Pega aquí la URL que copiaste de Google
const scriptURL = 'https://script.google.com/macros/s/AKfycbwP8kKpN-wh_bGQK68EtNzODrEQJhxJ-8c3iohF69roqx2pTkkjFvsQ3Mm_nZPj2e_X/exec';

const ctaBtn = document.getElementById('cta-button');
const backBtn = document.getElementById('back-btn');
const mainContent = document.getElementById('main-content');
const regForm = document.getElementById('registration-form');
const googleForm = document.getElementById('google-sheet-form');
const successMsg = document.getElementById('success-message');

// Lógica de navegación
ctaBtn.addEventListener('click', () => {
    mainContent.classList.add('hidden');
    regForm.classList.remove('hidden');
});

backBtn.addEventListener('click', () => {
    regForm.classList.add('hidden');
    mainContent.classList.remove('hidden');
});

// Envío de datos
googleForm.addEventListener('submit', e => {
    e.preventDefault();
    const submitBtn = googleForm.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.innerText = "Registrando...";

    fetch(scriptURL, { method: 'POST', body: new FormData(googleForm)})
        .then(response => {
            regForm.classList.add('hidden');
            successMsg.classList.remove('hidden');
        })
        .catch(error => {
            console.error('Error!', error.message);
            alert('Hubo un error al guardar los datos.');
            submitBtn.disabled = false;
            submitBtn.innerText = "Confirmar Registro 🚀";
        });
});