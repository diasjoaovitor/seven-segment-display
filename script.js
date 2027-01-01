const display = document.querySelector('#display')
const buttons = [...document.querySelectorAll('.bits button')]

// Equações booleanas de cada segmento; A é o bit 8 e D é o bit 1
const getSegments = (A, B, C, D) => ({
  a:
    (!A && C) ||
    (B && C) ||
    (!B && !D) ||
    (C && !D) ||
    (A && !C && !D) ||
    (A && !B && !C) ||
    (!A && B && D),
  b:
    (!A && !B) ||
    (!B && !D) ||
    (A && !C && D) ||
    (!A && C && D) ||
    (!A && !C && !D),
  c: (A && !B) || (!A && B) || (!A && !C) || (!A && D) || (!C && D),
  d:
    (A && !C) ||
    (!A && !B && !D) ||
    (B && C && !D) ||
    (B && !C && D) ||
    (!B && C && D),
  e: (A && B) || (A && C) || (!B && !D) || (C && !D),
  f: (A && !B) || (A && C) || (B && !D) || (!C && !D) || (!A && B && !C),
  g:
    (A && !B) ||
    (A && D) ||
    (C && !D) ||
    (!A && B && !C) ||
    (!A && !B && C) ||
    (!B && C)
})

const isPressed = (button) => button.ariaPressed === 'true'

const toggleButton = (button) => {
  const pressed = !isPressed(button)

  button.ariaPressed = String(pressed)
  button.textContent = pressed ? '1' : '0'
}

const updateDisplay = () => {
  const bits = buttons.map(isPressed)
  const segments = getSegments(...bits)
  const number = bits.reduce((total, bit) => total * 2 + Number(bit), 0)

  for (const [segment, isOn] of Object.entries(segments)) {
    display.style.setProperty(
      `--${segment}`,
      `var(--segment-${isOn ? 'on' : 'off'})`
    )
  }

  display.ariaLabel = number.toString(16).toUpperCase()
}

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    toggleButton(button)
    updateDisplay()
  })
})

updateDisplay()
