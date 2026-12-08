/**
 * js/criacao.js
 * Gerencia a criação de personagem com Compra de 27 Pontos oficiais de D&D 5e.
 */

const Criacao = {
  // Custo em pontos para valores de 8 a 15
  tabelaCustos: { 8: 0, 9: 1, 10: 2, 11: 3, 12: 4, 13: 5, 14: 7, 15: 9 },
  atributosValores: { for: 8, des: 8, con: 8, int: 8, sab: 8, car: 8 },

  init() {
    this.povoarSelects();
  },

  povoarSelects() {
    const selectRaca = document.getElementById('criacao-raca');
    const selectClasse = document.getElementById('criacao-classe');
    if (!selectRaca || !selectClasse || !Main.racas || !Main.classes) return;

    selectRaca.innerHTML = '';
    selectClasse.innerHTML = '';

    for (let key in Main.racas) {
      selectRaca.innerHTML += `<option value="${key}">${Main.racas[key].nome}</option>`;
    }

    for (let key in Main.classes) {
      selectClasse.innerHTML += `<option value="${key}">${Main.classes[key].nome}</option>`;
    }

    this.atualizarSubracas();
    this.atualizarSubclasses();
    this.atualizarPontosAtributos();
  },

  atualizarSubracas() {
    const racaKey = document.getElementById('criacao-raca').value;
    const selectSubraca = document.getElementById('criacao-subraca');
    const boxSubraca = document.getElementById('box-subraca');

    const raca = Main.racas[racaKey];
    if (raca && raca.subracas && Object.keys(raca.subracas).length > 0) {
      boxSubraca.style.display = 'block';
      selectSubraca.innerHTML = '';
      for (let sKey in raca.subracas) {
        selectSubraca.innerHTML += `<option value="${sKey}">${raca.subracas[sKey].nome}</option>`;
      }
    } else {
      boxSubraca.style.display = 'none';
      selectSubraca.innerHTML = '';
    }
    this.atualizarPontosAtributos();
  },

  atualizarSubclasses() {
    const classeKey = document.getElementById('criacao-classe').value;
    const selectSubclasse = document.getElementById('criacao-subclasse');
    const boxSubclasse = document.getElementById('box-subclasse');

    const classe = Main.classes[classeKey];
    if (classe && classe.nivelSubclasse === 1 && Main.subclasses) {
      boxSubclasse.style.display = 'block';
      selectSubclasse.innerHTML = '';
      classe.subclassesDisponiveis.forEach(subKey => {
        if (Main.subclasses[subKey]) {
          selectSubclasse.innerHTML += `<option value="${subKey}">${Main.subclasses[subKey].nome}</option>`;
        }
      });
    } else {
      boxSubclasse.style.display = 'none';
      selectSubclasse.innerHTML = '';
    }
    this.atualizarPontosAtributos();
  },

  alterarAtributo(atr, delta) {
    const valorAtual = this.atributosValores[atr];
    const novoValor = valorAtual + delta;

    if (novoValor < 8 || novoValor > 15) return; // Mínimo 8, máximo 15 na criação base

    this.atributosValores[atr] = novoValor;
    this.atualizarPontosAtributos();
  },

  atualizarPontosAtributos() {
    let pontosGastos = 0;
    for (let atr in this.atributosValores) {
      pontosGastos += this.tabelaCustos[this.atributosValores[atr]];
    }

    const pontosRestantes = 27 - pontosGastos;
    const elPontos = document.getElementById('pontos-restantes');
    if (elPontos) {
      elPontos.innerText = pontosRestantes;
      elPontos.style.color = pontosRestantes < 0 ? '#e53935' : '#4a2a11';
    }

    // Atualiza exibição dos números na tela
    for (let atr in this.atributosValores) {
      const elVal = document.getElementById(`val-attr-${atr}`);
      if (elVal) elVal.innerText = this.atributosValores[atr];
    }

    this.atualizarPreview(pontosRestantes);
  },

  atualizarPreview(pontosRestantes = 27) {
    const racaKey = document.getElementById('criacao-raca')?.value;
    const classeKey = document.getElementById('criacao-classe')?.value;
    if (!racaKey || !classeKey || !Main.racas || !Main.classes) return;

    const raca = Main.racas[racaKey];
    const classe = Main.classes[classeKey];

    const subracaKey = document.getElementById('criacao-subraca')?.value || '';
    const bonusRaca = raca.atributosBonus || {};
    const bonusSubraca = (raca.subracas && raca.subracas[subracaKey]) ? raca.subracas[subracaKey].atributosBonus || {} : {};

    // Atributos totais com bônus raciais
    const atrFinais = {};
    for (let atr in this.atributosValores) {
      atrFinais[atr] = this.atributosValores[atr] + (bonusRaca[atr] || 0) + (bonusSubraca[atr] || 0);
    }

    const modCon = Ficha.calcularModificador(atrFinais.con);
    const modDes = Ficha.calcularModificador(atrFinais.des);

    const hpMax = Ficha.calcularPVMaximo(classe.dadoVida, modCon, 1);
    const ca = Ficha.calcularCA(classe.caBase, modDes);

    document.getElementById('preview-hp').innerText = hpMax;
    document.getElementById('preview-ca').innerText = ca;
    document.getElementById('preview-dv').innerText = `d${classe.dadoVida}`;
    document.getElementById('desc-raca').innerText = raca.descricao || '';
    document.getElementById('desc-classe').innerText = classe.descricao || '';

    // Desabilitar botão se pontos forem inválidos
    const btnConfirmar = document.getElementById('btn-confirmar-criacao');
    if (btnConfirmar) {
      btnConfirmar.disabled = pontosRestantes < 0;
    }
  },

  confirmarCriacao() {
    const nome = document.getElementById('criacao-nome').value.trim() || 'Herói sem Nome';
    const racaKey = document.getElementById('criacao-raca').value;
    const subracaKey = document.getElementById('criacao-subraca')?.value || '';
    const classeKey = document.getElementById('criacao-classe').value;
    const subclasseKey = document.getElementById('criacao-subclasse')?.value || '';

    const raca = Main.racas[racaKey];
    const classe = Main.classes[classeKey];

    const bonusRaca = raca.atributosBonus || {};
    const bonusSubraca = (raca.subracas && raca.subracas[subracaKey]) ? raca.subracas[subracaKey].atributosBonus || {} : {};

    const atributosFinais = {};
    for (let atr in this.atributosValores) {
      atributosFinais[atr] = this.atributosValores[atr] + (bonusRaca[atr] || 0) + (bonusSubraca[atr] || 0);
    }

    const heroi = Ficha.criarEntidade({
      id: 'heroi-' + Date.now(),
      nome: nome,
      tipo: 'jogador',
      racakey: racaKey,
      subracaKey: subracaKey,
      classeKey: classeKey,
      subclasseKey: subclasseKey,
      atributos: atributosFinais,
      dadoVida: classe.dadoVida,
      caBase: classe.caBase,
      deslocamentoQuadrados: (raca.subracas && raca.subracas[subracaKey] && raca.subracas[subracaKey].deslocamentoQuadrados) 
        ? raca.subracas[subracaKey].deslocamentoQuadrados 
        : raca.deslocamentoQuadrados || 6,
      icone: '⚔️',
      corBorda: '#e5a93c',
      corFundo: '#2b2612'
    });

    document.getElementById('tela-criacao').style.display = 'none';
    document.getElementById('game-layout').style.display = 'grid';

    Main.iniciarPartidaComHeroi(heroi);
  }
};
