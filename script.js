function enviarWhatsapp(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const telefone = '5554991675175';
    const mensagem = document.getElementById("mensagem").value;
    console.log(nome.value);

    const texto = `Olá! Me chamo ${nome} e gostaria de tirar algumas dúvidas: ${mensagem}`;
    const msgformatada = encodeURIComponent(texto);

    console.log('ate aqui deu certo');
    const url = `https://api.whatsapp.com/send?phone=${telefone}&text=${msgformatada}`;
    console.log(url);
    window.open(url, '_blank');
}

const campoPesquisa = document.getElementById('campo-pesquisa');
const botaoPesquisar = document.getElementById('btn-pesquisar');

const buscas = [
    { nome: "A linha de frente perto de St Quentin", link: "index.html#1" },
    { nome: "A revolta", link: "index.html#2" },
    { nome: "Autorretrato", link: "index.htm#3" },
    { nome: "Ciência contra o Obscurantismo", link: "index.html#4" },
    { nome: "Corrida de Seis Dias", link: "index.html#5" },
    { nome: "De onde para onde?", link: "index.html#6" },
    { nome: "Dinamismo da cabeça de uma mulher", link: "index.html#7" },
    { nome: "Dinamismo de um cachorro na coleira", link: "index.html#8" },
    { nome: "Dinamismo de um carro", link: "index.html#9" },
    { nome: "Memórias de uma noite", link: "index.html#10" },
    { nome: "Motim na Galeria", link: "index.html#11" },
    { nome: "O fim de um pirata do Seculo XX", link: "index.html#12" },
    { nome: "O norte e o Sul", link: "index.html#13" },
    { nome: "Paisagem urbana com cahminés", link: "index.html#14" },
    { nome: "Pessimismo e otimismo", link: "index.html#15" },
    { nome: "Time de Ação", link: "index.html#16" }
];

botaoPesquisar.addEventListener('click', function () {
    const termo = campoPesquisa.value.toLowerCase();

    const resultado = (buscas.find)(buscas =>
        buscas.nome.toLowerCase().includes(termo)
    );
    if (resultado) {
        window.location.href = resultado.link;
    } else {
        alert("Obra não encontrado!");
    }
});

campoPesquisa.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
        botaoPesquisar.click();
    }
});