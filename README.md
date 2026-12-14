# Academic Integrity — V3 ilustrada

Requisitos: Node.js 18+ e npm. Na pasta do projeto:

```sh
npm install
npm run dev
```
Abre o endereço indicado pelo Vite. Para publicação: `npm run build` (pasta dist).

A narrativa foi convertida do FLOWCHART_V3.twee para funções JavaScript explícitas em src/data/narrative.js. Os 65 nós e imagens são definidos em src/data/story.json; MAPA_IMAGENS.json identifica os originais. As imagens fornecidas foram convertidas para WebP. O motor está em src/data/engine.js e o estado em Pinia. O Twine original V3 está incluído como referência, não sincroniza automaticamente com Vue.

Ajustes: a opção de manter apenas D no desafio de fontes conduz agora ao resultado limitado, anteriormente inacessível; XP de 10 por redução da influência e 60 por boss, conforme a base V3 para bosses; critérios de insígnias implementados. O equilíbrio não foi validado com jogadores. Os desafios mantêm as escolhas agregadas do Twee, não minijogos independentes. As imagens são associadas por nomes descritivos, reutilizadas quando não existe uma cena exclusiva.

Validação: 10.000 percursos simulados no motor Node, 65 nós alcançados e três finais. A instalação de dependências não terminou neste ambiente, pelo que a compilação Vite e o teste visual no navegador estão pendentes.
