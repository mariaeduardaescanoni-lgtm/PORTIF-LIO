const htmlElement = document.documentElement;
const themeToggleBtn = document.getElementById('theme-toggle');
const header = document.getElementById('main-header');

// 1. Aplica o tema salvo ao carregar qualquer uma das 3 páginas
const savedTheme = localStorage.getItem('portfolio-theme') || 'light';
aplicarTema(savedTheme);

function aplicarTema(tema) {
  htmlElement.setAttribute('data-theme', tema);
  localStorage.setItem('portfolio-theme', tema);
  if (themeToggleBtn) {
    themeToggleBtn.textContent = tema === 'dark' ? '☀️' : '🌙';
  }
}

if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', () => {
    const temaAtual = htmlElement.getAttribute('data-theme');
    const novoTema = temaAtual === 'light' ? 'dark' : 'light';
    aplicarTema(novoTema);
  });
}

// 2. Transforma o header em caixa oval com blur ao rolar
function atualizarHeaderScroll() {
  if (window.scrollY > 40) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', atualizarHeaderScroll);
atualizarHeaderScroll();

// 3. Garante que a aba da página atual fique sempre em negrito (.active)
const paginaAtual = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-link').forEach((link) => {
  const destino = link.getAttribute('href');
  if (destino === paginaAtual) {
    link.classList.add('active');
  } else {
    link.classList.remove('active');
  }
});

// =========================================
// 5. DADOS DOS PROJETOS E TO-DO LIST COM SENHA
// =========================================
const projetosData = {
  'projeto-1': {
    titulo: 'Portfólio Pessoal',
    repo: 'https://github.com/mariaeduardaescanoni-lgtm',
    intro: 'Este projeto consiste no desenvolvimento do meu primeiro portfólio web completo, criado para reunir minha trajetória acadêmica, certificados e aplicações práticas.',
    concepcao: 'A ideia surgiu da necessidade de ter uma vitrine digital autoral no 1º período da faculdade, unindo identidade visual marcante com código limpo sem depender de frameworks pesados.',
    funcionalidades: [
      'Alternância dinâmica entre Modo Claro e Modo Escuro com persistência no navegador.',
      'Header fixo que se transforma em pílula flutuante com efeito de desfoque (blur) ao rolar.',
      'Seção de perfil responsiva de ponta a ponta com moldura adaptável ao texto.',
      'Carrossel horizontal interativo para exibição de certificados acadêmicos.',
      'Sistema de gerenciamento de progresso dos projetos protegido por senha.'
    ],
    todosIniciais: [
      { texto: 'Estruturar páginas HTML semânticas', concluida: true },
      { texto: 'Implementar paletas claro e escuro', concluida: true },
      { texto: 'Criar carrossel de certificados', concluida: true },
      { texto: 'Adicionar fotos reais dos projetos', concluida: false }
    ]
  },
  'projeto-2': {
    titulo: 'Gerenciador de Tarefas',
    repo: 'https://github.com/mariaeduardaescanoni-lgtm',
    intro: 'Uma aplicação web prática para organizar entregas da faculdade, prazos de estudo e metas semanais em uma interface simples e direta.',
    concepcao: 'Projetado para praticar manipulação do DOM e eventos em JavaScript puro, transformando listas comuns em um painel visual de produtividade.',
    funcionalidades: [
      'Adição rápida de novas tarefas com validação de campo vazio.',
      'Marcação de conclusão com atualização visual instantânea.',
      'Filtro entre tarefas pendentes, concluídas e todas.',
      'Armazenamento automático no localStorage para não perder dados ao fechar a aba.',
      'Contador dinâmico de atividades restantes no dia.'
    ],
    todosIniciais: [
      { texto: 'Criar layout da lista de tarefas', concluida: true },
      { texto: 'Programar adição e remoção de itens', concluida: true },
      { texto: 'Implementar filtros de status', concluida: false },
      { texto: 'Testar responsividade no celular', concluida: false }
    ]
  },
  'projeto-3': {
    titulo: 'Calculadora Acadêmica',
    repo: 'https://github.com/mariaeduardaescanoni-lgtm',
    intro: 'Ferramenta criada para ajudar estudantes a calcular médias ponderadas e descobrir a nota mínima necessária na avaliação final.',
    concepcao: 'Nascida de uma necessidade real do dia a dia universitário, aplicando estruturas condicionais e funções matemáticas em JavaScript.',
    funcionalidades: [
      'Cálculo automático de média simples e ponderada por disciplina.',
      'Simulador de nota necessária para aprovação direta.',
      'Feedback visual imediato indicando status de aprovado ou exame final.',
      'Botão de limpeza rápida para simular múltiplas matérias.',
      'Interface acessível com alto contraste em ambos os temas.'
    ],
    todosIniciais: [
      { texto: 'Definir fórmulas de média da faculdade', concluida: true },
      { texto: 'Construir formulário de notas', concluida: false },
      { texto: 'Exibir resultado colorido na tela', concluida: false }
    ]
  }
};

// Função que busca as tarefas salvas no localStorage (ou usa as iniciais)
function obterTodos(projectId) {
  const salvo = localStorage.getItem(`todos-${projectId}`);
  if (salvo) {
    return JSON.parse(salvo);
  }
  return projetosData[projectId].todosIniciais;
}

// Função que salva as tarefas atualizadas no localStorage
function salvarTodos(projectId, lista) {
  localStorage.setItem(`todos-${projectId}`, JSON.stringify(lista));
}

// Calcula a porcentagem de progresso (0 a 100)
function calcularPorcentagem(lista) {
  if (!lista || lista.length === 0) return 0;
  const concluidas = lista.filter((item) => item.concluida).length;
  return Math.round((concluidas / lista.length) * 100);
}

// 5A. Atualiza as barras de progresso nos cards da página projects.html
document.querySelectorAll('.project-card').forEach((card) => {
  const id = card.getAttribute('data-project-id');
  if (projetosData[id]) {
    const lista = obterTodos(id);
    const pct = calcularPorcentagem(lista);
    card.querySelector('.progress-text').textContent = `${pct}%`;
    card.querySelector('.progress-bar-fill').style.width = `${pct}%`;
  }
});

// 5B. Lógica da página project-detail.html
const detailTitle = document.getElementById('detail-title');

if (detailTitle) {
  // Lê o "?id=projeto-1" da URL
  const params = new URLSearchParams(window.location.search);
  const currentId = params.get('id') || 'projeto-1';
  const projeto = projetosData[currentId] || projetosData['projeto-1'];

  // Preenche os textos da página
  detailTitle.textContent = projeto.titulo;
  document.getElementById('detail-repo').href = projeto.repo;
  document.getElementById('detail-intro').textContent = projeto.intro;
  document.getElementById('detail-conception').textContent = projeto.concepcao;

  const featuresList = document.getElementById('detail-features');
  featuresList.innerHTML = '';
  projeto.funcionalidades.forEach((func) => {
    const li = document.createElement('li');
    li.textContent = func;
    featuresList.appendChild(li);
  });

  // Controle da To-Do List e Senha
  let isUnlocked = false;
  let todos = obterTodos(currentId);

  const unlockBtn = document.getElementById('unlock-todo-btn');
  const addForm = document.getElementById('add-todo-form');
  const newInput = document.getElementById('new-todo-input');
  const todoListEl = document.getElementById('todo-list');
  const progressText = document.getElementById('detail-progress-text');
  const progressFill = document.getElementById('detail-progress-fill');

  function renderizarTodos() {
    todoListEl.innerHTML = '';

    todos.forEach((item, index) => {
      const li = document.createElement('li');
      li.className = `todo-item ${item.concluida ? 'done' : ''}`;

      const label = document.createElement('label');
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = item.concluida;
      checkbox.disabled = !isUnlocked; // Bloqueado enquanto não digitar a senha

      checkbox.addEventListener('change', () => {
        todos[index].concluida = checkbox.checked;
        salvarTodos(currentId, todos);
        renderizarTodos();
      });

      const span = document.createElement('span');
      span.textContent = item.texto;

      label.appendChild(checkbox);
      label.appendChild(span);
      li.appendChild(label);

      // Botão de excluir tarefa só aparece quando desbloqueado
      if (isUnlocked) {
        const delBtn = document.createElement('button');
        delBtn.textContent = '✕';
        delBtn.className = 'btn-delete-todo';
        delBtn.title = 'Remover tarefa';
        delBtn.addEventListener('click', () => {
          todos.splice(index, 1);
          salvarTodos(currentId, todos);
          renderizarTodos();
        });
        li.appendChild(delBtn);
      }

      todoListEl.appendChild(li);
    });

    // Atualiza barra de progresso na página de detalhes
    const pct = calcularPorcentagem(todos);
    progressText.textContent = `${pct}%`;
    progressFill.style.width = `${pct}%`;
  }

  // Botão que exige a senha "portifólio"
  unlockBtn.addEventListener('click', () => {
    if (isUnlocked) {
      isUnlocked = false;
      unlockBtn.textContent = '🔒 Editar To-Do List';
      addForm.classList.add('hidden');
      renderizarTodos();
      return;
    }

    const senhaDigitada = prompt('Digite a senha para editar a To-Do List:');
    if (senhaDigitada === 'portifolio') {
      isUnlocked = true;
      unlockBtn.textContent = '🔓 Modo Edição Ativo (Bloquear)';
      addForm.classList.remove('hidden');
      renderizarTodos();
    } else if (senhaDigitada !== null) {
      alert('Senha incorreta! Apenas a autora pode alterar o progresso.');
    }
  });

  // Adicionar nova tarefa quando desbloqueado
  addForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const texto = newInput.value.trim();
    if (texto && isUnlocked) {
      todos.push({ texto: texto, concluida: false });
      salvarTodos(currentId, todos);
      newInput.value = '';
      renderizarTodos();
    }
  });

  // Renderiza a lista pela primeira vez ao abrir a página
  renderizarTodos();
}