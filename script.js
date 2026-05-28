


const botaoTema = document.getElementById('botaoTema');

// Função para aplicar tema salvo
function aplicarTema() {
  const temaAtual = localStorage.getItem('tema');
  if (temaAtual === 'dark') {
    document.body.classList.add('dark');
    botaoTema.textContent = '☀️'; // Mostrar "sol" se dark
  } else {
    document.body.classList.remove('dark');
    botaoTema.textContent = '🌙'; // Mostrar "lua" se claro
  }
}

// Evento para alternar temas
botaoTema.addEventListener('click', () => {
  const temaAtual = localStorage.getItem('tema');
  const novoTema = temaAtual === 'dark' ? 'light' : 'dark';
  localStorage.setItem('tema', novoTema);
  aplicarTema();
});

// Aplica ao carregar
aplicarTema();
