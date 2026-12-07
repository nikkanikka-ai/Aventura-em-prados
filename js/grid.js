/**
 * js/grid.js
 * Gerencia o tabuleiro tático 2D no HTML5 Canvas.
 * Grade: 12 colunas x 10 linhas (Cada quadrado = 64px = 1,5m / 5ft).
 */

const Grid = {
  COLS: 12,
  ROWS: 10,
  TILE_SIZE: 64,
  canvas: null,
  ctx: null,
  hoverCell: null,
  entidades: [],
  unidadeSelecionada: null,
  modoAcao: 'mover',
  aoMoverUnidade: null,

  init() {
    this.canvas = document.getElementById('mapaCanvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');

    this.canvas.addEventListener('mousemove', (e) => this.lidarMouseMove(e));
    this.canvas.addEventListener('mouseleave', () => this.lidarMouseLeave());
    this.canvas.addEventListener('click', (e) => this.lidarClique(e));

    this.desenhar();
  },

  definirEntidades(lista) {
    this.entidades = lista;
    if (lista.length > 0) {
      this.unidadeSelecionada = lista[0];
    }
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

  calcularDistancia(x1, y1, x2, y2) {
    return Math.max(Math.abs(x1 - x2), Math.abs(y1 - y2));
  },

  celulaEstaOcupada(col, row) {
    return this.entidades.some(e => e.hpAtual > 0 && e.x === col && e.y === row);
  },

  lidarClique(e) {
    if (!this.hoverCell) return;
    const { col, row } = this.hoverCell;
    const u = this.unidadeSelecionada;

    const entidadeNoQuadrado = this.entidades.find(e => e.hpAtual > 0 && e.x === col && e.y === row);

    // Mover unidade
    if (this.modoAcao === 'mover' && u && u.tipo === 'jogador') {
      const dist = this.calcularDistancia(u.x, u.y, col, row);
      const ocupado = this.celulaEstaOcupada(col, row);

      if (dist > 0 && dist <= u.deslocamento && !ocupado) {
        const origX = u.x;
        const origY = u.y;
        u.x = col;
        u.y = row;
        
        this.adicionarLog(`${u.nome} moveu-se para (${col + 1}, ${row + 1}).`);
        this.desenhar();

        if (typeof this.aoMoverUnidade === 'function') {
          this.aoMoverUnidade(u, origX, origY, col, row);
        }
        return;
      }
    }

    // Atacar unidade
    if (this.modoAcao === 'atacar' && u && u.tipo === 'jogador') {
      const alcance = u.classeKey && Main.classes ? (Main.classes[u.classeKey]?.alcance || 1) : 1;
      if (entidadeNoQuadrado && entidadeNoQuadrado.id !== u.id) {
        const dist = this.calcularDistancia(u.x, u.y, col, row);
        if (dist <= alcance) {
          if (typeof Combate !== 'undefined' && Combate.combateAtivo) {
            Combate.executarAtaque(u, entidadeNoQuadrado);
            Combate.passarTurno();
          }
          return;
        }
      }
    }

    if (entidadeNoQuadrado) {
      this.atualizarStatusPainel(entidadeNoQuadrado);
    }
  },

  desenhar() {
    if (!this.ctx) return;

    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    // 1. Piso
    for (let row = 0; row < this.ROWS; row++) {
      for (let col = 0; col < this.COLS; col++) {
        const x = col * this.TILE_SIZE;
        const y = row * this.TILE_SIZE;

        const ePar = (col + row) % 2 === 0;
        this.ctx.fillStyle = ePar ? '#1a1a24' : '#20202c';
        this.ctx.fillRect(x, y, this.TILE_SIZE, this.TILE_SIZE);

        this.ctx.strokeStyle = '#12121a';
        this.ctx.lineWidth = 1;
        this.ctx.strokeRect(x + 2, y + 2, this.TILE_SIZE - 4, this.TILE_SIZE - 4);

        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
        this.ctx.strokeRect(x, y, this.TILE_SIZE, this.TILE_SIZE);
      }
    }

    // 2. Destaques
    const u = this.unidadeSelecionada;
    if (u && u.hpAtual > 0) {
      if (this.modoAcao === 'mover') {
        for (let row = 0; row < this.ROWS; row++) {
          for (let col = 0; col < this.COLS; col++) {
            const dist = this.calcularDistancia(u.x, u.y, col, row);
            const ocupado = this.celulaEstaOcupada(col, row);

            if (dist <= u.deslocamento && !ocupado) {
              const x = col * this.TILE_SIZE;
              const y = row * this.TILE_SIZE;
              this.ctx.fillStyle = 'rgba(43, 76, 126, 0.45)';
              this.ctx.fillRect(x + 1, y + 1, this.TILE_SIZE - 2, this.TILE_SIZE - 2);
              this.ctx.strokeStyle = '#448aff';
              this.ctx.lineWidth = 2;
              this.ctx.strokeRect(x + 2, y + 2, this.TILE_SIZE - 4, this.TILE_SIZE - 4);
            }
          }
        }
      } else if (this.modoAcao === 'atacar') {
        const alcance = u.classeKey && Main.classes ? (Main.classes[u.classeKey]?.alcance || 1) : 1;
        for (let row = 0; row < this.ROWS; row++) {
          for (let col = 0; col < this.COLS; col++) {
            const dist = this.calcularDistancia(u.x, u.y, col, row);
            if (dist > 0 && dist <= alcance) {
              const x = col * this.TILE_SIZE;
              const y = row * this.TILE_SIZE;
              this.ctx.fillStyle = 'rgba(122, 43, 43, 0.45)';
              this.ctx.fillRect(x + 1, y + 1, this.TILE_SIZE - 2, this.TILE_SIZE - 2);
              this.ctx.strokeStyle = '#ff5252';
              this.ctx.lineWidth = 2;
              this.ctx.strokeRect(x + 2, y + 2, this.TILE_SIZE - 4, this.TILE_SIZE - 4);
            }
          }
        }
      }
    }

    // 3. Hover
    if (this.hoverCell) {
      const hx = this.hoverCell.col * this.TILE_SIZE;
      const hy = this.hoverCell.row * this.TILE_SIZE;
      this.ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
      this.ctx.fillRect(hx, hy, this.TILE_SIZE, this.TILE_SIZE);
      this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
      this.ctx.lineWidth = 2;
      this.ctx.strokeRect(hx + 1, hy + 1, this.TILE_SIZE - 2, this.TILE_SIZE - 2);
    }

    // 4. Tokens
    this.entidades.forEach(e => {
      if (e.hpAtual <= 0) return;

      const cx = e.x * this.TILE_SIZE + this.TILE_SIZE / 2;
      const cy = e.y * this.TILE_SIZE + this.TILE_SIZE / 2;
      const raio = this.TILE_SIZE / 2 - 8;

      this.ctx.beginPath();
      this.ctx.arc(cx, cy, raio + 3, 0, Math.PI * 2);
      this.ctx.fillStyle = e.corBorda || '#e5a93c';
      this.ctx.fill();

      this.ctx.beginPath();
      this.ctx.arc(cx, cy, raio, 0, Math.PI * 2);
      this.ctx.fillStyle = e.corFundo || '#2b2612';
      this.ctx.fill();

      this.ctx.font = '28px sans-serif';
      this.ctx.textAlign = 'center';
      this.ctx.textBaseline = 'middle';
      this.ctx.fillText(e.icone || '⚔️', cx, cy + 2);

      const larguraBarra = this.TILE_SIZE - 12;
      const alturaBarra = 6;
      const bx = e.x * this.TILE_SIZE + 6;
      const by = e.y * this.TILE_SIZE + 4;

      this.ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
      this.ctx.fillRect(bx, by, larguraBarra, alturaBarra);

      const pctHp = Math.max(0, e.hpAtual / e.hpMax);
      this.ctx.fillStyle = pctHp > 0.5 ? '#4caf50' : pctHp > 0.25 ? '#ff9800' : '#f44336';
      this.ctx.fillRect(bx, by, larguraBarra * pctHp, alturaBarra);

      this.ctx.strokeStyle = '#000';
      this.ctx.lineWidth = 1;
      this.ctx.strokeRect(bx, by, larguraBarra, alturaBarra);
    });
  },

  atualizarStatusPainel(entidade) {
    const card = document.getElementById('status-unidade');
    if (!card) return;

    card.innerHTML = `
      <p style="font-size:1.05rem; font-weight:bold; color:var(--accent-gold); display:flex; align-items:center; gap:6px;">
        <span>${entidade.icone}</span> <span>${entidade.nome}</span>
      </p>
      <p style="margin-top:4px; font-size:0.9rem;">❤️ PV: <strong>${entidade.hpAtual}/${entidade.hpMax}</strong> | 🛡️ CA: <strong>${entidade.ca}</strong></p>
      <p style="font-size:0.85rem; color:var(--text-muted);">👟 Deslocamento: <strong>${entidade.deslocamento} quads (${entidade.deslocamento * 1.5}m)</strong></p>
    `;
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
