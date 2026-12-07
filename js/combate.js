/**
 * js/combate.js
 * Gerencia ordem de iniciativa, turnos, ataques e IA dos monstros
 * segundo as regras do D&D 5e (2014).
 */

const Combate = {
  ordemIniciativa: [],
  indiceTurnoAtual: 0,
  modoAcao: 'mover',
  combateAtivo: false,

  iniciarCombate(entidades) {
    if (!entidades || entidades.length === 0) return;

    Grid.adicionarLog("⚔️ Rolando iniciativa para o combate...");

    this.ordemIniciativa = entidades.map(e => {
      const modDes = e.modificadores ? e.modificadores.des : (e.modIniciativa || 0);
      const roll = Dados.rolarDado(20);
      const total = roll + modDes;
      return { entidade: e, iniciativa: total };
    }).sort((a, b) => b.iniciativa - a.iniciativa);

    this.ordemIniciativa.forEach(item => {
      Grid.adicionarLog(`${item.entidade.nome} rolou ${item.iniciativa} na iniciativa.`);
    });

    this.indiceTurnoAtual = 0;
    this.combateAtivo = true;

    this.conectarBotoes();
    this.executarTurno();
  },

  getEntidadeAtual() {
    return this.ordemIniciativa[this.indiceTurnoAtual]?.entidade;
  },

  conectarBotoes() {
    const btnMover = document.getElementById('btn-mover');
    const btnAtacar = document.getElementById('btn-atacar');
    const btnPassar = document.getElementById('btn-passar');

    if (btnMover) btnMover.onclick = () => this.selecionarModo('mover');
    if (btnAtacar) btnAtacar.onclick = () => this.selecionarModo('atacar');
    if (btnPassar) btnPassar.onclick = () => this.passarTurno();

    Grid.aoMoverUnidade = (unidade) => {
      if (this.combateAtivo && unidade.tipo === 'jogador') {
        this.selecionarModo('atacar');
      }
    };
  },

  selecionarModo(modo) {
    this.modoAcao = modo;
    Grid.modoAcao = modo;
    Grid.desenhar();
  },

  executarTurno() {
    if (!this.combateAtivo) return;

    const atual = this.getEntidadeAtual();
    if (!atual || atual.hpAtual <= 0) {
      this.passarTurno();
      return;
    }

    Grid.unidadeSelecionada = atual;
    Grid.atualizarStatusPainel(atual);

    const tituloTurno = document.getElementById('turno-titulo');
    if (tituloTurno) {
      tituloTurno.innerText = `Turno: ${atual.nome}`;
    }

    Grid.adicionarLog(`--- Turno de: ${atual.nome} ---`);

    if (atual.tipo === 'inimigo') {
      this.desabilitarControles(true);
      setTimeout(() => this.executarTurnoIA(atual), 800);
    } else {
      this.desabilitarControles(false);
      this.selecionarModo('mover');
    }

    Grid.desenhar();
  },

  passarTurno() {
    if (!this.combateAtivo) return;

    this.indiceTurnoAtual = (this.indiceTurnoAtual + 1) % this.ordemIniciativa.length;
    this.executarTurno();
  },

  desabilitarControles(desabilitar) {
    const btnMover = document.getElementById('btn-mover');
    const btnAtacar = document.getElementById('btn-atacar');
    const btnPassar = document.getElementById('btn-passar');

    if (btnMover) btnMover.disabled = desabilitar;
    if (btnAtacar) btnAtacar.disabled = desabilitar;
    if (btnPassar) btnPassar.disabled = desabilitar;
  },

  executarAtaque(atacante, alvo) {
    if (!atacante || !alvo || alvo.hpAtual <= 0) return;

    let modAtaque = 0;
    let dadoDano = "1d6";
    let modDano = 0;
    let nomeAtaque = "Ataque";

    if (atacante.tipo === 'jogador' && atacante.classeKey) {
      const classe = Main.classes[atacante.classeKey];
      const atrAtaque = classe ? classe.atributoAtaque : 'for';
      const modAtributo = atacante.modificadores[atrAtaque] || 0;
      
      modAtaque = modAtributo + atacante.proficiencia;
      dadoDano = classe ? classe.dadoDano : "1d6";
      modDano = modAtributo;
      nomeAtaque = classe ? classe.nomeAtaque : "Ataque com Arma";
    } else {
      modAtaque = atacante.bonusAtaque || 0;
      dadoDano = atacante.dadoDano || "1d6";
      modDano = atacante.bonusDano || 0;
      nomeAtaque = atacante.nomeAtaque || "Ataque";
    }

    const roll20 = Dados.rolarDado(20);
    const totalAtaque = roll20 + modAtaque;

    Grid.adicionarLog(`${atacante.nome} usa ${nomeAtaque} em ${alvo.nome}!`);
    Grid.adicionarLog(`Ataque: d20(${roll20}) + ${modAtaque} = ${totalAtaque} vs CA ${alvo.ca}`);

    if (roll20 === 20 || (roll20 !== 1 && totalAtaque >= alvo.ca)) {
      let resultadoDano = Dados.rolarExpressao(dadoDano);
      let danoTotal = resultadoDano.total + modDano;

      if (roll20 === 20) {
        const danoExtra = Dados.rolarExpressao(dadoDano);
        danoTotal += danoExtra.total;
        Grid.adicionarLog(`💥 ACERTO CRÍTICO! Dano dobrado.`);
      }

      danoTotal = Math.max(1, danoTotal);
      alvo.hpAtual = Math.max(0, alvo.hpAtual - danoTotal);

      Grid.adicionarLog(`🎯 Acertou! Causou ${danoTotal} de dano em ${alvo.nome}.`);

      if (alvo.hpAtual <= 0) {
        Grid.adicionarLog(`💀 ${alvo.nome} foi derrotado!`);
      }
    } else {
      Grid.adicionarLog(`🛡️ O ataque errou!`);
    }

    Grid.desenhar();
    this.verificarFimDeCombate();
  },

  executarTurnoIA(monstro) {
    const heroi = Grid.entidades.find(e => e.tipo === 'jogador' && e.hpAtual > 0);
    if (!heroi) return;

    let dist = Grid.calcularDistancia(monstro.x, monstro.y, heroi.x, heroi.y);
    const alcanceAtaque = monstro.alcance || 1;

    // Aproximar-se do jogador se necessário
    if (dist > alcanceAtaque) {
      const dx = Math.sign(heroi.x - monstro.x);
      const dy = Math.sign(heroi.y - monstro.y);

      const novoX = monstro.x + dx;
      const novoY = monstro.y + dy;

      if (!Grid.celulaEstaOcupada(novoX, novoY)) {
        monstro.x = novoX;
        monstro.y = novoY;
        Grid.adicionarLog(`${monstro.nome} aproximou-se.`);
        Grid.desenhar();
      }
    }

    // Atacar se estiver no alcance
    dist = Grid.calcularDistancia(monstro.x, monstro.y, heroi.x, heroi.y);
    if (dist <= alcanceAtaque && heroi.hpAtual > 0) {
      this.executarAtaque(monstro, heroi);
    }

    setTimeout(() => this.passarTurno(), 1000);
  },

  verificarFimDeCombate() {
    const heroisVivos = Grid.entidades.filter(e => e.tipo === 'jogador' && e.hpAtual > 0);
    const inimigosVivos = Grid.entidades.filter(e => e.tipo === 'inimigo' && e.hpAtual > 0);

    if (heroisVivos.length === 0) {
      this.combateAtivo = false;
      Grid.adicionarLog("🪦 Fim de Jogo! Seu herói caiu em combate.");
      this.desabilitarControles(true);
    } else if (inimigosVivos.length === 0) {
      this.combateAtivo = false;
      Grid.adicionarLog("🏆 Vitória! Todos os inimigos foram derrotados!");
      this.desabilitarControles(true);
    }
  }
};
