//Fiz um fundo com cor editavel por que não me decidi ainda
const corDoFundo = "#6b89c0";
document.querySelector(".bg").style.backgroundColor = corDoFundo;


const survivors = [
  //Survivors
  { id: 0, nome: "Shedletsky", descricao: "Culpe o John!", imagem: "/char1.png" },
  { id: 1, nome: "Noob", descricao: "Olá! isso não pode piorar, né?", imagem: "/char2.png" },
  { id: 2, nome: "Elliot", descricao: "Pizza! Pizza!", imagem: "/char3.png" },
  { id: 3, nome: "Builderman", descricao: "Bem-vindo ao Roblox!", imagem: "/char4.png" },
  { id: 4, nome: "007n7", descricao: "Toda sua base pertence a mim.", imagem: "/char5.png" },
  { id: 5, nome: "Two Time", descricao: "Sombras morrem em dobro...", imagem: "/char6.png" },
  { id: 6, nome: "Guest 1337", descricao: "Seja forte. Sempre seja forte.", imagem: "/char7.png" },
  { id: 7, nome: "Taph", descricao: "BOOM BOOM BOOM!", imagem: "/char8.png" },
  { id: 8, nome: "Dusekkar", descricao: "A poderosa mão do destino fez a cama do meu futuro, e cabe a mim deitar nela.", imagem: "/char9.png" },
  { id: 9, nome: "Chance", descricao: "99% dos apostadores param antes de ganhar uma grande fortuna.", imagem: "/char10.png" },
  { id: 10, nome: "Veeronica", descricao: "Tee Vee para todos!", imagem: "/char11.png" },
];

const killers = [
  //Killers
  { id: 0, nome: "Slasher", descricao: "Ki ki... Ma ma...", imagem: "/killer1.png" },
  { id: 1, nome: "C00lkidd", descricao: "[JOIN TEAM C00LKIDD TODAY!]", imagem: "/killer2.png" },
  { id: 2, nome: "John Doe", descricao: "Não jogue Roblox em 18 de março.", imagem: "/killer3.png" },
  { id: 3, nome: "Noli", descricao: "Esse objeto das trevas eu reconheço como meu.", imagem: "/killer4.png" },
  { id: 4, nome: "1x1x1x1", descricao: "Então, em uma nota de rodapé, ele menciona o maligno 1x1x1x1.", imagem: "/killer5.png" },
  { id: 5, nome: "Guest 666", descricao: "Eu me tornei aquele rumor assombrado. ele me mudou e me forçou a jogar seus jogos.", imagem: "/killer6.png" },
];


//Apartir desse ponto, eu precisei de ajuda.

const charNameEl = document.getElementById('char-name');
const charDescEl = document.getElementById('char-desc');
const charImgEl = document.getElementById('char-img');
const survivorTabsContainer = document.getElementById('survivor-tabs');
const killerTabsContainer = document.getElementById('killer-tabs');

let activeTab = null;

//Função pra mostrar as infos do personagem
function displayCharacterInfo(personagem) {
  charNameEl.textContent = personagem.nome;
  charDescEl.textContent = personagem.descricao;
  charImgEl.src = personagem.imagem;
}

//Função que cria as abas de personagem
function createTabs() {
  //Cria abas de survivors
  survivors.forEach(survivor => {
    const tab = document.createElement('div');
    tab.className = 'char-tab survivor-tab';
    tab.style.backgroundImage = `url('${survivor.imagem}')`;
    tab.dataset.id = survivor.id;
    tab.dataset.type = 'survivor';
    survivorTabsContainer.appendChild(tab);
  });

  //Cria abas de killers
  killers.forEach(killer => {
    const tab = document.createElement('div');
    tab.className = 'char-tab killer-tab';
    tab.style.backgroundImage = `url('${killer.imagem}')`;
    tab.dataset.id = killer.id;
    tab.dataset.type = 'killer';
    killerTabsContainer.appendChild(tab);
  });
}

//Event Listener para o clique nas abas
document.querySelector('.selection-container').addEventListener('click', (event) => {
  const tab = event.target.closest('.char-tab');
  if (!tab) return; //Se não clicou numa aba, ignora

  const charId = parseInt(tab.dataset.id);
  const charType = tab.dataset.type;

  let personagem;
  if (charType === 'survivor') {
    personagem = survivors.find(s => s.id === charId);
  } else {
    personagem = killers.find(k => k.id === charId);
  }

  if (personagem) {
    displayCharacterInfo(personagem);

    //Atualiza a aba ativa
    if (activeTab) {
      activeTab.classList.remove('active');
    }
    tab.classList.add('active');
    activeTab = tab;
  }
});


// --- INICIALIZAÇÃO ---

//Gera as abas na tela
createTabs();

//Mostra o primeiro survivor como padrão e ativa a primeira aba
if (survivors.length > 0) {
    const firstSurvivor = survivors[0];
    displayCharacterInfo(firstSurvivor);
    
    //Ativa a primeira aba de survivor
    const firstTab = document.querySelector('.survivor-tab[data-id="0"]');
    if(firstTab){
        firstTab.classList.add('active');
        activeTab = firstTab;
    }
}