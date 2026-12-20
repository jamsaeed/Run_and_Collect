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

  //update position/ handle moving the object
  // x to move them left and right
  //move right
  if (moveRight) {
    x += 2
  }
  //handle left arrow
  if (moveLeft) {
    x -= 2
  }

  // use y to move up and down
  if (moveUp) {
    y -= 2
  }
  if (moveDown) {
    y += 2
  }
  // animation loop/call the next frame
  window.requestAnimationFrame(animation)
}
// starts the loop
window.requestAnimationFrame(animation)

//handle keyboard keys
window.addEventListener("keydown", (event) => {
  event.preventDefault()
  switch (event.key) {
    case "ArrowUp":
      moveUp = true
      break
    case "ArrowRight":
      moveRight = true
      break
    case "ArrowDown":
      moveDown = true
      break
    case "ArrowLeft":
      moveLeft = true
      break
  }
})
// add keyUp for control and
window.addEventListener("keyup", (event) => {
  event.preventDefault()

  switch (event.key) {
    case "ArrowUp":
      moveUp = false
      break
    case "ArrowDown":
      moveDown = false
      break
    case "ArrowRight":
      moveRight = false
      break
    case "ArrowLeft":
      moveLeft = false
      break
  }
})


//WASD for WASD letter use event.code instead
//ref:https://www.w3schools.com/js/js_events_keyboard.asp
window.addEventListener("keydown", (event) => {
  event.preventDefault()
  switch (event.code) {
    case "KeyW":
      moveUp = true
      break
    case "KeyD":
      moveRight = true
      break
    case "KeyS":
      moveDown = true
      break
    case "KeyA":
      moveLeft = true
      break
  }
 
})

// add keyUp for control and
window.addEventListener("keyup", (event) => {
  event.preventDefault()

  switch (event.code) {
    case "KeyW":
      moveUp = false
      break
    case "KeyS":
      moveDown = false
      break
    case "KeyD":
      moveRight = false
      break
    case "KeyA":
      moveLeft = false
      break
  }
})

//for cleaner better reading code combine both switch cases for WASD and arrow but personally I would keep them seperate
// working on gravity
//Velocity and gravity
