// Novelinha AI — gerador de episódios de 1 minuto (6 cenas de 10s)
const TEMAS = {
  "Celular misterioso": {
    gancho: "O celular vibrou às 3 da manhã... e o nome na tela fez ela gelar.",
    cenas: [
      ["Ela acorda com o celular vibrando no escuro e lê a mensagem, olhos arregalados.", "Não... não pode ser ele."],
      ["Close no rosto dela, respiração acelerada, ela relê a mensagem em voz alta.", "\"Saudade de você. Me encontra onde tudo começou.\""],
      ["Ela levanta, anda pela sala pensando, olha uma foto antiga na estante.", "Depois de dois anos? Por que agora?"],
      ["Ela digita uma resposta, apaga, digita de novo, dedo tremendo sobre o enviar.", "Se eu responder, não tem volta."],
      ["Ela aperta enviar. Silêncio. O celular vibra na hora com a resposta.", "Ele respondeu... já?!"],
      ["Close na tela, ela cobre a boca chocada. Corte no clímax.", "\"Eu nunca fui embora. Olha pela janela.\""]
    ],
    pergunta: "Você responderia ou bloquearia? Comenta aí 👇"
  },
  "Segredo da vizinha": {
    gancho: "Ela ouviu o próprio nome atrás da parede... e o que veio depois mudou tudo.",
    cenas: [
      ["Ela encosta o ouvido na parede ao ouvir o próprio nome na conversa da vizinha.", "Espera... estão falando de mim?"],
      ["Close no rosto dela, expressão mudando de curiosidade para choque.", "Não acredito que ela contou isso pra todo mundo."],
      ["Ela anda pela sala, pega o celular e liga para a melhor amiga.", "Você sabia disso e não me contou?!"],
      ["Silêncio do outro lado da linha. Ela senta devagar no sofá.", "Então é verdade..."],
      ["Batida na porta. Ela olha para a porta, sem coragem de abrir.", "Quem é?"],
      ["Ela abre a porta devagar e congela. Corte no clímax.", "Você?!"]
    ],
    pergunta: "Quem você acha que está na porta? Comenta aí 👇"
  },
  "O reencontro": {
    gancho: "Ela entrou no café e deu de cara com o ex que jurou nunca mais ver.",
    cenas: [
      ["Ela entra no café sorrindo e congela ao ver alguém na mesa do canto.", "Não... hoje não."],
      ["Ele levanta, sorri sem jeito, ela tenta disfarçar e ajeita o cabelo.", "Oi... quanto tempo."],
      ["Os dois sentados, silêncio constrangedor, ela mexe no copo sem olhar para ele.", "Você tá bem? De verdade?"],
      ["Ele mostra uma foto antiga no celular, ela ri sem querer e depois fica séria.", "Você guardou isso até hoje?"],
      ["Ela levanta para ir embora, ele segura a mão dela com cuidado.", "Espera. Só me ouve uma vez."],
      ["Close nos dois se olhando, ela prestes a responder. Corte no clímax.", "Então fala. Você tem um minuto."]
    ],
    pergunta: "Ela deve ouvir ou ir embora? Comenta aí 👇"
  },
  "Promoção relâmpago": {
    gancho: "Ela achou o produto dos sonhos com o preço baixado... mas tinha um problema.",
    cenas: [
      ["Ela rola o celular e para de repente, olhos brilhando para a tela.", "Gente, o preço baixou!"],
      ["Close nela mostrando a tela para a câmera, animada.", "Eu tava esperando isso há semanas!"],
      ["Ela clica para comprar e o sorriso some ao ver a tela.", "Não... esgotou bem na minha vez?"],
      ["Ela atualiza a página várias vezes, ansiosa.", "Volta, volta, volta..."],
      ["A página carrega de novo e ela grita de alegria.", "VOLTOU! Corre!"],
      ["Ela aponta para o carrinho laranja sorrindo. Corte com chamada.", "Clica no carrinho antes que acabe de novo!"]
    ],
    pergunta: "Você já perdeu uma promoção assim? Comenta aí 👇"
  },
  "Carta antiga": {
    gancho: "Dentro do livro da avó tinha uma carta que nunca foi entregue.",
    cenas: [
      ["Ela folheia um livro antigo e uma carta amarelada cai no colo dela.", "O que é isso?"],
      ["Close nela lendo, mão na boca, olhos marejados.", "\"Para o amor da minha vida, que eu nunca tive coragem...\""],
      ["Ela olha uma foto antiga da avó na estante e sorri triste.", "Vó, por que você nunca entregou?"],
      ["Ela procura o endereço no envelope e arregala os olhos.", "Esse endereço... é aqui do lado."],
      ["Ela pega a bolsa e sai decidida, carta na mão.", "Eu vou entregar por você, vó."],
      ["Ela para em frente a uma porta, respira fundo e levanta a mão para bater. Corte no clímax.", "É agora."]
    ],
    pergunta: "Ela deve bater na porta? Comenta aí 👇"
  }
};

const CHECKLIST = [
  "Gerar as 6 cenas no gerador de vídeo, sempre em 9:16 (vertical)",
  "Usar a mesma descrição da protagonista em todas as cenas",
  "Juntar as cenas na ordem no CapCut ou no editor do TikTok",
  "Colocar legendas automáticas e conferir os nomes",
  "Adicionar um som em alta do dia em volume baixo, sem cobrir as falas",
  "Texto na tela nos 3 primeiros segundos com o gancho do episódio",
  "Fixar a pergunta nos comentários e responder quem comentar",
  "Postar no pico da noite (por volta das 19h30) e já deixar a parte seguinte pronta"
];

let temaAtual = Object.keys(TEMAS)[0];
let episodioAtual = null;

const $ = id => document.getElementById(id);

function montarTemas() {
  const caixa = $("temas");
  caixa.innerHTML = "";
  Object.keys(TEMAS).forEach(nome => {
    const b = document.createElement("button");
    b.className = "tema" + (nome === temaAtual ? " ativo" : "");
    b.textContent = nome;
    b.onclick = () => { temaAtual = nome; montarTemas(); };
    caixa.appendChild(b);
  });
}

function promptCena(acao, fala) {
  const prot = $("protagonista").value.trim();
  const segundo = $("segundo").value.trim();
  const cenario = $("cenario").value.trim();
  let p = `Vídeo vertical 9:16, 10 segundos, estilo novela brasileira realista. Personagem: ${prot}`;
  if (segundo) p += ` Segundo personagem: ${segundo}`;
  p += ` Cenário: ${cenario}. Ação: ${acao}`;
  p += ` Ela fala em português brasileiro, olhando para a câmera nos momentos certos: "${fala}"`;
  p += " Expressões naturais, luz quente, câmera estável, sem texto na tela, sem marca d'água.";
  return p;
}

function gerar() {
  const tema = TEMAS[temaAtual];
  const titulo = $("titulo").value.trim() || temaAtual;
  const parte = $("parte").value;
  const cenas = tema.cenas.map(([acao, fala], i) => ({
    numero: i + 1,
    tempo: `${i * 10}s–${(i + 1) * 10}s`,
    acao, fala,
    prompt: promptCena(acao, fala)
  }));
  episodioAtual = { titulo, parte, tema: temaAtual, gancho: tema.gancho, pergunta: tema.pergunta, cenas, criadoEm: new Date().toISOString() };
  mostrar(episodioAtual);
}

function legendaTikTok(ep) {
  return `${ep.titulo} — ${ep.parte} 🎬\n${ep.gancho}\n${ep.pergunta}\nQuer a continuação? Segue pra não perder a próxima parte!\n#novelinha #novela #historia #tiktokbrasil #parte1`;
}

function mostrar(ep) {
  const r = $("resultado");
  let html = `<h3>${ep.titulo} — ${ep.parte}</h3><p><strong>Gancho (texto na tela, 0–3s):</strong> ${ep.gancho}</p>`;
  ep.cenas.forEach(c => {
    html += `<div class="cena"><h3>Cena ${c.numero} <span class="tempo">${c.tempo}</span></h3>
      <p>${c.acao}</p><p class="fala">Fala: ${c.fala}</p>
      <p><strong>Prompt pronto pra colar no gerador:</strong></p>
      <div class="prompt">${c.prompt}</div>
      <button onclick="copiar(this)" data-texto="${encodeURIComponent(c.prompt)}">Copiar prompt</button></div>`;
  });
  html += `<p><strong>Legenda do TikTok:</strong></p><div class="legenda">${legendaTikTok(ep)}</div>
    <button onclick="copiar(this)" data-texto="${encodeURIComponent(legendaTikTok(ep))}">Copiar legenda</button>
    <button class="principal" onclick="salvar()">Salvar episódio</button>
    <button onclick="exportar()">Exportar roteiro (.txt)</button>`;
  r.innerHTML = html;
  r.scrollIntoView({ behavior: "smooth" });
}

function copiar(botao) {
  navigator.clipboard.writeText(decodeURIComponent(botao.dataset.texto)).then(() => {
    const original = botao.textContent;
    botao.textContent = "Copiado ✓";
    setTimeout(() => botao.textContent = original, 1500);
  });
}

function salvar() {
  if (!episodioAtual) return;
  const salvos = JSON.parse(localStorage.getItem("novelinha-episodios") || "[]");
  salvos.unshift(episodioAtual);
  localStorage.setItem("novelinha-episodios", JSON.stringify(salvos));
  listarSalvos();
  alert("Episódio salvo neste navegador.");
}

function exportar() {
  if (!episodioAtual) return;
  const ep = episodioAtual;
  let txt = `${ep.titulo} — ${ep.parte}\nGancho: ${ep.gancho}\n\n`;
  ep.cenas.forEach(c => { txt += `Cena ${c.numero} (${c.tempo})\nAção: ${c.acao}\nFala: ${c.fala}\nPrompt: ${c.prompt}\n\n`; });
  txt += `Legenda do TikTok:\n${legendaTikTok(ep)}\n`;
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([txt], { type: "text/plain;charset=utf-8" }));
  a.download = `novelinha-${ep.titulo.toLowerCase().replace(/\s+/g, "-")}.txt`;
  a.click();
}

function listarSalvos() {
  const salvos = JSON.parse(localStorage.getItem("novelinha-episodios") || "[]");
  const caixa = $("salvos");
  if (!salvos.length) { caixa.innerHTML = '<p class="ajuda">Nenhum episódio salvo ainda. Gere um roteiro e clique em salvar.</p>'; return; }
  caixa.innerHTML = salvos.map((ep, i) =>
    `<div class="salvo"><span><strong>${ep.titulo}</strong> — ${ep.parte} (${ep.tema})</span>
     <span><button onclick="abrir(${i})">Abrir</button><button onclick="excluir(${i})">Excluir</button></span></div>`).join("");
}

function abrir(i) {
  const salvos = JSON.parse(localStorage.getItem("novelinha-episodios") || "[]");
  episodioAtual = salvos[i];
  mostrar(episodioAtual);
}

function excluir(i) {
  const salvos = JSON.parse(localStorage.getItem("novelinha-episodios") || "[]");
  salvos.splice(i, 1);
  localStorage.setItem("novelinha-episodios", JSON.stringify(salvos));
  listarSalvos();
}

$("gerar").onclick = gerar;
$("surpresa").onclick = () => {
  const nomes = Object.keys(TEMAS);
  temaAtual = nomes[Math.floor(Math.random() * nomes.length)];
  montarTemas(); gerar();
};
$("checklist").innerHTML = CHECKLIST.map(item =>
  `<li><label><input type="checkbox"> ${item}</label></li>`).join("");
montarTemas();
listarSalvos();
