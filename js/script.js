const themeToggle = document.querySelector('#theme-toggle');
const gespeichertesTheme = localStorage.getItem('theme');

console.log('Gespeichertes Theme:', gespeichertesTheme);

if (gespeichertesTheme === 'dark') {
    document.body.classList.add('dark');
    themeToggle.textContent = 'Hell';
}

themeToggle.addEventListener('click', function () {
    document.body.classList.toggle('dark');

    if (document.body.classList.contains('dark')) {
        themeToggle.textContent = 'Hell';
        localStorage.setItem('theme', 'dark');
    } else {
        themeToggle.textContent = 'Dunkel';
        localStorage.setItem('theme', 'light');
    }

    console.log('Theme gewechselt zu:', localStorage.getItem('theme'));
});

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