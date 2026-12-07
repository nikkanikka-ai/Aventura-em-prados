/**
 * js/dados.js
 * Gerencia rolagem de dados e expressões de dados do D&D 5e (2014).
 */

const Dados = {
  /**
   * Rola um único dado de N lados.
   * @param {number} lados 
   * @returns {number} Valor entre 1 e lados
   */
  rolarDado(lados) {
    return Math.floor(Math.random() * lados) + 1;
  },

  /**
   * Rola 1d20 com suporte a Vantagem e Desvantagem.
   * @param {'normal' | 'vantagem' | 'desvantagem'} modo 
   * @returns {{ total: number, roll1: number, roll2: number, usado: number, modo: string }}
   */
  rolarD20(modo = 'normal') {
    const roll1 = this.rolarDado(20);
    const roll2 = this.rolarDado(20);

    let usado = roll1;
    if (modo === 'vantagem') {
      usado = Math.max(roll1, roll2);
    } else if (modo === 'desvantagem') {
      usado = Math.min(roll1, roll2);
    }

    return {
      total: usado,
      roll1,
      roll2,
      usado,
      modo
    };
  },

  /**
   * Rola expressões de dados como "1d8+3", "2d6", "1d10-1".
   * @param {string} expressao 
   * @returns {{ total: number, rolagens: number[], bonus: number, expressao: string }}
   */
  rolarExpressao(expressao) {
    if (!expressao) return { total: 0, rolagens: [], bonus: 0, expressao: '0' };

    // Limpa espaços e formata
    const expLimpa = expressao.trim().toLowerCase();
    
    // Expressão regular para identificar: [qtd]d[lados](+|-)[bonus]
    const regex = /^(\d+)d(\d+)(?:([+-])(\d+))?$/;
    const match = expLimpa.match(regex);

    if (!match) {
      // Se for apenas um número fixo
      const numFixo = parseInt(expLimpa, 10);
      if (!isNaN(numFixo)) {
        return { total: numFixo, rolagens: [], bonus: numFixo, expressao };
      }
      return { total: 0, rolagens: [], bonus: 0, expressao };
    }

    const qtd = parseInt(match[1], 10);
    const lados = parseInt(match[2], 10);
    const sinal = match[3] || '+';
    const valorBonus = match[4] ? parseInt(match[4], 10) : 0;
    const bonus = sinal === '-' ? -valorBonus : valorBonus;

    const rolagens = [];
    let somaDados = 0;

    for (let i = 0; i < qtd; i++) {
      const roll = this.rolarDado(lados);
      rolagens.push(roll);
      somaDados += roll;
    }

    const total = Math.max(0, somaDados + bonus);

    return {
      total,
      rolagens,
      bonus,
      expressao
    };
  }
};
