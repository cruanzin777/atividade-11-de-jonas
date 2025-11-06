
  //pega o valor link e enfia na resposta
  async function chamar() {
        const id = Math.floor(Math.random() * 50);
         const resposta = `https://api.disneyapi.dev/character/${id}`;
          const respost = await fetch(resposta);
          const objeto = await respost.json();
          const personagem = objeto.data;
          document.getElementById(
                    "personagem"
          ).innerHTML = `<img src="${personagem.imageUrl}">`;
          document.getElementById(
                    "nome"
          ).innerHTML=`Nome do Personagem: ${personagem.name}`;
  }