export function lerArquivoTexto(arquivo) {
    return new Promise((resolve, reject) => {
        const leitor = new FileReader();
        leitor.onload = () => {
            if (typeof leitor.result === "string") {
                resolve(leitor.result);
            }
            else {
                reject(new Error("Não foi possível ler o conteúdo do arquivo."));
            }
        };
        leitor.onerror = () => {
            reject(new Error("Erro ao ler o arquivo."));
        };
        leitor.readAsText(arquivo);
    });
}
