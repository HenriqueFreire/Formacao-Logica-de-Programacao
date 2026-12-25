# Desafio de Código: Gerenciamento de Itens Mágicos

- **Módulo:** 6 — Refinando Sua Técnica com Desafios de Código Básicos em Lógica
- **Linguagem:** JavaScript

## Descrição

Crie uma classe `ItemMagico` com os atributos `tipo`, `dano` e `resistencia`, e um método `calcularDano()` que multiplica o dano por `2` quando `tipo === "arma"` e retorna `dano` caso contrário.

## Entrada

- Tipo do item (string).
- Dano do item (inteiro).
- Resistência do item (inteiro).

## Saída

```text
Tipo: {tipo}
Dano: {dano}
Resistencia: {resistencia}
Dano em combate: {danoTotal}
```

## Exemplos

| Entrada | Saída |
| :--- | :--- |
| `Espada`<br>`200`<br>`300` | `Tipo: Espada`<br>`Dano: 200`<br>`Resistencia: 300`<br>`Dano em combate: 200` |
| `Cajado`<br>`600`<br>`800` | `Tipo: Cajado`<br>`Dano: 600`<br>`Resistencia: 800`<br>`Dano em combate: 600` |
| `Arco`<br>`900`<br>`500` | `Tipo: Arco`<br>`Dano: 900`<br>`Resistencia: 500`<br>`Dano em combate: 900` |
