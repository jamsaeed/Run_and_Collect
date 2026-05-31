const canvas = document.querySelector("#myCanvas")
const context = canvas.getContext('2d')

canvas.width = window.innerWidth
canvas.height = window.innerHeight

// context.fillRect(x, y, width, height)
// the character/ square

context.fillStyle='pink'
context.fillRect(100, 50, 40, 40)


