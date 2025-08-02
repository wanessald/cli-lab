# 🌊 Marégrafos CLI - Consulta de Estações e Previsões (IBGE)

Projeto desenvolvido como parte do **Programa Desenvolve Koru + Boticário**, com o objetivo de criar uma ferramenta de linha de comando (CLI) usando **Node.js**. O CLI consome a API pública do IBGE para listar **estações maregráficas** e consultar **previsões de maré** em datas e horários específicos.

---

## 👩‍💻 Integrantes do Grupo

- **Alize Leal Pereira**
- **Izabela Sousa**
- **Jennifer Caroline de Oliveira Adomaitis**
- **Lucas Matheus Oliveira Peixoto**
- **Mariana França Rodrigues**
- **Mateus Lima Francisco**
- **Rafael do Monte Paixão**
- **Renata Pereira dos Santos**
- **Wanessa Leite Melgar Dantas**

---

## 📦 Instalação

Você pode instalar o CLI via NPM:

```bash
npm install cli-lab
```

---

## 🔗 API Utilizada

Utilizamos os dados da [API pública do IBGE](https://servicodados.ibge.gov.br/api/docs/rmpg?versao=1):

- **📍 Lista de marégrafos:**
  `GET https://servicodados.ibge.gov.br/api/v1/rmpg/maregrafos`

- **🌊 Previsões de maré por estação e período:**
  `GET https://servicodados.ibge.gov.br/api/v1/rmpg/previsao/{maregrafo}?momentoInicial={AAAA-MM-DD-HH-MM}&momentoFinal={AAAA-MM-DD-HH-MM}`

---

## Exemplo de saída:

```
Listagem de Marégrafos IBGE:

Sigla: EMBEL
Nome do Marégrafo: Belém
Local: Porto de Belém
UF: PA

Previsões para o Marégrafo EMBEL:

Data e hora: 2025-08-01-12-55
Previsão: 1.615

Data e hora: 2025-08-01-13-00
Previsão: 1.616


```

---

## 🛠️ Tecnologias Utilizadas

- [Node.js](https://nodejs.org/)

---

## 📄 Licença

Este projeto foi desenvolvido exclusivamente para fins educacionais como parte do **Programa Desenvolve Koru + Boticário**.
Todos os dados são públicos e provenientes da API oficial do [IBGE](https://servicodados.ibge.gov.br/).

---
