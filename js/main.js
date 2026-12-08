/**
 * js/main.js
 * Ponto de entrada do jogo.
 */

const Main = {
  racas: null,
  classes: null,
  subclasses: null,
  monstros: null,
  heroi: null,
  dadosCarregados: false,

  async init() {
    try {
      Grid.adicionarLog("Carregando banco de dados de D&D 5e...");
      
      const [resRacas, resClasses, resSubclasses, resMonstros] = await Promise.all([
        fetch('./data/racas.json'),
        fetch('./data/classes.json'),
        fetch('./data/subclasses.json'),
        fetch('./data/monstros.json')
      ]);

      this.racas = await resRacas.json();
      this.classes = await resClasses.json();
      this.subclasses = await resSubclasses.json();
      this.monstros = await resMonstros.json();

      this.dadosCarregados = true;
      Grid.adicionarLog("Todas as regras e classes carregadas!");
    } catch (e) {
      console.error("Erro ao carregar dados do jogo:", e);
      Grid.adicionarLog("Erro ao carregar arquivos JSON na pasta data/.");
    }
  },

  iniciarPartidaComHeroi(heroiCriado) {
    this.heroi = heroiCriado;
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
  Main.init();
});
