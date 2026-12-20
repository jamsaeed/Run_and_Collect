const canvas = document.querySelector("#myCanvas")
const context = canvas.getContext("2d")

canvas.width = window.innerWidth
canvas.height = window.innerHeight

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
let VelocityY = 0.6 //4 or 1
let jumping = -10
let onGround = false //checks if the player is on the ground or not!

//function handles moving
const animation = () => {
  // handle clearing the screen
  context.clearRect(0, 0, canvas.width, canvas.height)
  //draw everything
  context.fillRect(x, y, 50, 50)

  //update position/ handle moving the object
  if (moveRight) {
    x += 2
  }
  if (moveLeft) {
    x -= 2
  }
  // if (moveUp) {
  //   y -= 2
  // }
  if (moveDown) {
    y += 2
  }

  //jumping
jumping
if (moveUp && onGround == true){
  VelocityY = jumping
  onGround = false
console.log(moveUp);

}
  // Velocity + Gravity + collision

    VelocityY += gravity
    y += VelocityY

// collision
  if (y + 50 >= canvas.height && VelocityY > 0) {
  y= canvas.height - 50
  VelocityY = 0
  onGround = true

  }

  //else {

  //}

// if (moveUp == false && onGround == true){
//  y = jumping
//  y *= VelocityY
// } else {
//   y += gravity
// }
//jumping
// if (moveUp && onGround == false){
//   y = jumping
// }
  //collision
  // if ( y + 50 >= canvas.height && VelocityY > 0 ){
  //   y -= VelocityY
  //   //makes it bounce
  //   // VelocityY = - VelocityY
  // //  VelocityY -= VelocityY this makes it slowly dip down like a butter
  //  } //else {
  // //   y += VelocityY
  // //  }
  //   VelocityY += VelocityY

//console.log(VelocityY);


  //   //y -= gravity // this makes it bounce upwards more
  // }


  // animation loop/call the next frame
  window.requestAnimationFrame(animation)
}
// starts the loop
window.requestAnimationFrame(animation)
console.log(moveUp);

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
  console.log(event.code);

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
