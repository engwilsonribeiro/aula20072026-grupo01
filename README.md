# Semáforo Interativo

Projeto desenvolvido pelo Grupo 1 para demonstrar uma interface simples de semáforo controlada por botões.

## Funcionalidades

- Acender a luz vermelha, amarela ou verde.
- Apagar todas as luzes.
- Manter apenas uma luz ativa por vez.
- Exibir efeitos visuais de brilho e transição nas luzes.

## Como executar

1. Baixe ou clone este repositório.
2. Abra o arquivo `index.html` em um navegador.
3. Clique nos botões para controlar o semáforo.

Também é possível abrir a pasta no VS Code e iniciar um servidor local, como o Live Server.

## Estrutura do projeto

```text
.
├── index.html
├── readme.md
└── assets
	├── css
	│   └── style.css
	├── img
	└── js
		└── exemplo.js
```

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript

## Funcionamento

As luzes são representadas por elementos HTML com a classe `.luz`. Ao clicar em um botão, o JavaScript remove as classes de ativação existentes e adiciona a classe correspondente à cor escolhida. O botão **Apagar** remove todas as classes ativas.

## Autoria

Grupo 1
