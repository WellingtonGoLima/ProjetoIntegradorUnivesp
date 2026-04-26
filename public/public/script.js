// carregar produtos
async function carregarProdutos() {
    const resposta = await fetch("http://localhost:3000/produtos");
    const dados = await resposta.json();

    console.log(dados); // 👈 IMPORTANTE (debug)

    const lista = document.getElementById("produtos");
    lista.innerHTML = "";

    dados.forEach(produto => {
        const item = document.createElement("div");

        item.innerHTML = `
            ${produto.imagem ? `<img src="http://localhost:3000/uploads/${produto.imagem}" width="150">` : ""}
            <h3>${produto.nome}</h3>
            <p>R$ ${produto.preco}</p>
            <p> ${produto.descricao}</p>
        `;

        lista.appendChild(item);
    });
}

// carregar automaticamente ao abrir
window.onload = carregarProdutos;
