document.addEventListener('DOMContentLoaded', () => {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const printBtn = document.getElementById('print-btn');
    const body = document.body;

    // ==========================================================================
    // CONTROLE DE TEMA (CLARO/ESCURO)
    // ==========================================================================
    
    // Função para definir o tema
    const setTheme = (theme) => {
        if (theme === 'dark') {
            body.classList.remove('light-theme');
            body.classList.add('dark-theme');
            localStorage.setItem('theme', 'dark');
        } else {
            body.classList.remove('dark-theme');
            body.classList.add('light-theme');
            localStorage.setItem('theme', 'light');
        }
    };

    // Detectar preferência anterior salva ou preferência do sistema operacional
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
        setTheme('dark');
    } else {
        setTheme('light');
    }

    // Evento de clique para alternar o tema
    themeToggleBtn.addEventListener('click', () => {
        if (body.classList.contains('dark-theme')) {
            setTheme('light');
        } else {
            setTheme('dark');
        }
    });

    // ==========================================================================
    // DISPARO DE IMPRESSÃO
    // ==========================================================================
    printBtn.addEventListener('click', () => {
        window.print();
    });
});
