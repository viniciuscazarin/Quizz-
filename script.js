const quiz = [
  {
    q: "O que é uma linguagem de programação?",
    options: [
      "Um conjunto de regras e símbolos usados para escrever instruções para o computador",
      "Um aplicativo usado para editar textos",
      "Um programa para instalar drivers",
      "Um site para aprender lógica"
    ],
    correct: 0
  },
  {
    q: "Para que serve o JavaScript em páginas web?",
    options: [
      "Adicionar interatividade e lógica ao site",
      "Somente mudar cores e fontes",
      "Armazenar arquivos dentro do navegador",
      "Criar sistemas operacionais"
    ],
    correct: 0
  },
  {
    q: "O que significa CSS?",
    options: [
      "Cascading Style Sheets",
      "Control System Sheet",
      "Creative Style System",
      "Computer Styled Scripts"
    ],
    correct: 0
  },
  {
    q: "O que o HTML faz em um site?",
    options: [
      "Estrutura o conteúdo da página (textos, botões, imagens)",
      "Deixa o site mais rápido",
      "Compila o código JavaScript",
      "Gerencia arquivos do servidor"
    ],
    correct: 0
  },
  {
    q: "O que é uma variável?",
    options: [
      "Um espaço na memória usado para armazenar valores",
      "Um tipo de erro no programa",
      "Um estilo visual para botões",
      "Um arquivo que contém imagens"
    ],
    correct: 0
  },
  {
    q: "Para que serve o comando console.log() no JavaScript?",
    options: [
      "Mostrar mensagens no console para testes e depuração",
      "Alterar a cor do site",
      "Criar variáveis automaticamente",
      "Apagar o histórico de execução"
    ],
    correct: 0
  }
];

let index = 0;
let score = 0;

const qEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");

function loadQuestion() {
  const q = quiz[index];
  qEl.textContent = q.q;
  optionsEl.innerHTML = "";
  nextBtn.style.display = "none";

  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.classList.add("option");
    btn.onclick = () => select(i);
    optionsEl.appendChild(btn);
  });
}

function select(i) {
  const correct = quiz[index].correct;
  const buttons = document.querySelectorAll(".option");

  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === correct) btn.style.background = "green";
    if (idx === i && i !== correct) btn.style.background = "red";
  });

  if (i === correct) score++;
  nextBtn.style.display = "block";
}

nextBtn.onclick = () => {
  index++;
  if (index >= quiz.length) {
    qEl.textContent = "Fim do quiz!";
    optionsEl.innerHTML = "";
    nextBtn.style.display = "none";
    document.getElementById("score").style.display = "block";
    document.getElementById("score").textContent =
      `Sua pontuação: ${score}/${quiz.length}`;
  } else {
    loadQuestion();
  }
};

loadQuestion();
