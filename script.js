const formulario = document.getElementById('formulario');
const tabelaCorpo = document.getElementById('tabela-corpo');
let idEmEdicao = null;

// Função para Ler (Read) os dados e mostrar na tabela
function carregarUsuarios() {
    const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    tabelaCorpo.innerHTML = ''; // Limpa a tabela antes de preencher

    usuarios.forEach((usuario, index) => {
        const linha = document.createElement('tr');
        linha.innerHTML = `
            <td>${usuario.nome}</td>
            <td>${usuario.email}</td>
            <td>
                <button class="btn-editar" onclick="prepararEdicao(${index})">Editar</button>
                <button class="btn-excluir" onclick="deletarUsuario(${index})">Excluir</button>
            </td>
        `;
        tabelaCorpo.appendChild(linha);
    });
}

// Função para Criar (Create) ou Atualizar (Update) um usuário
formulario.addEventListener('submit', function(evento) {
    evento.preventDefault(); // Evita que a página recarregue

    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];

    if (idEmEdicao === null) {
        // Modo de criação: Adiciona um novo usuário
        usuarios.push({ nome, email });
    } else {
        // Modo de atualização: Edita o usuário existente
        usuarios[idEmEdicao] = { nome, email };
        idEmEdicao = null; // Reseta o ID de edição
    }

    localStorage.setItem('usuarios', JSON.stringify(usuarios));
    formulario.reset(); // Limpa o formulário
    carregarUsuarios(); // Atualiza a tabela na tela
});

// Função para Preparar a Atualização (Update)
window.prepararEdicao = function(index) {
    const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    document.getElementById('nome').value = usuarios[index].nome;
    document.getElementById('email').value = usuarios[index].email;
    idEmEdicao = index; // Salva qual posição estamos editando
}

// Função para Deletar (Delete) um usuário
window.deletarUsuario = function(index) {
    const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    usuarios.splice(index, 1); // Remove 1 item a partir da posição (index)
    localStorage.setItem('usuarios', JSON.stringify(usuarios));
    carregarUsuarios(); // Atualiza a tabela na tela
}

// Carrega os usuários assim que a página abre
carregarUsuarios();