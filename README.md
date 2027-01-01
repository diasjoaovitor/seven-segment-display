# Display de 7 Segmentos

Simulação de um display de 7 segmentos que mostra, em hexadecimal, um número de 4 bits.

**[Acesse o site](https://diasjoaovitor.github.io/seven-segment-display/)**

<p align="center">
  <img src=".github/screenshot.png" alt="Display mostrando a letra A, com os bits 1010" width="700">
</p>

## Como usar

Cada botão é um bit, com os valores 8, 4, 2 e 1, da esquerda para a direita. Clique neles para alternar entre `0` e `1` e formar os dígitos de `0` a `F`. Por exemplo, `1010` mostra a letra `A`.

## Como funciona

Os segmentos são identificados pelas letras de `a` a `g`:

```text
 ── a ──
f       b
 ── g ──
e       c
 ── d ──
```

Cada um tem uma equação booleana, em [`script.js`](script.js), que recebe os quatro bits e indica se ele deve acender.

Os dígitos `B` e `D` aparecem em minúsculas (`b` e `d`), para não se confundirem com `8` e `0`.

## Tecnologias

- HTML
- CSS
- JavaScript

## Como rodar o projeto

Não é preciso instalar nada. Clone o repositório e abra o `index.html` no navegador:

```bash
git clone https://github.com/diasjoaovitor/seven-segment-display.git
```
