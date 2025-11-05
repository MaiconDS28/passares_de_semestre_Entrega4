const main = document.getElementById('main');
const modal = document.getElementById('donationModal');
let currentCampaignId = null;

// Função de roteamento SPA
function rotear() {
    const hash = window.location.hash.substring(1) || 'home';
    main.innerHTML = '';

    switch (hash) {
        case 'home':
            main.innerHTML = templateHome();
            setupFormListeners(); // Caso haja forms na home (não há, mas seguro)
            break;
        case 'projetos':
        case 'sobre':  // Sobre redireciona para projetos, como no original
            main.innerHTML = templateProjetos();
            setupFormListeners();
            break;
        case 'cadastro':
            main.innerHTML = templateCadastro();
            applyMasks();  // Aplica máscaras para CPF, telefone, CEP
            setupFormListeners();  // Configura listener genérico de form
            const cadastroForm = document.getElementById('cadastroForm');
            cadastroForm.addEventListener('submit', (e) => {
                // Listener adicional para validação específica e salvamento
                const formData = {
                    nome: document.getElementById('nome').value,
                    email: document.getElementById('email').value,
                    cpf: document.getElementById('cpf').value,
                    // ... colete outros campos
                };
                if (validarCadastro(formData)) {
                    salvarCadastro(formData);
                    const messages = document.getElementById('form-messages');
                    messages.innerHTML = '<p class="alert alert-success">Cadastro realizado com sucesso!</p>';
                    cadastroForm.reset();
                }
            });
            break;
        case 'capitacao':
            const campanhas = carregarCampanhas();
            main.innerHTML = templateCapitacao(campanhas);
            setupFormListeners();
            document.querySelectorAll('.btn-doar').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    currentCampaignId = e.target.dataset.campaign;
                    modal.innerHTML = templateModalDoacao();
                    modal.style.display = 'block';
                    modal.setAttribute('aria-hidden', 'false');
                    setupFormListeners();  // Configura listener para donationForm
                    const donationForm = document.getElementById('donationForm');
                    donationForm.addEventListener('submit', (ev) => {
                        // Listener adicional para validação específica e atualização
                        const formData = {
                            nomeDoador: document.getElementById('nomeDoador').value,
                            emailDoador: document.getElementById('emailDoador').value,
                            valor: document.getElementById('valor').value
                        };
                        if (validarDoacao(formData)) {
                            atualizarDoacao(currentCampaignId, formData.valor);
                            alert('Doação simulada com sucesso!');
                            modal.style.display = 'none';
                            rotear();  // Atualiza a página para mostrar progresso novo
                        }
                    });
                    document.querySelector('.close').addEventListener('click', () => {
                        modal.style.display = 'none';
                    });
                    document.querySelector('button[aria-label="Copiar chave Pix"]').addEventListener('click', copyPix);
                });
            });
            break;
        case 'missao':
        case 'equipe':
            // Carrega Home e rola para a seção específica
            main.innerHTML = templateHome();
            setupFormListeners();
            setTimeout(() => {
                const element = document.getElementById(hash);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            }, 100);  // Pequeno delay para garantir que o DOM esteja pronto
            break;
        default:
            main.innerHTML = '<h1>Página não encontrada</h1>';
    }
}

// Inicializa roteamento e escuta hash changes
window.addEventListener('hashchange', rotear);
window.addEventListener('load', rotear);

// Chama rotear diretamente para carregamento inicial (fix para conteúdo vazio)
rotear();

// Previne recarregamento em links internos
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        window.location.hash = link.getAttribute('href');
    });
});