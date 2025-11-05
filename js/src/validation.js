// Função para validar formulário de cadastro
function validarCadastro(formData) {
    const messages = document.getElementById('form-messages');
    messages.innerHTML = '';
    let valid = true;

    if (!formData.nome.trim()) {
        messages.innerHTML += '<p class="alert alert-error">Nome é obrigatório.</p>';
        valid = false;
    }
    if (!formData.email.includes('@') || !formData.email.trim()) {
        messages.innerHTML += '<p class="alert alert-error">Email inválido.</p>';
        valid = false;
    }
    if (formData.cpf.replace(/\D/g, '').length !== 11) {
        messages.innerHTML += '<p class="alert alert-error">CPF inválido.</p>';
        valid = false;
    }
    // Adicione mais validações para telefone, data, CEP, etc.

    return valid;
}

// Função para validar formulário de doação
function validarDoacao(formData) {
    const messages = document.querySelector('#donationForm #form-messages') || document.createElement('div'); // Para modal, adicione um #form-messages no template se necessário
    messages.innerHTML = '';
    let valid = true;

    if (!formData.nomeDoador.trim()) {
        messages.innerHTML += '<p class="alert alert-error">Nome é obrigatório.</p>';
        valid = false;
    }
    if (!formData.emailDoador.includes('@') || !formData.emailDoador.trim()) {
        messages.innerHTML += '<p class="alert alert-error">Email inválido.</p>';
        valid = false;
    }
    if (formData.valor <= 0) {
        messages.innerHTML += '<p class="alert alert-error">Valor deve ser maior que zero.</p>';
        valid = false;
    }

    return valid;
}

// Salvar cadastro no localStorage
function salvarCadastro(usuario) {
    let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    usuarios.push(usuario);
    localStorage.setItem('usuarios', JSON.stringify(usuarios));
}

// Carregar/Salvar campanhas (com doações atualizadas)
function carregarCampanhas() {
    return JSON.parse(localStorage.getItem('campanhas')) || [
        { id: 1, titulo: 'Arrecadação 2025', descricao: 'Recursos para manter oficinas educativas e suporte escolar.', meta: 5000, raised: 2150 },
        { id: 2, titulo: 'Materiais para Estudantes', descricao: 'Compra de livros, cadernos e kits escolares.', meta: 8000, raised: 5200 }
    ];
}

function salvarCampanhas(campanhas) {
    localStorage.setItem('campanhas', JSON.stringify(campanhas));
}

// Atualizar doação em campanha
function atualizarDoacao(campaignId, valor) {
    let campanhas = carregarCampanhas();
    const campanha = campanhas.find(c => c.id === parseInt(campaignId));
    if (campanha) {
        campanha.raised += parseFloat(valor);
        salvarCampanhas(campanhas);
    }
}