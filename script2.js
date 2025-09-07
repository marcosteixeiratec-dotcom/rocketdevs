// animação de entrada do hero
window.addEventListener('DOMContentLoaded', () => {
  const conteudoHero = document.querySelector('.conteudo-hero');
  setTimeout(() => {
    conteudoHero.classList.add('show');
  }, 100);

  // Inicializa menu com "Contato" ativo
  const menuLinks = document.querySelectorAll('.menu-hero ul li a');
  const conteudoPrincipal = document.getElementById('conteudoPrincipal');
  const linhaAtiva = document.querySelector('.linha-ativa');

  menuLinks.forEach(link => {
    if (link.textContent.trim() === 'Contato') {
      link.parentElement.classList.add('ativo'); 
      conteudoPrincipal.innerHTML = `<h2>Contato</h2><p>Você pode nos contatar pelo e-mail: contato@rocketdevs.com</p>`;

      // Configura linha verde inicial
      const rect = link.getBoundingClientRect();
      const ulRect = link.parentElement.parentElement.getBoundingClientRect();
      linhaAtiva.style.left = `${rect.left - ulRect.left}px`;
      linhaAtiva.style.width = `${rect.width}px`;
    }
  });
});

// Conteúdos dinâmicos
const conteudoPrincipal = document.getElementById('conteudoPrincipal');
const menuLinks = document.querySelectorAll('.menu-hero ul li a');

const conteudos = {
  Contato: `
    <h2>Contato</h2>
    <p>Entre em contato conosco pelos botões abaixo:</p>

    <div class="botoes-contato-vertical">
      <a href="https://wa.me/5521993095611" target="_blank" class="btn-contato btn-whatsapp">
        <img src="whatsapp.png" width="30px">
        Whatsapp
      </a>

      <a href="https://instagram.com/rocketdevsoficial" target="_blank" class="btn-contato btn-instagram">
        <img src="instagram.png" width="30px">
        Instagram
      </a>

      <a href="mailto:marcosteixeiratec@gmail.com" class="btn-contato btn-email">
        <img src="email.png" width="30px">
        Email
      </a>

      <a href="tel:+5521993095611" class="btn-contato btn-ligar">
        <img src="phone-call.png" width="30px">
        Ligar
      </a>
    </div>
  `,
  Galeria: `
    <div class="galeria-grid">
      <img src="wall.jpg" alt="Imagem 1">
      <img src="wall.jpg" alt="Imagem 2">
      <img src="wall.jpg" alt="Imagem 3">
      <img src="wall.jpg" alt="Imagem 4">
      <img src="wall.jpg" alt="Imagem 5">
      <img src="wall.jpg" alt="Imagem 6">
    </div>
  `,  Sobre: `
  <h2>Quem sou eu?</h2>
  <div class="sobre-container">
    <div class="sobre-texto">
      <p>Olá! Eu sou <strong>Marcos Teixeira</strong>, tenho 30 anos e sou <strong>programador e designer</strong>.</p>
      <p>Minha paixão é criar projetos minimalistas e funcionais, unindo design e tecnologia para entregar experiências únicas.</p>
      <p>Tenho experiência em desenvolvimento web, design gráfico, interfaces intuitivas e usabilidade. Gosto de transformar ideias em produtos digitais que encantam e facilitam a vida das pessoas.</p>
      <p>Além disso, acredito que simplicidade é a chave do sucesso. Por isso, busco sempre soluções práticas e elegantes, com atenção aos detalhes e qualidade em cada projeto.</p>
      <p>Quando não estou codando ou criando designs, gosto de estudar novas tecnologias, tocar guitarra e explorar conceitos de design minimalista.</p>
    </div>
    <div class="sobre-foto">
      <img src="perfil.jpg" alt="Foto Marcos Teixeira">
    </div>
  </div>
`
};




// Formulário de contato
document.addEventListener('submit', function(e) {
  if(e.target && e.target.id === 'formContato') {
    e.preventDefault();
    alert('Mensagem enviada com sucesso!');
    e.target.reset();
  }
});












// Lightbox para galeria
function initLightbox() {
  const galeriaImgs = document.querySelectorAll('.galeria-grid img');

  // Cria overlay
  const overlay = document.createElement('div');
  overlay.classList.add('lightbox-overlay');
  document.body.appendChild(overlay);

  const imgOverlay = document.createElement('img');
  overlay.appendChild(imgOverlay);

  galeriaImgs.forEach(img => {
    img.addEventListener('click', () => {
      imgOverlay.src = img.src;
      overlay.classList.add('show');
    });
  });

  // Fecha ao clicar fora da imagem
  overlay.addEventListener('click', (e) => {
    if (e.target !== imgOverlay) {
      overlay.classList.remove('show');
    }
  });
}

// Inicializa lightbox após carregar conteúdo da galeria
function atualizarGaleria() {
  const conteudoPrincipal = document.getElementById('conteudoPrincipal');
  if (conteudoPrincipal.innerHTML.includes('galeria-grid')) {
    setTimeout(initLightbox, 100); // garante que o DOM esteja atualizado
  }
}

// Modifique a parte do click do menu para chamar atualizarGaleria()
menuLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const menuSelecionado = link.textContent.trim();

    // remove classe ativo de todos os li
    menuLinks.forEach(l => l.parentElement.classList.remove('ativo'));
    
    // adiciona classe ativo no li clicado
    link.parentElement.classList.add('ativo');

    // fade no conteúdo
    conteudoPrincipal.style.opacity = 0;
    setTimeout(() => {
      conteudoPrincipal.innerHTML = conteudos[menuSelecionado] || '<p>Conteúdo não disponível.</p>';
      conteudoPrincipal.style.opacity = 1;

      // Se for galeria, inicializa lightbox
      atualizarGaleria();
    }, 200);
  });
});











// Inicializa menu com Contato ativo
window.addEventListener('DOMContentLoaded', () => {
  menuLinks.forEach(link => {
    if(link.textContent.trim() === 'Contato') {
      link.parentElement.classList.add('ativo');
      conteudoPrincipal.innerHTML = conteudos['Contato'];
    }
  });
});

// Adiciona clique aos menus
menuLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const menuSelecionado = link.textContent.trim();

    // Remove ativo de todos
    menuLinks.forEach(l => l.parentElement.classList.remove('ativo'));
    // Adiciona ativo ao clicado
    link.parentElement.classList.add('ativo');

    // Fade no conteúdo
    conteudoPrincipal.style.opacity = 0;
    setTimeout(() => {
      conteudoPrincipal.innerHTML = conteudos[menuSelecionado] || '<p>Conteúdo não disponível.</p>';
      conteudoPrincipal.style.opacity = 1;
    }, 200);
  });
});
