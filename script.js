const canvas = document.querySelector("#myCanvas")
const context = canvas.getContext("2d")

canvas.width = window.innerWidth
canvas.height = window.innerHeight

// context.fillRect(x, y, width, height)

// the character/ square
context.fillStyle = "pink"
context.fillRect(100, 50, 40, 40)

// game loop
let x = 50 // handle the x
let y = 400

//keyboard input
let moveUp = false
let moveRight = false
let moveDown = false
let moveLeft = false

const animation = () => {
  // handle clearing the screen
  context.clearRect(0, 0, canvas.width, canvas.height)
  //draw everything
  context.fillRect(x, y, 50, 50)

  //update position

  x += 2
  // animation loop/call the next frame
  window.requestAnimationFrame(animation)
}
// starts the loop
window.requestAnimationFrame(animation)

