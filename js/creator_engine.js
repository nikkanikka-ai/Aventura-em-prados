let personagem = {
    nome: "",
    raca: null,
    subraca: null,
    atributosEscolhaFlexivel: [], // Usado para Meio-Elfo
    classe: "Guerreiro 1º", // Padrão inicial
    atributosBase: { for: 10, des: 10, con: 10, int: 10, sab: 10, car: 10 }
};

document.addEventListener("DOMContentLoaded", () => {
    renderizarTabelaRacas();
    atualizarResumo();
});

function renderizarTabelaRacas() {
    const tbody = document.getElementById("race-table-body");
    tbody.innerHTML = "";

    RACAS_DND5E.forEach(raca => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>
                <input type="radio" name="raca-select" value="${raca.id}" onchange="selecionarRaca('${raca.id}')">
            </td>
            <td><strong>${raca.nome}</strong></td>
            <td>${raca.atributosTexto}</td>
            <td>${raca.deslocamento}</td>
            <td>${raca.tamanho}</td>
            <td>${raca.tracos.join(", ")}</td>
        `;
        tbody.appendChild(tr);
    });
}

function atualizarNome(val) {
    personagem.nome = val.trim();
    atualizarResumo();
}

function selecionarRaca(racaId) {
    personagem.raca = RACAS_DND5E.find(r => r.id === racaId);
    personagem.subraca = null;
    personagem.atributosEscolhaFlexivel = [];

    const choicesContainer = document.getElementById("race-choices-container");
    choicesContainer.innerHTML = "";

    let precisaEscolhas = false;

    // 1. Se tiver Sub-raças
    if (personagem.raca.subracas && personagem.raca.subracas.length > 0) {
        precisaEscolhas = true;
        let subHtml = `<div class="field-group"><label>Escolha a Sub-raça:</label><div class="subrace-options">`;
        personagem.raca.subracas.forEach(sub => {
            subHtml += `
                <label class="subrace-card">
                    <input type="radio" name="subraca-select" value="${sub.id}" onchange="selecionarSubraca('${sub.id}')">
                    <strong>${sub.nome}</strong> (${sub.atributosTexto})
                    <small>${sub.tracosExtra.join(", ")}</small>
                </label>
            `;
        });
        subHtml += `</div></div>`;
        choicesContainer.innerHTML += subHtml;
    }

    // 2. Se for Meio-Elfo (+1 em dois atributos diferentes exceto Carisma)
    if (personagem.raca.escolhasFlexiveis) {
        precisaEscolhas = true;
        let flexHtml = `
            <div class="field-group">
                <label>Escolha +1 em 2 atributos diferentes (exceto Carisma):</label>
                <div class="flex-attr-options">
                    ${['for', 'des', 'con', 'int', 'sab'].map(attr => `
                        <label><input type="checkbox" value="${attr}" onchange="toggleAtributoFlexivel('${attr}')"> ${attr.toUpperCase()}</label>
                    `).join(' ')}
                </div>
            </div>
        `;
        choicesContainer.innerHTML += flexHtml;
    }

    choicesContainer.style.display = precisaEscolhas ? "block" : "none";
    atualizarResumo();
}

function selecionarSubraca(subId) {
    personagem.subraca = personagem.raca.subracas.find(s => s.id === subId);
    atualizarResumo();
}

function toggleAtributoFlexivel(attr) {
    const idx = personagem.atributosEscolhaFlexivel.indexOf(attr);
    if (idx > -1) {
        personagem.atributosEscolhaFlexivel.splice(idx, 1);
    } else {
        if (personagem.atributosEscolhaFlexivel.length < 2) {
            personagem.atributosEscolhaFlexivel.push(attr);
        } else {
            event.target.checked = false;
            alert("Você só pode escolher 2 atributos extras para o Meio-Elfo!");
        }
    }
    atualizarResumo();
}

// Calcula os modificadores de D&D 5e (Ex: 10/11 -> +0, 12/13 -> +1, 8/9 -> -1)
function calcularModificador(valor) {
    const mod = Math.floor((valor - 10) / 2);
    return mod >= 0 ? `+${mod}` : `${mod}`;
}

// Atualiza o painel direito e validações
function atualizarResumo() {
    document.getElementById("summary-nome").innerText = personagem.nome || "Sem nome";
    
    let racaTexto = "—";
    if (personagem.raca) {
        racaTexto = personagem.subraca ? `${personagem.subraca.nome}` : `${personagem.raca.nome}`;
    }
    document.getElementById("summary-raca-classe").innerText = `${racaTexto} ${personagem.classe}`;

    // Calcular Atributos Finais = Base + Raça + Subraça/Flexível
    let atributosFinais = { ...personagem.atributosBase };

    if (personagem.raca) {
        const bonusRaca = personagem.raca.bonusAtributos || {};
        for (let a in bonusRaca) atributosFinais[a] += bonusRaca[a];

        if (personagem.subraca && personagem.subraca.bonusAtributos) {
            const bonusSub = personagem.subraca.bonusAtributos;
            for (let a in bonusSub) atributosFinais[a] += bonusSub[a];
        }

        personagem.atributosEscolhaFlexivel.forEach(a => atributosFinais[a] += 1);
    }

    // Exibir modificadores D&D 5e na UI da direita
    document.getElementById("sum-for").innerText = calcularModificador(atributosFinais.for);
    document.getElementById("sum-des").innerText = calcularModificador(atributosFinais.des);
    document.getElementById("sum-con").innerText = calcularModificador(atributosFinais.con);
    document.getElementById("sum-int").innerText = calcularModificador(atributosFinais.int);
    document.getElementById("sum-sab").innerText = calcularModificador(atributosFinais.sab);
    document.getElementById("sum-car").innerText = calcularModificador(atributosFinais.car);

    // Validação do que falta preencher
    const missingList = document.getElementById("missing-list");
    missingList.innerHTML = "";
    let pendencias = [];

    if (!personagem.nome) pendencias.push("dê um nome ao personagem");
    if (!personagem.raca) {
        pendencias.push("escolha uma raça");
    } else {
        if (personagem.raca.subracas.length > 0 && !personagem.subraca) {
            pendencias.push("escolha uma sub-raça");
        }
        if (personagem.raca.escolhasFlexiveis && personagem.atributosEscolhaFlexivel.length < 2) {
            pendencias.push(`escolha os 2 atributos do Meio-Elfo (${personagem.atributosEscolhaFlexivel.length}/2)`);
        }
    }

    pendencias.forEach(p => {
        const li = document.createElement("li");
        li.innerText = p;
        missingList.appendChild(li);
    });

    const btnProximo = document.getElementById("btn-proximo");
    btnProximo.disabled = pendencias.length > 0;

    // Atualizar check da Etapa I no Stepper
    document.querySelector('.step-btn[data-step="1"] .status').innerText = (pendencias.length === 0) ? "✓" : "";
}
