export function preprocessarTexto(texto: string): Set<string> {

    const textoNormalizado = texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^\p{L}\p{N}\s]/gu, " ");

    const palavras = textoNormalizado
        .split(/\s+/)
        .filter(palavra => palavra.length > 0);

    return new Set(palavras);
}