const RACAS_DND5E = [
    {
        id: "humano",
        nome: "Humano",
        atributosTexto: "+1 em todos os atributos",
        deslocamento: "9 m (30 ft)",
        tamanho: "Médio",
        idiomas: ["Comum", "Um idioma à escolha"],
        tracos: ["Versatilidade"],
        subracas: [],
        bonusAtributos: { for: 1, des: 1, con: 1, int: 1, sab: 1, car: 1 }
    },
    {
        id: "anao",
        nome: "Anão",
        atributosTexto: "+2 Con",
        deslocamento: "7.5 m (25 ft)",
        tamanho: "Médio",
        idiomas: ["Comum", "Anão"],
        tracos: ["Visão no Escuro (18m)", "Resiliência Anã", "Especialização em Rochas"],
        subracas: [
            {
                id: "anao_colina",
                nome: "Anão da Colina",
                atributosTexto: "+1 Sab",
                bonusAtributos: { con: 2, sab: 1 },
                tracosExtra: ["Tenacidade Anã (+1 PV por nível)"]
            },
            {
                id: "anao_montanha",
                nome: "Anão da Montanha",
                atributosTexto: "+2 For",
                bonusAtributos: { con: 2, for: 2 },
                tracosExtra: ["Treinamento Anão com Armaduras (Leves e Médias)"]
            }
        ]
    },
    {
        id: "elfo",
        nome: "Elfo",
        atributosTexto: "+2 Des",
        deslocamento: "9 m (30 ft)",
        tamanho: "Médio",
        idiomas: ["Comum", "Élfico"],
        tracos: ["Visão no Escuro (18m)", "Sentidos Aguçados (Percepção)", "Ancestral Feérico", "Transe"],
        subracas: [
            {
                id: "alto_elfo",
                nome: "Alto Elfo",
                atributosTexto: "+1 Int",
                bonusAtributos: { des: 2, int: 1 },
                tracosExtra: ["Treinamento com Armas Élficas", "Truque de Mago Extra", "Idioma Extra"]
            },
            {
                id: "elfo_floresta",
                nome: "Elfo da Floresta",
                atributosTexto: "+1 Sab",
                bonusAtributos: { des: 2, sab: 1 },
                deslocamentoEspecial: "10.5 m (35 ft)",
                tracosExtra: ["Treinamento com Armas Élficas", "Pés Ligeiros", "Máscara da Natureza"]
            },
            {
                id: "elfo_negro",
                nome: "Elfo Negro (Drow)",
                atributosTexto: "+1 Car",
                bonusAtributos: { des: 2, car: 1 },
                tracosExtra: ["Visão no Escuro Superior (24m)", "Sensibilidade à Luz Solar", "Magia Drow"]
            }
        ]
    },
    {
        id: "halfling",
        nome: "Halfling",
        atributosTexto: "+2 Des",
        deslocamento: "7.5 m (25 ft)",
        tamanho: "Pequeno",
        idiomas: ["Comum", "Halfling"],
        tracos: ["Sorte", "Corajoso", "Agilidade Halfling"],
        subracas: [
            {
                id: "pes_leves",
                nome: "Pés-Leves",
                atributosTexto: "+1 Car",
                bonusAtributos: { des: 2, car: 1 },
                tracosExtra: ["Furtividade Natural"]
            },
            {
                id: "robusto",
                nome: "Robusto",
                atributosTexto: "+1 Con",
                bonusAtributos: { des: 2, con: 1 },
                tracosExtra: ["Resiliência dos Robustos"]
            }
        ]
    },
    {
        id: "draconato",
        nome: "Draconato",
        atributosTexto: "+2 For, +1 Car",
        deslocamento: "9 m (30 ft)",
        tamanho: "Médio",
        idiomas: ["Comum", "Dracônico"],
        tracos: ["Ancestral Dracônico (Sopro elemental)", "Resistência a Dano elemental"],
        subracas: [],
        bonusAtributos: { for: 2, car: 1 }
    },
    {
        id: "gnomo",
        nome: "Gnomo",
        atributosTexto: "+2 Int",
        deslocamento: "7.5 m (25 ft)",
        tamanho: "Pequeno",
        idiomas: ["Comum", "Gnomo"],
        tracos: ["Visão no Escuro (18m)", "Esperteza Gnômica (Testes de INT/SAB/CAR contra magia)"],
        subracas: [
            {
                id: "gnomo_rochas",
                nome: "Gnomo das Rochas",
                atributosTexto: "+1 Con",
                bonusAtributos: { int: 2, con: 1 },
                tracosExtra: ["Conhecimento de Artífice", "Engenhoca"]
            },
            {
                id: "gnomo_floresta",
                nome: "Gnomo da Floresta",
                atributosTexto: "+1 Des",
                bonusAtributos: { int: 2, des: 1 },
                tracosExtra: ["Ilusionista Inato", "Falar com Bestas Pequenas"]
            }
        ]
    },
    {
        id: "meio_elfo",
        nome: "Meio-Elfo",
        atributosTexto: "+2 Car, +1 em dois outros",
        deslocamento: "9 m (30 ft)",
        tamanho: "Médio",
        idiomas: ["Comum", "Élfico", "Um idioma à escolha"],
        tracos: ["Visão no Escuro (18m)", "Ancestral Feérico", "Versatilidade em Perícias (2 à escolha)"],
        subracas: [],
        escolhasFlexiveis: 2, // Escolher +1 em 2 atributos à escolha (exceto Carisma)
        bonusAtributos: { car: 2 }
    },
    {
        id: "meio_orc",
        nome: "Meio-Orc",
        atributosTexto: "+2 For, +1 Con",
        deslocamento: "9 m (30 ft)",
        tamanho: "Médio",
        idiomas: ["Comum", "Orc"],
        tracos: ["Visão no Escuro (18m)", "Ameaçador (Intimidação)", "Resistência Implacável", "Ataques Selvagens"],
        subracas: [],
        bonusAtributos: { for: 2, con: 1 }
    },
    {
        id: "tiefling",
        nome: "Tiefling",
        atributosTexto: "+2 Car, +1 Int",
        deslocamento: "9 m (30 ft)",
        tamanho: "Médio",
        idiomas: ["Comum", "Infernal"],
        tracos: ["Visão no Escuro (18m)", "Resistência Infernal (Fogo)", "Legado Infernal (Taumaturgia)"],
        subracas: [],
        bonusAtributos: { car: 2, int: 1 }
    }
];
