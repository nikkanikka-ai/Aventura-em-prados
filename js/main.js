/**
 * js/main.js
 * Ponto de entrada do jogo.
 */

const Main = {
  racas: null,
  classes: null,
  monstros: null,
  heroi: null,

  async init() {
    try {
      Grid.adicionarLog("Carregando arquivos de regras (JSON)...");
      
      const [resRacas, resClasses, resMonstros] = await Promise.all([
        fetch('./data/racas.json'),
        fetch('./data/classes.json'),
        fetch('./data/monstros.json')
      ]);

      this.racas = await resRacas.json();
      this.classes = await resClasses.json();
      this.monstros = await resMonstros.json();

      Grid.adicionarLog("Regras carregadas com sucesso!");
      this.iniciarPartidaTeste();
    } catch (e) {
      console.error("Erro ao carregar dados do jogo:", e);
      Grid.adicionarLog("Erro ao carregar arquivos JSON na pasta data/.");
    }
  },

  iniciarPartidaTeste() {
    const racaHumano = this.racas.humano;
    const classeGuerreiro = this.classes.guerreiro;

    const atributosHeroi = {
      for: 14 + racaHumano.atributosBonus.for,
      des: 14 + racaHumano.atributosBonus.des,
      con: 14 + racaHumano.atributosBonus.con,
      int: 10 + racaHumano.atributosBonus.int,
      sab: 12 + racaHumano.atributosBonus.sab,
      car: 8 + racaHumano.atributosBonus.car
    };

    this.heroi = Ficha.criarEntidade({
      id: 'heroi-1',
      nome: 'Valen, o Bravo',
      tipo: 'jogador',
      racakey: 'humano',
      classeKey: 'guerreiro',
      atributos: atributosHeroi,
      dadoVida: classeGuerreiro.dadoVida,
      caBase: classeGuerreiro.caBase,
      deslocamentoQuadrados: racaHumano.deslocamentoQuadrados,
      icone: '⚔️',
      corBorda: '#e5a93c',
      corFundo: '#2b2612'
    });

    this.heroi.x = 1;
    this.heroi.y = 7;

    const monstroModelo = this.monstros.find(m => m.id === 'goblin') || this.monstros[0];
    const goblin = {
      id: 'inimigo-1',
      nome: monstroModelo.nome,
      tipo: 'inimigo',
      hpMax: monstroModelo.hpMax,
      hpAtual: monstroModelo.hpMax,
      ca: monstroModelo.ca,
      deslocamento: monstroModelo.deslocamento,
      bonusAtaque: monstroModelo.bonusAtaque,
      dadoDano: monstroModelo.dadoDano,
      bonusDano: monstroModelo.bonusDano,
      nomeAtaque: monstroModelo.nomeAtaque,
      icone: monstroModelo.icone,
      corBorda: monstroModelo.corBorda,
      corFundo: monstroModelo.corFundo,
      x: 10,
      y: 2
    };

    const listaEntidades = [this.heroi, goblin];

    Grid.definirEntidades(listaEntidades);
    Combate.iniciarCombate(listaEntidades);
  }
};

window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => Main.init(), 100);
});
