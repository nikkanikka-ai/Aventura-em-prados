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
    const layoutJogo = document.getElementById('game-layout');

    if (telaMenu) telaMenu.style.display = 'none';
    if (layoutJogo) layoutJogo.style.display = 'grid';

    Grid.adicionarLog("🎮 Novo Jogo iniciado a partir do Menu Principal!");
  },

  continuar() {
    const saveExistente = localStorage.getItem('prados_save_slot_1');
    if (saveExistente) {
      alert("Carregando último jogo salvo...");
      this.novoJogo();
    } else {
      alert("Nenhum jogo salvo encontrado. Iniciando um Novo Jogo!");
      this.novoJogo();
    }
  },

  abrirModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add('ativo');
    }
  },

  fecharModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.remove('ativo');
    }
  },

  carregarNotasAtualizacao() {
    const container = document.getElementById('conteudo-notas');
    if (!container) return;

    container.innerHTML = `
      <div class="nota-item">
        <h4>v0.5.0 - Atualização da Interface Tática</h4>
        <ul>
          <li>Adicionado Menu Principal com estilo de pergaminho antigo.</li>
          <li>Sistema de mapas 2D em HTML5 Canvas de 12x10 quadrados.</li>
          <li>Iniciativa, movimentação e ataques D&D 5e (2014) operacionais.</li>
          <li>Suporte modular com estatísticas JSON de raças, classes e monstros.</li>
        </ul>
      </div>
    `;
  }
};

window.addEventListener('DOMContentLoaded', () => {
  Menu.init();
});
