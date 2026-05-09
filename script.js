'use strict';

// ACESSIBILIDADE: FONTE
// Altera o font-size do <html> para que todos os
// elementos que usam rem escalem juntos.
// 
let tamanhoFonte = 16;

function aumentarFonte() {
  if (tamanhoFonte < 28) {
    tamanhoFonte += 2;
    document.documentElement.style.fontSize = tamanhoFonte + 'px';
  }
}

function diminuirFonte() {
  if (tamanhoFonte > 10) {
    tamanhoFonte -= 2;
    document.documentElement.style.fontSize = tamanhoFonte + 'px';
  }
}

// ACESSIBILIDADE: CONTRASTE// 
function alternarContraste() {
  document.body.classList.toggle('alto-contraste');
  const ativo = document.body.classList.contains('alto-contraste');
  const btn = document.querySelector('[aria-label="Alternar contraste"]');
  if (btn) {
    btn.setAttribute('aria-pressed', ativo ? 'true' : 'false');
  }
}

// VALIDAÇÃO E SUBMIT DO FORMULÁRIO// 
document.addEventListener('DOMContentLoaded', function () {
  const form = document.querySelector('form');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const nome = document.getElementById('nome');
    const email = document.getElementById('email');
    const mensagemEl = document.getElementById('mensagem');

    mensagemEl.className = '';
    mensagemEl.textContent = '';

    let erros = [];

    if (!nome || nome.value.trim() === '') {
      erros.push('Nome é obrigatório.');
    }

    if (!email || email.value.trim() === '') {
      erros.push('E-mail é obrigatório.');
    } else if (!/\S+@\S+\.\S+/.test(email.value)) {
      erros.push('E-mail inválido.');
    }

    const appSelecionado = document.querySelector('input[name="AppTI"]:checked');
    if (!appSelecionado) {
      erros.push('Selecione um aplicativo de TI.');
    }

    if (erros.length > 0) {
      mensagemEl.textContent = '⚠️ ' + erros.join(' ');
      mensagemEl.className = 'erro';
    } else {
      mensagemEl.textContent = '✅ Cadastro realizado com sucesso! Obrigado pela participação.';
      mensagemEl.className = 'sucesso';
      form.reset();
    }

    mensagemEl.focus();
  });
});
