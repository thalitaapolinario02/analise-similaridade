export interface ResultadoJaccard {
    similaridade: number;
    palavrasComuns: number;
    palavrasDocumentoA: number;
    palavrasDocumentoB: number;
    palavrasUniao: number;
    termosComuns: string[];
}


export function calcularJaccard(
    conjuntoA: Set<string>,
    conjuntoB: Set<string>
): ResultadoJaccard {

    const uniao = new Set([
        ...conjuntoA,
        ...conjuntoB
    ]);

    const termosComuns: string[] = [];

    conjuntoA.forEach(palavra => {

        if (conjuntoB.has(palavra)) {
            termosComuns.push(palavra);
        }

    });


    if (uniao.size === 0) {

        return {
            similaridade: 0,
            palavrasComuns: 0,
            palavrasDocumentoA: conjuntoA.size,
            palavrasDocumentoB: conjuntoB.size,
            palavrasUniao: 0,
            termosComuns: []
        };
    }


    const similaridade =
        termosComuns.length / uniao.size;


    return {
        similaridade: similaridade,
        palavrasComuns: termosComuns.length,
        palavrasDocumentoA: conjuntoA.size,
        palavrasDocumentoB: conjuntoB.size,
        palavrasUniao: uniao.size,
        termosComuns: termosComuns
    };
}