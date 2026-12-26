const canvas = document.querySelector("#myCanvas")
const context = canvas.getContext("2d")

canvas.width = window.innerWidth
canvas.height = window.innerHeight

// the character/ square
context.fillStyle = "pink"
context.fillRect(0, 0, canvas.width, canvas.height)

// game loop // player
let x = 50
let y = 500

//keyboard input
let moveUp = false
let moveRight = false
let moveDown = false
let moveLeft = false

//Velocity + Gravity
let gravity = 0.5
let VelocityY = 0.6
let jumping = -10
let onGround = false

// number of platforms
let num = 4
// the platform
let platforms = []


//function handles moving
const animation = () => {
  // handle clearing the screen
  context.clearRect(0, 0, canvas.width, canvas.height)
  //draw everything / player
  context.fillStyle = 'pink' // added the color pink here to sperate the platform and the color of being the same colours
  context.fillRect(x, y, 50, 50)

  //update position/ handle moving the object
  if (moveRight) {
    x += 2
  }
  if (moveLeft) {
    x -= 2
  }

  if (moveDown) {
    y += 2
  }

  //jumping
  jumping
  if (moveUp && onGround == true) {
    VelocityY = jumping
    onGround = false
  }

  // Velocity + Gravity
  VelocityY += gravity
  y += VelocityY

  // collision
  if (y + 50 >= canvas.height && VelocityY > 0) {
    y = canvas.height - 50
    VelocityY = 0
    onGround = true
  }


// create the platform
const platformLoop = () => {
  for (let i = 0; i < num; i++) {
    platforms.push({
      x: 100 * i,
      y: 200 + 30 * i,
      width: 110,
      height: 15,
    })
  }
}
platformLoop()

  //rendering ? another try
  const renderPlat = () => {
    for (let i = 0; i < platforms.length; i++) {
      let element = platforms[i]

      context.fillStyle = "rgb(92, 8, 85)"

      context.fillRect(
        element.x,
        element.y,
        element.width,
        element.height /// element = is an object I am calling i the 123 with  the object and the x y which is why giving me an error element.x accesse that object's X coodinat
      )
    }
  }

  // animation loop/call the next frame
  window.requestAnimationFrame(animation)
  renderPlat()
}
// starts the loop
window.requestAnimationFrame(animation)

//handle keyboard keys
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

// ref: https://www.educative.io/answers/how-to-make-a-simple-platformer-using-javascript
//platforms

// context.fillStyle = "rgb(92, 8, 85)"
// context.fillRect(0, 0, canvas.width, canvas.height) // no need I already rendered the canvas

//rendering the platform  // DRY => DO NOT REPEAT
// const renderPlat = () => {
//   context.fillStyle = "rgb(92, 8, 85)"
//   context.fillRect(
//     platforms[0].x,
//     platforms[0].y,
//     platforms[0].width,
//     platforms[0].height
//   )
//   context.fillRect(
//     platforms[1].x,
//     platforms[1].y,
//     platforms[1].width,
//     platforms[1].height
//   )
//   context.fillRect(
//     platforms[2].x,
//     platforms[2].y,
//     platforms[2].width,
//     platforms[2].height
//   )
//   context.fillRect(
//     platforms[3].x,
//     platforms[3].y,
//     platforms[3].width,
//     platforms[3].height
//   )
// }
// renderPlat()
