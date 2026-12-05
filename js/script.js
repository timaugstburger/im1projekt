const themeToggle = document.querySelector('#theme-toggle');

if (localStorage.getItem('theme') === 'dark') {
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
});