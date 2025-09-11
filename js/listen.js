document.getElementById("control").addEventListener("click", async function (event) {
  event.preventDefault();

  const container = document.getElementById("control");

  const DeezerAPIUrl = `https://api.deezer.com/search/track?q=${termo}`;
  const url = `https://corsproxy.io/?${encodeURIComponent(DeezerAPIUrl)}`;

  try{
    
  }catch (error){
    console.error("Erro ao buscar audio na API: ", error);
  }

})