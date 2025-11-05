document.addEventListener('DOMContentLoaded', () => {
    const year = new Date().getFullYear();
    ['ano', 'ano2', 'ano3'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = year;
    });

    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.getElementById('main-nav');
    if (menuToggle && nav) {
        menuToggle.addEventListener('click', () => {
            const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
            menuToggle.setAttribute('aria-expanded', !expanded);
            nav.classList.toggle('nav-hidden');
        });
    }
});

// Função para aplicar máscaras (chamada dinamicamente)
const applyMasks = () => {
    const cpf = document.getElementById('cpf');
    if (cpf) {
        cpf.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 11) value = value.slice(0, 11);
            value = value.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
            e.target.value = value;
        });
    }

    const telefone = document.getElementById('telefone');
    if (telefone) {
        telefone.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 11) value = value.slice(0, 11);
            value = value.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
            e.target.value = value;
        });
    }

    const cep = document.getElementById('cep');
    if (cep) {
        cep.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 8) value = value.slice(0, 8);
            value = value.replace(/(\d{5})(\d{3})/, '$1-$3');
            e.target.value = value;
        });
    }
};

// Função para copyPix (ajustada para seletor por aria-label)
const copyPix = () => {
    const pixKey = '8c651631-ea65-4aa8-ad11-88113d6b60c5';
    navigator.clipboard.writeText(pixKey).then(() => {
        const btn = document.querySelector('button[aria-label="Copiar chave Pix"]');
        btn.textContent = 'Chave Copiada!';
        setTimeout(() => {
            btn.textContent = 'Copiar Chave Pix';
        }, 2000);
    }).catch(() => {
        alert('Erro ao copiar a chave Pix.');
    });
};

// Função para configurar listeners de forms (chamada dinamicamente)
const setupFormListeners = () => {
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            let valid = true;
            form.querySelectorAll('input[required], select[required]').forEach(input => {
                if (!input.value) {
                    input.classList.add('invalid');
                    valid = false;
                } else {
                    input.classList.remove('invalid');
                }
            });
            const messages = form.querySelector('#form-messages') || document.createElement('div');
            if (valid) {
                messages.textContent = 'Formulário enviado com sucesso! (Simulação)';
                messages.classList.add('alert', 'alert-success');
                if (form.id === 'donationForm') {
                    const modal = document.getElementById('donationModal');
                    modal.style.display = 'none';
                    modal.setAttribute('aria-hidden', 'true');
                }
            } else {
                messages.textContent = 'Por favor, preencha todos os campos obrigatórios.';
                messages.classList.add('alert', 'alert-error');
            }
            form.appendChild(messages); // Adiciona se não existir
        });
    });
};

// Exposição de funções para uso em main.js
window.copyPix = copyPix;