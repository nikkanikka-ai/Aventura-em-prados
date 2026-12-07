/**
 * js/ficha.js
 * Gerencia regras de atributos, modificadores, CA, PV e estatísticas do D&D 5e (2014).
 */

const Ficha = {
  /**
   * Calcula o modificador de atributo oficial do D&D 5e: floor((valor - 10) / 2)
   * @param {number} valor 
   * @returns {number} Modificador (ex: 14 -> +2, 8 -> -1)
   */
  calcularModificador(valor) {
    return Math.floor((valor - 10) / 2);
  },

  /**
   * Retorna o sinal do modificador para exibição (+2, -1, +0)
   * @param {number} mod 
   * @returns {string}
   */
  formatarModificador(mod) {
    return mod >= 0 ? `+${mod}` : `${mod}`;
  },

  /**
   * Calcula o Bônus de Proficiência com base no Nível da personagem.
   * Níveis 1-4: +2 | 5-8: +3 | 9-12: +4 | 13-16: +5 | 17-20: +6
   * @param {number} nivel 
   * @returns {number}
   */
  calcularProficiencia(nivel = 1) {
    return Math.ceil(1 + (nivel / 4));
  },

  /**
   * Calcula o PV Máximo de um personagem.
   * Nível 1: Dado de Vida Máximo + Mod CON
   * Níveis seguintes: Média do Dado + 1 + Mod CON por nível
   * @param {number} dadoVida (ex: 6 para Mago, 8 para Clérigo/Ladino, 10 para Guerreiro)
   * @param {number} modCon Modificador de Constituição
   * @param {number} nivel Nível do personagem
   * @returns {number}
   */
  calcularPVMaximo(dadoVida, modCon, nivel = 1) {
    const pvNivel1 = dadoVida + modCon;
    if (nivel <= 1) return Math.max(1, pvNivel1);

    const ganhoPorNivel = Math.floor(dadoVida / 2) + 1 + modCon;
    const pvTotal = pvNivel1 + (ganhoPorNivel * (nivel - 1));
    return Math.max(1, pvTotal);
  },

  /**
   * Calcula a Classe de Armadura (CA) base sem armadura pesada (10 + Mod DES + Bônus)
   * @param {number} caBase CA fornecida por armadura ou regra base (10 se sem armadura)
   * @param {number} modDes Modificador de Destreza
   * @param {number} bonusOutros Bônus de escudo ou magias
   * @returns {number}
   */
  calcularCA(caBase = 10, modDes = 0, bonusOutros = 0) {
    return caBase + modDes + bonusOutros;
  },

  /**
   * Monta e estrutura o objeto de dados de uma entidade pronta para o combate tático.
   */
  criarEntidade({ id, nome, tipo, racakey, classeKey, atributos, dadoVida, caBase, deslocamentoQuadrados, icone, corBorda, corFundo }) {
    const mods = {
      for: this.calcularModificador(atributos.for),
      des: this.calcularModificador(atributos.des),
      con: this.calcularModificador(atributos.con),
      int: this.calcularModificador(atributos.int),
      sab: this.calcularModificador(atributos.sab),
      car: this.calcularModificador(atributos.car)
    };

    const proficiencia = this.calcularProficiencia(1);
    const hpMax = this.calcularPVMaximo(dadoVida, mods.con, 1);
    const ca = this.calcularCA(caBase, mods.des);

    return {
      id,
      nome,
      tipo, // 'jogador' ou 'inimigo'
      racakey,
      classeKey,
      nivel: 1,
      atributos,
      modificadores: mods,
      proficiencia,
      hpMax,
      hpAtual: hpMax,
      ca,
      deslocamento: deslocamentoQuadrados || 6, // 6 quadrados = 9 metros / 30ft
      icone: icone || '⚔️',
      corBorda: corBorda || '#e5a93c',
      corFundo: corFundo || '#2b2612',
      x: 0,
      y: 0
    };
  }
};
