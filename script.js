let entrevistados = [];

function adicionarNome() {
    const input = document.getElementById("nomeInput");
    const nome = input.value.trim();

    if (nome === "") {
        alert("Digite um nome válido.");
        return;
    }

    entrevistados.push(nome);
    input.value = "";
    alert("Nome adicionado com sucesso!");
}

function gerarAgendamentos() {
    if (entrevistados.length === 0) {
        alert("Adicione ao menos um nome!");
        return;
    }

    // ordenar alfabeticamente
    entrevistados.sort();

    let tabela = document.getElementById("tabelaAgendamentos");
    tabela.innerHTML = "";

    let hora = 8;
    let minutos = 20;
    let total = 0;
    const horaFinal = 11;

    for (let h = hora; h <= horaFinal; h++) {

        if (h === 12 || h === 13) continue;

        for (let m = minutos; m < 60; m += 20) {

            if (total >= entrevistados.length) break;

            let horario = `${h}:${m.toString().padStart(2, "0")}`;

            tabela.innerHTML += `
                <tr>
                    <td>${horario}</td>
                    <td>${entrevistados[total]}</td>
                </tr>
            `;

            total++;
        }

        minutos = 0;
    }
}