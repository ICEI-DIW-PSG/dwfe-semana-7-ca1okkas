// 1. (Nome)
let nome = prompt("Bem-vindo! Qual é o seu nome?");

// 2. Renda Mensal
let rendaInput = prompt("Qual a sua renda mensal?");
let renda = Number(rendaInput);

while (isNaN(renda) || rendaInput === null || rendaInput.trim() === "") {
    rendaInput = prompt("Valor inválido! Por favor, digite sua renda mensal (apenas números):");
    renda = Number(rendaInput);
}

// 2 e 3. Quantidade de Despesas
let qtdInput = prompt("Quantas despesas você vai informar? (limite de 1 a 5)");
let qtdDespesas = Number(qtdInput);

while (isNaN(qtdDespesas) || qtdInput === null || qtdInput.trim() === "") {
    qtdInput = prompt("Valor inválido! Digite a quantidade de despesas (apenas números):");
    qtdDespesas = Number(qtdInput);
}

// Limite
if (qtdDespesas < 1) {
    qtdDespesas = 1;
} else if (qtdDespesas > 5) {
    qtdDespesas = 5;
}

qtdDespesas = Math.floor(qtdDespesas);

// 3. Lançamento de despesas
let totalDespesas = 0;

for (let i = 1; i <= qtdDespesas; i++) {
    let despesaInput = prompt("Digite o valor da Despesa " + i + ":");
    let valorDespesa = Number(despesaInput);
    
    // Validação
    while (isNaN(valorDespesa) || despesaInput === null || despesaInput.trim() === "") {
        despesaInput = prompt("Valor inválido! Digite o valor da Despesa " + i + " (apenas números):");
        valorDespesa = Number(despesaInput);
    }
    
    // Somando total
    totalDespesas = totalDespesas + valorDespesa;
}

// 4. Análise
let sobra = renda - totalDespesas;
let mensagemClassificacao = "";

if (totalDespesas > renda) {
    mensagemClassificacao = "⚠️ Atenção: você gastou mais do que ganhou.";
} else {
    // Calculando sobra
    let trintaPorCentoRenda = renda * 0.30;
    
    if (sobra >= trintaPorCentoRenda) {
        mensagemClassificacao = "✅ Ótimo: boa margem de sobra.";
    } else {
        mensagemClassificacao = "🙂 Ok: dá para melhorar a sobra.";
    }
}

// 5. Saída final
let relatorio = "--- RELATÓRIO DE ORÇAMENTO ---\n";
relatorio += "Nome: " + nome + "\n";
relatorio += "Renda: R$ " + renda.toFixed(2) + "\n";
relatorio += "Total de despesas: R$ " + totalDespesas.toFixed(2) + "\n";
relatorio += "Sobra: R$ " + sobra.toFixed(2) + "\n";
relatorio += "Classificação: " + mensagemClassificacao;

// Exibindo no navegador
alert(relatorio);
console.log(relatorio);