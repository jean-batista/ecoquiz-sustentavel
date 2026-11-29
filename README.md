# 🌍 EcoQuiz Sustentável

## 🚀 Funcionalidades

- **Dinâmica em Equipes:** Estruturado para dividir a turma em grupos,
  estimulando o trabalho colaborativo e a tomada de decisão coletiva.
- **Tempo de Debate (Cronômetro Configurável):** Cada rodada conta com um
  temporizador configurável (padrão de 30 segundos) que bloqueia as alternativas
  enquanto a equipe discute a resposta em grupo, podendo iniciar de forma
  `"manual"` (permitindo que o mediador leia a questão antes de disparar o
  relógio) ou `"automatic"`.
- **Feedback Educativo (ODS 12):** Ao responder cada questão, o modal exibe o
  resultado da equipe acompanhado de uma explicação didática opcional
  (`explanation`) conectada ao consumo consciente e à sustentabilidade.
- **Sistema de Repasses (Estratégia):** Se uma equipe não souber a resposta,
  pode _"Passar a Vez"_. A pergunta roda entre os demais grupos e, caso todas
  recusem, retorna à equipe de origem.
- **Efeitos Sonoros 100% Offline:** Áudio sintetizado diretamente pelo navegador
  (via _Web Audio API_) para o cronômetro, acertos, erros, passagem de vez e
  fanfarra do pódio — sem depender de internet ou arquivos `.mp3` externos, com
  botão rápido de mudo na tela.
- **Placar Dinâmico e Persistente:** Pontuação atualizada em tempo real e salva
  automaticamente no `localStorage`, evitando perda de progresso caso a página
  seja recarregada.
- **Pódio e Celebração:** Ao final das rodadas, exibe automaticamente o ranking
  final das equipes com chuva de confetes.

---

## 💻 Tecnologias Utilizadas

- **React.js** (Context API e Hooks customizados para gerenciamento de estado e
  temporizador)
- **React Router DOM** (Navegação entre telas: Início, Equipes, Jogo e
  Resultado)
- **Tailwind CSS** (Estilização responsiva e temas dinâmicos por cor de equipe)
- **Lucide React** (Ícones)
- **Canvas Confetti** (Animação de celebração no pódio)
- **Web Audio API** (Sintetizador nativo para efeitos sonoros offline)
- **Vite** (Ambiente de desenvolvimento e build)

---

## 🛠️ Como rodar o projeto localmente

Siga os passos abaixo para executar o jogo na sua máquina:

1. **Clone o repositório:**

   ```bash
   git clone https://github.com/jean-batista/ecoquiz-sustentavel.git
   cd ecoquiz-sustentavel
   ```

2. **Instale as dependências:**

   ```bash
   npm install
   ```

3. **Configure os arquivos de dados (Pasta `database/`):** Como os arquivos
   ativos do jogo são ignorados pelo Git para facilitar personalizações locais
   por turma, crie cópias a partir dos arquivos de exemplo:

   ```bash
   cp database/config.example.json database/config.json
   cp database/teams.example.json database/teams.json
   cp database/questions.example.json database/questions.json
   ```

   _(No Windows PowerShell, utilize `copy` no lugar de `cp`.)_

4. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

---

## 📝 Como personalizar o jogo (`database/`)

Todas as regras, equipes e perguntas ficam desacopladas do código-fonte dentro
da pasta `database/`:

- **`database/config.json`:** Define o tempo de debate de cada pergunta
  (`questionTimerSeconds`), o modo de disparo do cronômetro (`timerMode`:
  `"manual"` ou `"automatic"`) e os valores de pontuação (`pointsCorrect` e
  `pointsIncorrect`).
- **`database/teams.json`:** Lista as equipes participantes (`id`, `name`,
  `score` e `color` — suportando `emerald`, `blue`, `lime`, `teal`, `orange`,
  `cyan`, `amber` e `fuchsia`).
- **`database/questions.json`:** Banco de questões contendo o enunciado
  (`question`), as 4 alternativas (`options`), a letra da resposta correta
  (`correctAnswer`) e, opcionalmente, o texto educativo exibido após a resposta
  (`explanation`).

> **Dica para aplicação em sala:** Caso altere `teams.json` ou `questions.json`
> após já ter iniciado uma partida de teste, clique em **"Voltar ao Início"** ou
> **"Jogar Novamente"** na tela final para limpar o estado salvo no
> `localStorage` e carregar os novos dados.

---

## 📄 Licença

Este projeto possui fins educacionais e acadêmicos (**Projeto de Extensão
Universitária**). Professores e escolas têm total liberdade para utilizar,
adaptar e aplicar a ferramenta em suas aulas!
