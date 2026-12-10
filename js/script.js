// Dark Mode
const themeToggle = document.querySelector('#theme-toggle');
const gespeichertesTheme = localStorage.getItem('theme');

console.log('Gespeichertes Theme:', gespeichertesTheme);

if (gespeichertesTheme === 'dark') {
    document.body.dataset.theme = 'dark';
    themeToggle.textContent = 'Hell';
}

themeToggle.addEventListener('click', function () {
    if (document.body.dataset.theme === 'dark') {
        document.body.dataset.theme = 'light';
        themeToggle.textContent = 'Dunkel';
    } else {
        document.body.dataset.theme = 'dark';
        themeToggle.textContent = 'Hell';
    }

    localStorage.setItem('theme', document.body.dataset.theme);

    console.log('Theme gewechselt zu:', localStorage.getItem('theme'));
});

// Kontaktformular
const kontaktformular = document.querySelector('.kontaktformular');

if (kontaktformular) {
    kontaktformular.addEventListener('submit', function (event) {
        event.preventDefault();

        const name = kontaktformular.querySelector('#name').value;
        console.log('Formular abgeschickt von:', name);

        const sendenButton = kontaktformular.querySelector('.senden');
        sendenButton.textContent = 'Gesendet';
        sendenButton.classList.add('gesendet');
        sendenButton.disabled = true;

        kontaktformular.reset();
    });
}