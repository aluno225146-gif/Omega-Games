window.addEventListener("scroll", function () {
  const header = document.querySelector("header");

  if (window.scrollY > 50) {
    header.classList.add("scroll");
  } else {
    header.classList.remove("scroll");
  }
});

const btnPesquisar = document.getElementById('btnPesquisar');
const meio = document.querySelector('.meio');

btnPesquisar.addEventListener('click', () => {
  meio.classList.toggle('search-active');
});

document.addEventListener('click', (e) => {
  if (!meio.contains(e.target)) {
    meio.classList.remove('search-active');
  }
});