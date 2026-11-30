<div align="center">
  <img src="public/assets/ara-202-logo.png" alt="ARA 202" width="360" />
  <h1>Aprenda no seu ritmo.</h1>
  <p>Transforme seus materiais em revisões que realmente ficam na memória.</p>
  <p><strong>Flashcards inteligentes · repetição espaçada · simulados explicados</strong></p>
</div>

<div align="center">
  <img src="docs/ara-202-dashboard.png" alt="Tela inicial do ARA 202 com progresso e baralhos" width="100%" />
</div>

## Um jeito mais leve de estudar

O ARA 202 reúne seus assuntos, revisões e simulados em um espaço de estudo simples. Cada sessão ajuda você a lembrar, reconhecer o que ainda precisa praticar e seguir em frente com clareza.

### Veja em ação

<div align="center">
  <img src="docs/ara-202-review.gif" alt="Animação de um flashcard do ARA 202 revelando a resposta e as opções de revisão" width="82%" />
</div>

## O que já dá para fazer

- Criar baralhos a partir de texto colado ou de PDFs com texto selecionável.
- Gerar perguntas e respostas em português usando a API da OpenAI, com chave mantida no servidor.
- Usar geração local demonstrativa quando nenhuma chave de IA está configurada.
- Revisar cards e registrar se a lembrança foi difícil, boa ou fácil.
- Fazer um simulado, escrever sua resposta e comparar com a explicação do conceito-chave.
- Acompanhar domínio dos assuntos, sequência de estudo e tempo semanal.
- Continuar usando seus baralhos: eles ficam salvos no armazenamento local do navegador.

## Dentro do produto

| Área | Experiência |
| --- | --- |
| Início | Resumo do dia, sequência, domínio e baralhos recentes |
| Revisão | Cards com resposta revelada e avaliação da lembrança |
| Simulado | Resposta escrita e comparação guiada com o conceito-chave |
| Materiais | Texto colado ou PDF pesquisável para criar um baralho |
| Progresso | Indicadores visuais para manter o ritmo de estudo |

## Tecnologias

Next.js 16 · React 19 · TypeScript · Lucide · PDF.js · OpenAI API opcional

## Rodar em desenvolvimento

```bash
npm install
cp .env.example .env.local
npm run dev
```

A aplicação abre em `http://localhost:3000`. Sem uma chave configurada, o fluxo usa a geração local de demonstração. Para geração por IA, preencha `OPENAI_API_KEY` no ambiente do servidor; opcionalmente, defina `OPENAI_MODEL`.

> A versão inicial guarda os dados dos baralhos no navegador. OCR de PDFs digitalizados e sincronização entre dispositivos ainda não fazem parte deste protótipo.

<div align="center">
  <sub>ARA 202 · Um card de cada vez, uma ideia de cada vez.</sub>
</div>
