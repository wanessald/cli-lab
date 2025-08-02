async function listarMaregrafos() {
  try {
    const urlAPI = `https://servicodados.ibge.gov.br/api/v1/rmpg/maregrafos`;
    const resposta = await fetch(urlAPI);
    const dados = await resposta.json();

    console.log("Listagem de Marégrafos IBGE:");
    console.log("\n");

    dados.forEach((item, index) => {
      console.log("Sigla:", item.siglaMaregrafo);
      console.log("Nome do Maregrafo:", item.nomeMaregrafo);
      console.log("Local:", item.local);
      console.log("UF:", item.siglaUF);
      console.log("\n");
    });

    return dados;
  } catch (error) {
    console.error("Erro ao listar marégrafos:", error.message);
  }
}

async function listarPrevisoesDeMare(maregrafo, momentoInicial, momentoFinal) {
  try {
    const urlAPI = `https://servicodados.ibge.gov.br/api/v1/rmpg/previsao/${maregrafo}?momentoInicial=${momentoInicial}&momentoFinal=${momentoFinal}`;
    const resposta = await fetch(urlAPI);
    const dados = await resposta.json();

    console.log("Previsões de Maré do marégrafo: ", maregrafo);
    console.log("\n");

    dados.forEach((item, index) => {
      console.log("Data e hora:", item.dtHrPrevisao);
      console.log("Previsão:", item.previsao);
      console.log("\n");
    });
    return dados;
  } catch (error) {
    console.error("Erro ao buscar previsões:", error.message);
  }
}

listarMaregrafos();

const siglaDoMaregrafo = "EMIMB";
const momentoInicial = "2025-08-01-12-00";
const momentoFinal = "2025-08-01-13-00";
listarPrevisoesDeMare(siglaDoMaregrafo, momentoInicial, momentoFinal);
