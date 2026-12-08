/**
 * js/criacao.js
 * Gerencia a tela de criação de personagem e distribuição de ficha D&D 5e (2014).
 */

const Criacao = {
  init() {
    this.povoarSelects();
  },

  povoarSelects() {
    const selectRaca = document.getElementById('criacao-raca');
    const selectClasse = document.getElementById('criacao-classe');
    if (!selectRaca || !selectClasse) return;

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
    this.atualizarPreview();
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
    this.atualizarPreview();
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
    this.atualizarPreview();
  },

  atualizarPreview() {
    const racaKey = document.getElementById('criacao-raca')?.value;
    const classeKey = document.getElementById('criacao-classe')?.value;
    if (!racaKey || !classeKey || !Main.racas || !Main.classes) return;

    const raca = Main.racas[racaKey];
    const classe = Main.classes[classeKey];

    const conVal = parseInt(document.getElementById('attr-con')?.value || 14);
    const desVal = parseInt(document.getElementById('attr-des')?.value || 14);

    const modCon = Ficha.calcularModificador(conVal);
    const modDes = Ficha.calcularModificador(desVal);

    const hpMax = Ficha.calcularPVMaximo(classe.dadoVida, modCon, 1);
    const ca = Ficha.calcularCA(classe.caBase, modDes);

    document.getElementById('preview-hp').innerText = hpMax;
    document.getElementById('preview-ca').innerText = ca;
    document.getElementById('preview-dv').innerText = `d${classe.dadoVida}`;
    document.getElementById('desc-raca').innerText = raca.descricao || '';
    document.getElementById('desc-classe').innerText = classe.descricao || '';
  },

  confirmarCriacao() {
    const nome = document.getElementById('criacao-nome').value.trim() || 'Herói sem Nome';
    const racaKey = document.getElementById('criacao-raca').value;
    const subracaKey = document.getElementById('criacao-subraca')?.value || '';
    const classeKey = document.getElementById('criacao-classe').value;
    const subclasseKey = document.getElementById('criacao-subclasse')?.value || '';

    const raca = Main.racas[racaKey];
    const classe = Main.classes[classeKey];

    const atributosBase = {
      for: parseInt(document.getElementById('attr-for').value),
      des: parseInt(document.getElementById('attr-des').value),
      con: parseInt(document.getElementById('attr-con').value),
      int: parseInt(document.getElementById('attr-int').value),
      sab: parseInt(document.getElementById('attr-sab').value),
      car: parseInt(document.getElementById('attr-car').value)
    };

    const bonusRaca = raca.atributosBonus || {};
    const bonusSubraca = (raca.subracas && raca.subracas[subracaKey]) ? raca.subracas[subracaKey].atributosBonus || {} : {};

    const atributosFinais = { ...atributosBase };
    for (let atr in atributosFinais) {
      if (bonusRaca[atr]) atributosFinais[atr] += bonusRaca[atr];
      if (bonusSubraca[atr]) atributosFinais[atr] += bonusSubraca[atr];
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
