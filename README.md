# Meu Tutor de Engenharia

Aplicativo em português do Brasil para estudar Engenharia Econômica e Cálculo Diferencial e Integral I.

## Executar e instalar

1. Na pasta do projeto, execute `node server.mjs` (Node.js 20 ou mais recente).
2. Abra [o aplicativo local](http://localhost:4173).
3. No Chrome ou Edge, use **Instalar aplicativo** quando o botão estiver disponível, ou procure a opção equivalente no menu. No iPhone, abra o endereço HTTPS no Safari e use **Compartilhar > Adicionar à Tela de Início**.

Para instalar em um celular, abra a versão publicada via HTTPS. Se você hospedar por conta própria, publique a pasta `dist` na raiz de um servidor HTTPS. Na primeira visita, aguarde o carregamento antes de usar offline.

Cada navegador mantém seu próprio progresso. Para transferi-lo entre dispositivos, use **Exportar backup** e **Importar backup**. A correção usa regras locais. Questões numéricas e polinomiais aceitam expressões equivalentes. As explicações em texto livre são verificadas apenas quando a questão tem regras de interpretação específicas.

## Hospedar na Vercel

Em **New Project**, importe o repositório `eduardoamorim1992/engenheiropro` e mantenha a raiz do repositório como **Root Directory**. O arquivo `vercel.json` configura a publicação estática da pasta `dist`, com a etapa de build desativada. Clique em **Deploy** e abra o endereço HTTPS gerado para usar ou instalar o PWA.

A data de prova inicial de Engenharia Econômica é **04/12/2026**. Para usar o conteúdo oficial da prova, selecione os temas cobrados na agenda. As aulas e os exercícios foram escritos para este aplicativo.
