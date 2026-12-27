
const examples = {
    wedding: 'Organizez o nunta in iunie anul viitor, in Brasov, pentru aproximativ 120 de invitati. Bugetul maxim este de 20.000 EUR. Ne dorim o locatie in aer liber, decoratiuni simple si muzica interpretata pe scena.',
    birthday: 'Pregatesc o aniversare de 30 de ani in septembrie anul viitor, in Timisoara, pentru 40 de persoane. Avem un buget de 3.000 EUR. Mi-ar placea o terasa, un bufet si o atmosfera relaxata.'
};

const form = document.querySelector('#event-form');
const description = document.querySelector('#event-description');
const characterCount = document.querySelector('#character-count');
const error = document.querySelector('#form-error');
const dialog = document.querySelector('#review-dialog');
const reviewText = document.querySelector('#review-text');
const undoButton = document.querySelector('#undo-button');
const saveButton = document.querySelector('#save-event');
const saveStatus = document.querySelector('#save-status');
let savedEvent = null;
let saving = false;
let previousDescription = null;

function updateField() {
    characterCount.textContent = `${description.value.length.toLocaleString('ro-RO')} / 3.000`;
    error.textContent = '';
    description.removeAttribute('aria-invalid');
}

description.addEventListener('input', updateField);

document.querySelectorAll('[data-example]').forEach((button) => {
    button.addEventListener('click', () => {
        previousDescription = description.value;
        description.value = examples[button.dataset.example];
        undoButton.hidden = false;
        updateField();
        description.focus();
    });
});

undoButton.addEventListener('click', () => {
    if (previousDescription !== null) description.value = previousDescription;
    previousDescription = null;
    undoButton.hidden = true;
    updateField();
    description.focus();
});

form.addEventListener('submit', (event) => {
    event.preventDefault();
    const text = description.value.trim();
    if (!text) {
        error.textContent = 'Scrie cateva cuvinte despre eveniment sau incearca unul dintre exemple.';
        description.setAttribute('aria-invalid', 'true');
        description.focus();
        return;
    }
    // textContent afiseaza mesajul ca text, fara a interpreta HTML introdus de utilizator.
    reviewText.textContent = text;
    const alreadySaved = savedEvent?.description === text;
    saveButton.disabled = saving || alreadySaved;
    saveStatus.textContent = alreadySaved ? 'Evenimentul a fost salvat.' : '';
    dialog.showModal();
});

document.querySelector('#close-dialog').addEventListener('click', () => { if (!saving) dialog.close(); });
document.querySelector('#edit-description').addEventListener('click', () => {
    if (saving) return;
    dialog.close();
    description.focus();
});

dialog.addEventListener('click', (event) => {
    if (saving || event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
});

saveButton.addEventListener('click', async () => {
    if (saving || saveButton.disabled) return;
    const text = reviewText.textContent;
    saving = true;
    saveButton.disabled = true;
    saveStatus.textContent = 'Se interpreteaza descrierea si se salveaza evenimentul…';
    try {
        const response = await fetch('/api/events', {
            method: 'POST',
            body: new URLSearchParams({ description: text })
        });
        if (!response.ok) {
            const problem = await response.json().catch(() => ({}));
            saveStatus.textContent = problem.message?.normalize('NFD').replace(/[\u0300-\u036f]/g, '') || `Salvarea a esuat (HTTP ${response.status}).`;
            return;
        }
        const event = await response.json();
        savedEvent = { id: event.id, description: text };
        saveStatus.textContent = 'Evenimentul a fost salvat.';
    } catch {
        saveStatus.textContent = 'Salvarea nu a putut fi confirmata. Verifica conexiunea inainte de a reincerca.';
    } finally {
        saving = false;
        saveButton.disabled = savedEvent?.description === reviewText.textContent;
    }
});

dialog.addEventListener('cancel', (event) => {
    if (saving) event.preventDefault();
});

updateField();
