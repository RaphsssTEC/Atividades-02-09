const imagens = [
    'assets/image01.webp',
    'assets/image02.jpg',
    'assets/image03.webp',
    'assets/image04.jpg',
    'assets/image05.jpg',
  ];
  
  const inputQuantidade = document.getElementById('quantidade');
  const botaoMostrar = document.getElementById('mostrarBtn');
  const container = document.getElementById('imagensContainer');
  
  botaoMostrar.onclick = () => {
    let qtd = parseInt(inputQuantidade.value);
    if (isNaN(qtd) || qtd < 1 || qtd > 5) {
      alert('Informe um número válido (> 0 e < 5)');
      return;
    }
    if (qtd > imagens.length) qtd = imagens.length;
  
    container.innerHTML = ''; // Limpa imagens anteriores
  
    for (let i = 0; i < qtd; i++) {
      const img = document.createElement('img');
      img.src = imagens[i];
      img.alt = `Imagem ${i + 1}`;
      container.appendChild(img);

    }
  };
  