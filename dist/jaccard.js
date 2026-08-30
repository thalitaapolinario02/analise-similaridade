export function calcularJaccard(conjuntoA, conjuntoB) {
    const uniao = new Set([
        ...conjuntoA,
        ...conjuntoB
    ]);
    const termosComuns = [];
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
    const similaridade = termosComuns.length / uniao.size;
    return {
        similaridade: similaridade,
        palavrasComuns: termosComuns.length,
        palavrasDocumentoA: conjuntoA.size,
        palavrasDocumentoB: conjuntoB.size,
        palavrasUniao: uniao.size,
        termosComuns: termosComuns
    };
}
