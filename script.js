function openTab(tabName) {
    const tabs = document.querySelectorAll('.tab-content');
    const buttons = document.querySelectorAll('.tab-button');

    // Esconde todas as abas
    tabs.forEach(tab => tab.style.display = 'none');

    // Remove classe ativa de todos os botões
    buttons.forEach(btn => btn.classList.remove('active'));

    // Mostra a aba selecionada
    document.getElementById(tabName).style.display = 'block';

    // Adiciona classe ativa no botão correspondente
    document.querySelector(`.tab-button[onclick="openTab('${tabName}')"]`).classList.add('active');
}

// Inicializa a aba "home" aberta ao carregar a página
document.addEventListener("DOMContentLoaded", () => {
    openTab('home');
});