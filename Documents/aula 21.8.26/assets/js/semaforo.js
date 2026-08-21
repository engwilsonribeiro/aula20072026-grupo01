const luzes = document.querySelectorAll('.luz');
    const botoes = {
        btnVermelho: 'vermelho',
        btnAmarelo: 'amarelo',
        btnVerde: 'verde'
    };
function limparLuzes() {
    luzes.forEach((luz) => {
        luz.classList.remove('vermelho-ativo', 'amarelo-ativo', 'verde-ativo');
    });
    }
function ativarLuz(cor) {
    limparLuzes();
    const luzSelecionada = document.getElementById(cor);
    if (luzSelecionada) {
        luzSelecionada.classList.add(`${cor}-ativo`);
    }
}
Object.entries(botoes).forEach(([id, cor]) => {
    const botao = document.getElementById(id);
    if (botao) {
        botao.addEventListener('click', () => ativarLuz(cor));
        }
});
const botaoApagar = document.getElementById('btnApagar');
if (botaoApagar) {
    botaoApagar.addEventListener('click', limparLuzer);
}