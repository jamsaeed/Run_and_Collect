const canvas = document.querySelector("#myCanvas")
const context = canvas.getContext("2d")

canvas.width = window.innerWidth
canvas.height = window.innerHeight

// context.fillRect(x, y, width, height)

// the character/ square
context.fillStyle = "pink"
context.fillRect(0, 0, canvas.width, canvas.height)

// game loop
let x = 50 // handle the x
let y = 500

//keyboard input
let moveUp = false
let moveRight = false
let moveDown = false
let moveLeft = false

//Velocity + Gravity

let gravity = 0.5
let VelocityY = 0 //4 or 1
//let collision = 0

//function handles moving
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

  // Adding Velocity to the Y for first implementation here
  //y+= velocityY => position
  //y+= gravity => position
  // VelocityY += gravity => velocity: increases falling speed

  //y += VelocityY  moves the square according to that speed
  if (y > canvas.height) {
    y -= VelocityY
  } else {
    VelocityY += gravity
    y += VelocityY
  }

  //collision
  

  // animation loop/call the next frame
  window.requestAnimationFrame(animation)
}
// starts the loop
window.requestAnimationFrame(animation)

//ref:https://www.w3schools.com/js/js_events_keyboard.asp
//Combined WASD and Arrow keys instead of e.key => event.code instead
//handle keyboard keys
//event.code identifies the physical key 'arrow up', 'w' where as event.key identifies the value key
window.addEventListener("keydown", (event) => {
  event.preventDefault()
  switch (event.code) {
    case "ArrowUp":
    case "KeyW":
      moveUp = true
      break
    case "ArrowRight":
    case "KeyD":
      moveRight = true
      break
    case "ArrowDown":
    case "KeyS":
      moveDown = true
      break
    case "ArrowLeft":
    case "KeyA":
      moveLeft = true
      break
  }
})
// add keyUp + combined with WASD keys
window.addEventListener("keyup", (event) => {
  event.preventDefault()

  switch (event.code) {
    case "ArrowUp":
    case "KeyW":
      moveUp = false
      break
    case "ArrowDown":
    case "KeyS":
      moveDown = false
      break
    case "ArrowRight":
    case "KeyD":
      moveRight = false
      break
    case "ArrowLeft":
    case "KeyA":
      moveLeft = false
      break
  }
})

// working on gravity
//Velocity and gravity

//let bounce =
