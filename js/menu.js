/**
 * js/menu.js
 * Gerencia a tela inicial, navegação do menu e modais do jogo.
 */

const Menu = {
  init() {
    this.carregarNotasAtualizacao();
  },

  novoJogo() {
    const telaMenu = document.getElementById('tela-menu');
    const telaCriacao = document.getElementById('tela-criacao');

    if (telaMenu) telaMenu.style.display = 'none';
    if (telaCriacao) {
      telaCriacao.style.display = 'flex';
      Criacao.povoarSelects();
    }
  },

  voltarMenu() {
    const telaMenu = document.getElementById('tela-menu');
    const telaCriacao = document.getElementById('tela-criacao');
    const layoutJogo = document.getElementById('game-layout');

    if (telaCriacao) telaCriacao.style.display = 'none';
    if (layoutJogo) layoutJogo.style.display = 'none';
    if (telaMenu) telaMenu.style.display = 'flex';
  },

  continuar() {
    const saveExistente = localStorage.getItem('prados_save_slot_1');
    if (saveExistente) {
      alert("Carregando último jogo salvo...");
      this.novoJogo();
    } else {
      alert("Nenhum jogo salvo encontrado. Redirecionando para Novo Jogo!");
      this.novoJogo();
    }
  },

  abrirModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.add('ativo');
  },

  fecharModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.remove('ativo');
  },

  carregarNotasAtualizacao() {
    const container = document.getElementById('conteudo-notas');
    if (!container) return;

    container.innerHTML = `
      <div class="nota-item">
        <h4>v0.6.0 - Criador de Personagens D&D 5e</h4>
        <ul>
          <li>Inclusão de todas as 9 Raças e 12 Classes oficiais do Livro do Jogador (2014).</li>
          <li>Suporte a Subraças e Subclasses com bônus raciais e PVs dinâmicos.</li>
          <li>Ficha interativa conectada diretamente ao mapa tático no Canvas.</li>
        </ul>
      </div>
    `;
  }
};

window.addEventListener('DOMContentLoaded', () => {
  Menu.init();
});
