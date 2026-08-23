# Calculadora

Calculadora web simples e funcional, feita com HTML, CSS e JavaScript puro — sem dependências, sem build.

## Funcionalidades

- Operações básicas: soma, subtração, multiplicação e divisão
- Porcentagem, troca de sinal (±) e apagar dígito (⌫)
- Encadeamento de operações (`2 + 3 * 4` calcula passo a passo, como calculadora de bolso)
- Suporte completo ao teclado
- Tratamento de divisão por zero e de imprecisão de ponto flutuante (`0,1 + 0,2 = 0,3`)
- Layout responsivo, formatação de números em pt-BR

## Como usar

Abra o `index.html` no navegador. Só isso.

Ou, se preferir servir localmente:

```bash
python -m http.server 8000
# acesse http://localhost:8000
```

## Atalhos de teclado

| Tecla | Ação |
|---|---|
| `0`–`9` | Digitar número |
| `+` `-` `*` `/` | Operador |
| `,` ou `.` | Separador decimal |
| `%` | Porcentagem |
| `Enter` ou `=` | Calcular |
| `Backspace` | Apagar último dígito |
| `Esc` ou `C` | Limpar tudo |

## Publicar no GitHub Pages

1. Suba o repositório para o GitHub.
2. Em **Settings → Pages**, selecione a branch `main` e a pasta `/ (root)`.
3. A calculadora fica disponível em `https://<usuario>.github.io/<repositorio>/`.

## Estrutura

```
.
├── index.html   # marcação e teclado
├── style.css    # tema escuro e grid de botões
└── script.js    # lógica da calculadora
```

## Licença

MIT
