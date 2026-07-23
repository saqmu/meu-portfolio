const bubble = document.getElementById('interactive-bubble');
const themeBtn = document.getElementById('theme-toggle');
const html = document.documentElement;

// Interatividade da Bolha: Muda forma ao clicar/passar o mouse
bubble.addEventListener('mousedown', () => {
    bubble.style.borderRadius = "30% 70% 70% 30% / 30% 30% 70% 70%";
    bubble.style.transform = "scale(1.1)";
});

bubble.addEventListener('mouseup', () => {
    bubble.style.borderRadius = "50%";
    bubble.style.transform = "scale(1)";
});

// Troca de Tema (Modo Claro/Escuro)
themeBtn.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    if (currentTheme === 'dark') {
        html.setAttribute('data-theme', 'light');
    } else {
        html.setAttribute('data-theme', 'dark');
    }
});
