# 🌍 EchoQuiz Sustentável

## 🚀 Funcionalidades

- Dinâmica em Equipes: O jogo é projetado para equipes, estimulando o trabalho em grupo e o debate.
- Sistema de Repasses (Estratégia): Se uma equipe não souber a resposta, pode "passar a vez". A pergunta roda entre as equipes, e se todas recusarem, a bomba volta para a equipe original, que é obrigada a responder!
- Correção Automática: O professor clica na alternativa escolhida pelos alunos, e o sistema valida automaticamente e exibe um feedback visual.
- Placar em Tempo Real: Sistema de pontuação dinâmico (+100 pontos para acertos, -150 pontos para erros).
- Pódio Automático: Ao final das rodadas, o sistema gera a classificação final e exibe o pódio das equipes.

## 💻 Tecnologias Utilizadas

- O projeto foi construído como uma Single Page Application (SPA) utilizando:
- React.js: Biblioteca principal para construção das interfaces e controle de estado (useState).
- Tailwind CSS: Para a estilização responsiva, moderna e animações.
- Lucide React: Biblioteca de ícones modernos e limpos.
- Vite: Ferramenta de build super rápida (recomendado para rodar o projeto).

## 🛠️ Como rodar o projeto localmente

Siga os passos abaixo para executar o jogo na sua máquina:

1. Clone o repositório:

```
git clone https://github.com/jean-batista/echoquiz-sustentavel.git
```

2. Acesse a pasta do projeto:

```
cd echoquiz-sustentavel
```

3. Instale as dependências:

```
npm install
```

4. Instale as bibliotecas de ícones e estilos (caso não tenham vindo no package.json):

```
npm install lucide-react
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

5. Inicie o servidor de desenvolvimento:

```
npm run dev
```

## 📝 Como personalizar as perguntas e equipes

- Toda a base de dados do jogo é facilmente customizável. No arquivo principal (ex: App.jsx), você encontrará duas constantes no topo do código:
- initialPlayersData: Onde você pode alterar o nome das equipes, os membros de cada quarteto e as cores.
- questionsData: O banco de perguntas em formato JSON. Basta adicionar novas perguntas seguindo o mesmo padrão (pergunta, 4 opções, e a letra correta).

## 📄 Licença

Este projeto tem fins educacionais e acadêmicos (Projeto de Extensão). Sinta-se livre para usar, modificar e aplicar em suas próprias aulas!
