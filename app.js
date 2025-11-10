document.addEventListener('DOMContentLoaded', () => {
  const pages = document.querySelectorAll('.quiz-page');
  const finishBtn = document.getElementById('finishQuiz');
  const paymentContainer = document.getElementById('payment');
  let currentPage = 0;

  function showPage(index) {
    pages.forEach((page, i) => {
      if (i === index) page.classList.remove('hidden');
      else page.classList.add('hidden');
    });
  }

  // Inicializa na primeira página
  showPage(currentPage);

  // Botões "Próxima"
  const nextButtons = document.querySelectorAll('.next-btn');
  nextButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      currentPage++;
      showPage(currentPage);
    });
  });

  // Botão Finalizar Quiz
  finishBtn.addEventListener('click', () => {
    document.getElementById('quiz').classList.add('hidden');
    paymentContainer.classList.remove('hidden');
  });
});