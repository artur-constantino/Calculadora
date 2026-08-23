(() => {
  const visorResultado = document.getElementById('resultado');
  const visorHistorico = document.getElementById('historico');

  let atual = '0';
  let anterior = null;
  let operador = null;
  let aguardandoNovoNumero = false;

  function formatarNumero(valor) {
    if (valor === '' || valor === '-') return valor;

    const [parteInteira, parteDecimal] = valor.split(',');
    const inteiroFormatado = new Intl.NumberFormat('pt-BR').format(Number(parteInteira));

    return parteDecimal !== undefined
      ? `${inteiroFormatado},${parteDecimal}`
      : inteiroFormatado;
  }

  function atualizarVisor() {
    visorResultado.textContent = formatarNumero(atual);
    if (operador && anterior !== null) {
      visorHistorico.textContent = `${formatarNumero(anterior.toString().replace('.', ','))} ${simboloOperador(operador)}`;
    } else {
      visorHistorico.textContent = '';
    }
  }

  function simboloOperador(op) {
    return { '+': '+', '-': '−', '*': '×', '/': '÷' }[op] || '';
  }

  function paraNumero(str) {
    return parseFloat(str.replace(',', '.'));
  }

  function corrigirPrecisao(numero) {
    return Math.round((numero + Number.EPSILON) * 1e12) / 1e12;
  }

  function digitarNumero(digito) {
    if (aguardandoNovoNumero) {
      atual = digito === ',' ? '0,' : digito;
      aguardandoNovoNumero = false;
      return;
    }

    if (digito === ',') {
      if (!atual.includes(',')) atual += ',';
      return;
    }

    if (atual === '0') {
      atual = digito;
    } else {
      if (atual.replace('-', '').replace(',', '').length >= 15) return;
      atual += digito;
    }
  }

  function apagarDigito() {
    if (aguardandoNovoNumero) return;
    atual = atual.length > 1 ? atual.slice(0, -1) : '0';
    if (atual === '-') atual = '0';
  }

  function limparTudo() {
    atual = '0';
    anterior = null;
    operador = null;
    aguardandoNovoNumero = false;
  }

  function trocarSinal() {
    if (atual === '0') return;
    atual = atual.startsWith('-') ? atual.slice(1) : `-${atual}`;
  }

  function porcentagem() {
    const valor = paraNumero(atual);
    const resultado = anterior !== null ? (anterior * valor) / 100 : valor / 100;
    atual = corrigirPrecisao(resultado).toString().replace('.', ',');
  }

  function operar(a, b, op) {
    switch (op) {
      case '+': return corrigirPrecisao(a + b);
      case '-': return corrigirPrecisao(a - b);
      case '*': return corrigirPrecisao(a * b);
      case '/': return b === 0 ? null : corrigirPrecisao(a / b);
      default: return b;
    }
  }

  function escolherOperador(novoOperador) {
    const valorAtual = paraNumero(atual);

    if (operador && !aguardandoNovoNumero) {
      const resultado = operar(anterior, valorAtual, operador);
      if (resultado === null) {
        visorResultado.textContent = 'Erro';
        limparTudo();
        return;
      }
      anterior = resultado;
      atual = resultado.toString().replace('.', ',');
    } else {
      anterior = valorAtual;
    }

    operador = novoOperador;
    aguardandoNovoNumero = true;
  }

  function calcular() {
    if (operador === null || anterior === null) return;

    const valorAtual = paraNumero(atual);
    const resultado = operar(anterior, valorAtual, operador);

    if (resultado === null) {
      visorResultado.textContent = 'Erro';
      limparTudo();
      return;
    }

    atual = resultado.toString().replace('.', ',');
    anterior = null;
    operador = null;
    aguardandoNovoNumero = true;
  }

  function tratarAcao(acao) {
    switch (acao) {
      case 'limpar': limparTudo(); break;
      case 'apagar': apagarDigito(); break;
      case 'sinal': trocarSinal(); break;
      case 'porcento': porcentagem(); break;
      case 'decimal': digitarNumero(','); break;
      case 'igual': calcular(); break;
    }
  }

  document.querySelector('.teclado').addEventListener('click', (evento) => {
    const botao = evento.target.closest('.tecla');
    if (!botao) return;

    const { numero, operador: op, acao } = botao.dataset;

    if (numero !== undefined) digitarNumero(numero);
    else if (op !== undefined) escolherOperador(op);
    else if (acao !== undefined) tratarAcao(acao);

    atualizarVisor();
  });

  window.addEventListener('keydown', (evento) => {
    const { key } = evento;

    if (/^[0-9]$/.test(key)) digitarNumero(key);
    else if (key === ',' || key === '.') digitarNumero(',');
    else if (['+', '-', '*', '/'].includes(key)) escolherOperador(key);
    else if (key === 'Enter' || key === '=') { evento.preventDefault(); calcular(); }
    else if (key === 'Backspace') apagarDigito();
    else if (key === 'Escape' || key.toLowerCase() === 'c') limparTudo();
    else if (key === '%') porcentagem();
    else return;

    atualizarVisor();
  });

  atualizarVisor();
})();
