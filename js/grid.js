/**
 * js/grid.js
 * Gerencia o tabuleiro tático 2D no HTML5 Canvas.
 * Grade: 12 colunas x 10 linhas (Cada quadrado = 64px = 1,5m / 5ft).
 */

const Grid = {
  COLS: 12,
  ROWS: 10,
  TILE_SIZE: 64, // Pixels por quadrado
  canvas: null,
  ctx: null,
  hoverCell: null,

  init() {
    this.canvas = document.getElementById('mapaCanvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');

    // Configura ouvintes de eventos do mouse no Canvas
    this.canvas.addEventListener('mousemove', (e) => this.lidarMouseMove(e));
    this.canvas.addEventListener('mouseleave', () => this.lidarMouseLeave());
    this.canvas.addEventListener('click', (e) => this.lidarClique(e));

    this.desenhar();
  },

  lidarMouseMove(e) {
    const rect = this.canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const col = Math.floor(mouseX / this.TILE_SIZE);
    const row = Math.floor(mouseY / this.TILE_SIZE);

    if (col >= 0 && col < this.COLS && row >= 0 && row < this.ROWS) {
      this.hoverCell = { col, row };
    } else {
      this.hoverCell = null;
    }

    this.desenhar();
  },

  lidarMouseLeave() {
    this.hoverCell = null;
    this.desenhar();
  },

  lidarClique(e) {
    if (!this.hoverCell) return;
    const { col, row } = this.hoverCell;
    
    // Teste de interatividade no log
    this.adicionarLog(`Célula selecionada: Coluna ${col + 1}, Linha ${row + 1} (${(col + 1) * 1.5}m, ${(row + 1) * 1.5}m)`);
  },

  desenhar() {
    if (!this.ctx) return;

    // Limpa o Canvas
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    // 1. Desenha o fundo e os quadrados estilo pedra
    for (let row = 0; row < this.ROWS; row++) {
      for (let col = 0; col < this.COLS; col++) {
        const x = col * this.TILE_SIZE;
        const y = row * this.TILE_SIZE;

        // Cor alternada do piso
        const ePar = (col + row) % 2 === 0;
        this.ctx.fillStyle = ePar ? '#1a1a24' : '#20202c';
        this.ctx.fillRect(x, y, this.TILE_SIZE, this.TILE_SIZE);

        // Textura interna sutil da pedra
        this.ctx.strokeStyle = '#12121a';
        this.ctx.lineWidth = 1;
        this.ctx.strokeRect(x + 2, y + 2, this.TILE_SIZE - 4, this.TILE_SIZE - 4);

        // Grade principal
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
        this.ctx.strokeRect(x, y, this.TILE_SIZE, this.TILE_SIZE);
      }
    }

    // 2. Destaque do cursor em Hover
    if (this.hoverCell) {
      const hx = this.hoverCell.col * this.TILE_SIZE;
      const hy = this.hoverCell.row * this.TILE_SIZE;

      this.ctx.fillStyle = 'rgba(229, 169, 60, 0.18)';
      this.ctx.fillRect(hx, hy, this.TILE_SIZE, this.TILE_SIZE);

      this.ctx.strokeStyle = '#e5a93c';
      this.ctx.lineWidth = 2;
      this.ctx.strokeRect(hx + 1, hy + 1, this.TILE_SIZE - 2, this.TILE_SIZE - 2);
    }
  },

  adicionarLog(mensagem) {
    const logBox = document.getElementById('combat-log');
    if (!logBox) return;
    const entry = document.createElement('div');
    entry.className = 'log-entry';
    entry.innerText = mensagem;
    logBox.appendChild(entry);
    logBox.scrollTop = logBox.scrollHeight;
  }
};

window.addEventListener('DOMContentLoaded', () => {
  Grid.init();
});
