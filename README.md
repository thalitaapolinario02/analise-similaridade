# Análise de Similaridade Textual

Protótipo web desenvolvido como parte de um Projeto Final de Curso, com o objetivo de realizar a comparação entre dois textos por meio do índice de Jaccard.

## Sobre o projeto

O sistema permite comparar dois documentos a partir da identificação de palavras distintas presentes em cada entrada. Antes do cálculo, os textos passam por uma etapa de pré-processamento e normalização. Em seguida, os conteúdos são representados como conjuntos de palavras e comparados por meio do índice de Jaccard.

O resultado da comparação é apresentado ao usuário em formato percentual.

O protótipo aceita duas formas de entrada:

- texto digitado ou colado diretamente na interface;
- arquivos de texto no formato `.txt`.

A aplicação foi desenvolvida com foco na demonstração do funcionamento do cálculo e na integração entre entrada, pré-processamento, comparação e apresentação do resultado.

## Tecnologias utilizadas

- HTML
- CSS
- TypeScript
- JavaScript
- Node.js
- TypeScript Compiler (tsc)

## Estrutura do projeto

```text
analise-similaridade/
├── src/
│   ├── jaccard.ts
│   ├── leituraArquivo.ts
│   ├── main.ts
│   └── preprocessamento.ts
├── dist/
│   ├── jaccard.js
│   ├── leituraArquivo.js
│   ├── main.js
│   └── preprocessamento.js
├── index.html
├── style.css
├── package.json
├── package-lock.json
├── tsconfig.json
└── .gitignore


## Principais módulos

- `preprocessamento.ts`: realiza o tratamento e a normalização dos textos.
- `jaccard.ts`: realiza o cálculo do índice de Jaccard a partir dos conjuntos obtidos.
- `leituraArquivo.ts`: realiza a leitura dos arquivos `.txt`.
- `main.ts`: integra os módulos e controla o funcionamento da interface.

## Funcionamento

O processamento realizado pelo protótipo segue as seguintes etapas:

1. Entrada dos dois documentos;
2. Leitura do conteúdo, quando utilizada a entrada por arquivo;
3. Pré-processamento e normalização dos textos;
4. Conversão dos textos em conjuntos de palavras;
5. Cálculo da interseção e da união dos conjuntos;
6. Cálculo do índice de Jaccard;
7. Apresentação do resultado em percentual.

O índice de Jaccard é calculado pela relação entre a quantidade de elementos presentes simultaneamente nos dois conjuntos e a quantidade de elementos presentes na união dos conjuntos.

## Execução

Para executar o projeto localmente, é necessário ter o Node.js instalado.

Após clonar o repositório, instale as dependências com:

```bash
npm install
```

Para gerar os arquivos JavaScript a partir dos arquivos TypeScript:

```bash
npx tsc
```

Após a compilação, os arquivos gerados são disponibilizados no diretório `dist/`.

A aplicação pode então ser executada em um servidor local compatível com arquivos HTML, JavaScript e CSS.

## Escopo e limitações

O protótipo foi desenvolvido para comparação textual baseada na sobreposição de palavras distintas após o pré-processamento. O resultado representa o comportamento do índice de Jaccard aplicado aos conjuntos utilizados no processamento.

A aplicação não realiza análise semântica dos textos. Dessa forma, os resultados devem ser interpretados de acordo com o método de comparação implementado e não como uma avaliação semântica da equivalência entre os documentos.

A entrada de arquivos está limitada ao formato `.txt`.

## Validação funcional

O funcionamento do protótipo foi verificado por meio de sete testes funcionais, nos quais foram observados resultados de 0%, 50%, 75% e 100%.

Os testes tiveram como finalidade verificar o comportamento da aplicação diante de diferentes combinações de textos. Eles não constituem uma avaliação estatística de precisão ou acurácia do sistema.

## Projeto acadêmico

Este repositório contém o código-fonte do protótipo desenvolvido para o Projeto Final de Curso.

**Repositório:**  
https://github.com/thalitaapolinario02/analise-similaridade
