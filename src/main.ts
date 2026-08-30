import { preprocessarTexto } from "./preprocessamento.js";
import { calcularJaccard } from "./jaccard.js";
import { lerArquivoTexto } from "./leituraArquivo.js";


// ============================================================
// CAMPOS DOS DOCUMENTOS
// ============================================================

const campoTextoA =
    document.getElementById("textoA") as HTMLTextAreaElement;

const campoTextoB =
    document.getElementById("textoB") as HTMLTextAreaElement;


const campoArquivoA =
    document.getElementById("arquivoA") as HTMLInputElement;

const campoArquivoB =
    document.getElementById("arquivoB") as HTMLInputElement;


// ============================================================
// IDENTIFICAÇÃO DOS ARQUIVOS
// ============================================================

const nomeArquivoA =
    document.getElementById("nomeArquivoA") as HTMLParagraphElement;

const nomeArquivoB =
    document.getElementById("nomeArquivoB") as HTMLParagraphElement;


// ============================================================
// BOTÕES
// ============================================================

const botaoComparar =
    document.getElementById("btnComparar") as HTMLButtonElement;

const botaoNovaComparacao =
    document.getElementById("btnNovaComparacao") as HTMLButtonElement;


// ============================================================
// RESULTADOS
// ============================================================

const resultado =
    document.getElementById("resultado") as HTMLParagraphElement;

const percentual =
    document.getElementById("percentual") as HTMLSpanElement;

const palavrasComuns =
    document.getElementById("palavrasComuns") as HTMLSpanElement;

const palavrasDocumentoA =
    document.getElementById("palavrasDocumentoA") as HTMLSpanElement;

const palavrasDocumentoB =
    document.getElementById("palavrasDocumentoB") as HTMLSpanElement;

const palavrasUniao =
    document.getElementById("palavrasUniao") as HTMLSpanElement;

const listaTermosComuns =
    document.getElementById(
        "listaTermosComuns"
    ) as HTMLParagraphElement;


// ============================================================
// DOCUMENTO 1 - SELEÇÃO DE ARQUIVO
// ============================================================

campoArquivoA.addEventListener("change", () => {

    if (
        campoArquivoA.files &&
        campoArquivoA.files.length > 0
    ) {

        // Se selecionar um arquivo,
        // limpa o texto digitado.
        campoTextoA.value = "";

        nomeArquivoA.textContent =
            campoArquivoA.files[0].name;

    } else {

        nomeArquivoA.textContent =
            "Nenhum arquivo selecionado.";
    }
});


// ============================================================
// DOCUMENTO 2 - SELEÇÃO DE ARQUIVO
// ============================================================

campoArquivoB.addEventListener("change", () => {

    if (
        campoArquivoB.files &&
        campoArquivoB.files.length > 0
    ) {

        // Se selecionar um arquivo,
        // limpa o texto digitado.
        campoTextoB.value = "";

        nomeArquivoB.textContent =
            campoArquivoB.files[0].name;

    } else {

        nomeArquivoB.textContent =
            "Nenhum arquivo selecionado.";
    }
});


// ============================================================
// DOCUMENTO 1 - DIGITAÇÃO
// ============================================================

campoTextoA.addEventListener("input", () => {

    if (campoTextoA.value.trim().length > 0) {

        // Se o usuário começar a digitar,
        // remove o arquivo selecionado.
        campoArquivoA.value = "";

        nomeArquivoA.textContent =
            "Nenhum arquivo selecionado.";
    }
});


// ============================================================
// DOCUMENTO 2 - DIGITAÇÃO
// ============================================================

campoTextoB.addEventListener("input", () => {

    if (campoTextoB.value.trim().length > 0) {

        // Se o usuário começar a digitar,
        // remove o arquivo selecionado.
        campoArquivoB.value = "";

        nomeArquivoB.textContent =
            "Nenhum arquivo selecionado.";
    }
});


// ============================================================
// OBTÉM O TEXTO DO DOCUMENTO 1
// ============================================================

async function obterTextoA(): Promise<string> {

    const textoDigitado =
        campoTextoA.value.trim();


    // Se houver texto digitado,
    // utiliza o texto digitado.
    if (textoDigitado.length > 0) {

        return textoDigitado;
    }


    // Caso contrário, verifica se existe arquivo.
    if (
        campoArquivoA.files &&
        campoArquivoA.files.length > 0
    ) {

        const arquivo =
            campoArquivoA.files[0];


        // Verifica se o arquivo possui extensão .txt.
        if (
            !arquivo.name
                .toLowerCase()
                .endsWith(".txt")
        ) {

            throw new Error(
                "O primeiro arquivo deve estar no formato .txt."
            );
        }


        const textoArquivo =
            await lerArquivoTexto(arquivo);


        // Verifica se o arquivo está vazio.
        if (textoArquivo.trim().length === 0) {

            throw new Error(
                "O primeiro arquivo está vazio."
            );
        }


        return textoArquivo;
    }


    // Nenhum tipo de entrada foi informado.
    throw new Error(
        "Insira ou selecione o primeiro documento."
    );
}


// ============================================================
// OBTÉM O TEXTO DO DOCUMENTO 2
// ============================================================

async function obterTextoB(): Promise<string> {

    const textoDigitado =
        campoTextoB.value.trim();


    // Se houver texto digitado,
    // utiliza o texto digitado.
    if (textoDigitado.length > 0) {

        return textoDigitado;
    }


    // Caso contrário, verifica se existe arquivo.
    if (
        campoArquivoB.files &&
        campoArquivoB.files.length > 0
    ) {

        const arquivo =
            campoArquivoB.files[0];


        // Verifica se o arquivo possui extensão .txt.
        if (
            !arquivo.name
                .toLowerCase()
                .endsWith(".txt")
        ) {

            throw new Error(
                "O segundo arquivo deve estar no formato .txt."
            );
        }


        const textoArquivo =
            await lerArquivoTexto(arquivo);


        // Verifica se o arquivo está vazio.
        if (textoArquivo.trim().length === 0) {

            throw new Error(
                "O segundo arquivo está vazio."
            );
        }


        return textoArquivo;
    }


    // Nenhum tipo de entrada foi informado.
    throw new Error(
        "Insira ou selecione o segundo documento."
    );
}


// ============================================================
// COMPARAÇÃO DOS DOCUMENTOS
// ============================================================

botaoComparar.addEventListener(
    "click",
    async () => {

        try {

            // ------------------------------------------------
            // 1. OBTÉM OS TEXTOS
            // ------------------------------------------------

            const textoA =
                await obterTextoA();

            const textoB =
                await obterTextoB();


            // ------------------------------------------------
            // 2. PRÉ-PROCESSAMENTO
            // ------------------------------------------------

            const conjuntoA =
                preprocessarTexto(textoA);

            const conjuntoB =
                preprocessarTexto(textoB);


            // ------------------------------------------------
            // 3. CÁLCULO DO ÍNDICE DE JACCARD
            // ------------------------------------------------

            const resultadoJaccard =
                calcularJaccard(
                    conjuntoA,
                    conjuntoB
                );


            // ------------------------------------------------
            // 4. CONVERSÃO PARA PERCENTUAL
            // ------------------------------------------------

            const valorPercentual =
                (
                    resultadoJaccard.similaridade * 100
                ).toFixed(2);


            // ------------------------------------------------
            // 5. MENSAGEM PRINCIPAL
            // ------------------------------------------------

            resultado.textContent =
                "Comparação realizada com sucesso. " +
                "O índice apresentado representa a similaridade " +
                "lexical entre os documentos com base no índice de Jaccard.";


            // ------------------------------------------------
            // 6. APRESENTAÇÃO DO PERCENTUAL
            // ------------------------------------------------

            percentual.textContent =
                `${valorPercentual}%`;


            // ------------------------------------------------
            // 7. APRESENTAÇÃO DOS DADOS
            // ------------------------------------------------

            palavrasComuns.textContent =
                resultadoJaccard
                    .palavrasComuns
                    .toString();


            palavrasDocumentoA.textContent =
                resultadoJaccard
                    .palavrasDocumentoA
                    .toString();


            palavrasDocumentoB.textContent =
                resultadoJaccard
                    .palavrasDocumentoB
                    .toString();


            palavrasUniao.textContent =
                resultadoJaccard
                    .palavrasUniao
                    .toString();


            // ------------------------------------------------
            // 8. TERMOS ENCONTRADOS EM COMUM
            // ------------------------------------------------

            if (
                resultadoJaccard.termosComuns.length > 0
            ) {

                listaTermosComuns.textContent =
                    resultadoJaccard
                        .termosComuns
                        .join(", ");

            } else {

                listaTermosComuns.textContent =
                    "Nenhum termo em comum foi identificado.";
            }


        } catch (erro) {

            // ------------------------------------------------
            // TRATAMENTO DE ERROS
            // ------------------------------------------------

            if (erro instanceof Error) {

                resultado.textContent =
                    erro.message;

            } else {

                resultado.textContent =
                    "Não foi possível realizar a comparação.";
            }
        }
    }
);


// ============================================================
// NOVA COMPARAÇÃO
// ============================================================

botaoNovaComparacao.addEventListener(
    "click",
    () => {

        // ------------------------------------------------
        // 1. LIMPA OS TEXTOS
        // ------------------------------------------------

        campoTextoA.value = "";
        campoTextoB.value = "";


        // ------------------------------------------------
        // 2. LIMPA OS ARQUIVOS
        // ------------------------------------------------

        campoArquivoA.value = "";
        campoArquivoB.value = "";


        // ------------------------------------------------
        // 3. RESTAURA OS NOMES DOS ARQUIVOS
        // ------------------------------------------------

        nomeArquivoA.textContent =
            "Nenhum arquivo selecionado.";

        nomeArquivoB.textContent =
            "Nenhum arquivo selecionado.";


        // ------------------------------------------------
        // 4. RESTAURA A MENSAGEM INICIAL
        // ------------------------------------------------

        resultado.textContent =
            "Insira os dois documentos para realizar a comparação.";


        // ------------------------------------------------
        // 5. LIMPA OS RESULTADOS
        // ------------------------------------------------

        percentual.textContent = "-";

        palavrasComuns.textContent = "-";

        palavrasDocumentoA.textContent = "-";

        palavrasDocumentoB.textContent = "-";

        palavrasUniao.textContent = "-";


        // ------------------------------------------------
        // 6. LIMPA OS TERMOS EM COMUM
        // ------------------------------------------------

        listaTermosComuns.textContent =
            "Nenhum termo identificado.";
    }
);