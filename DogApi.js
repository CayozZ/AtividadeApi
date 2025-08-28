async function loadDog() {
    try {
      const response = await fetch("https://dog.ceo/api/breeds/image/random");
      const data = await response.json();
      document.getElementById("dog-img").src = data.message;
    } catch (error) {
      console.error("Erro ao carregar imagem do cachorro 😢", error);
    }
  }