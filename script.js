const canvas = document.querySelector("#myCanvas")
const context = canvas.getContext('2d')

canvas.width = window.innerWidth
canvas.height = window.innerHeight

// context.fillRect(x, y, width, height)

// the character/ square
context.fillStyle='pink'
context.fillRect(100, 50, 40, 40)


// game loop
let x = 50 // handle the x
let y = 400

const animation = () => {
   // handle clearing before the function
  context.clearRect(0,0, canvas.width, canvas.height)
  //redraw inside the function
  context.fillRect(x , y , 50, 50)
 window.requestAnimationFrame(animation)
}
window.requestAnimationFrame(animation)
