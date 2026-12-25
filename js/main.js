const pathCanvas = document.querySelector("#path")
const ctx = pathCanvas.getContext("2d")
const options = {
  start: [33,25,58,58],//x,y,w,h
  end: [1752,1010,153,63],
  pathImg: "media/path.png",
  displayImg: "media/display.png",
  localStorageKey: "twmmbfr_state",
}
let state = {
  failed: false,
  lastCoordinates: 0,
  paused: false,
  won: false,
  attempTime:0,
  bestTime:0,
  playtime: 0,
  fails: 0,
}
function interpolate(e) {
  if (state.paused || state.won) return
  let coordinates = [Math.floor(e.offsetX), Math.floor(e.offsetY)]

  //check for starting
  if(state.failed){
    let x = coordinates[0]-options.start[0]
    let y = coordinates[1]-options.start[1]
    if(
      x<options.start[2]&&
      y<options.start[3]&&
      x>0&&
      y>0
    ){
      beginAttempt()
    }
    return
  }

  if (state.lastCoordinates === 0) state.lastCoordinates = coordinates
  const diff = [
    coordinates[0]-state.lastCoordinates[0],
    coordinates[1]-state.lastCoordinates[1]
  ]
  if(Math.abs(diff[0]>2) || Math.abs(diff[1]>2)){ 
    //some pixels are skipped
    let hypot = Math.floor(Math.hypot(diff[0],diff[1]))

    for (let i=1; i<hypot; i++){
      let point = [
        Math.floor(state.lastCoordinates[0] + ( i*diff[0] / hypot )),
        Math.floor(state.lastCoordinates[1] + ( i*diff[1] / hypot )),
      ]
      if(probe(point))return
    }
  }
  state.lastCoordinates = coordinates
  probe(coordinates)
}

function probe(point){
  //looking at wether or not you should fail
  let color = ctx.getImageData(point[0], point[1], 1, 1).data
  if(color[0]<50){
    //since it's black and white this is the only needed data point
    fail(point)
    return true
  }
  else {
    aura.draw(point)
  }
  //check for winning
  let x = point[0]-options.end[0]
  let y = point[1]-options.end[1]
  if(
    x<options.end[2]&&
    y<options.end[3]&&
    x>0&&
    y>0
  ){
    alert("winner!\n"+ "time: "+ formatTime(state.attempTime))
    if(state.bestTime===0 || state.bestTime>state.attempTime){
      state.bestTime = state.attempTime
      save()
    }
    state.won = true
  }
}

function beginAttempt(){
  state.failed = false
  aura.reset()
  document.querySelector("#aura").classList.remove("failedHUE")
  document.querySelector("#info").style.display = "none"
  state.attempTime = 0
  updateCounters()
}

function fail(point){
  state.failed = true
  state.lastCoordinates = 0
  state.fails++
	save()
  aura.drawBLOOD(point)
  document.querySelector("#aura").classList.add("failedHUE")
  document.querySelector("#info").style.display = "block"
  updateCounters()
}

function setupCanvas(){
  pathCanvas.addEventListener("pointermove",(e)=>{interpolate(e)})
  const img1 = new Image()
  img1.onload = () => {
    ctx.drawImage(img1,0,0,pathCanvas.clientWidth, pathCanvas.clientHeight)
  }
  img1.src = options.pathImg

  let ctx2 = document.querySelector("#display").getContext("2d")
  const img2 = new Image()
  img2.onload = () => {
    ctx2.drawImage(img2,0,0,pathCanvas.clientWidth, pathCanvas.clientHeight)
  }
  img2.src = options.displayImg
}

function adjustSize(){
  let scale = Math.min(window.innerWidth/1920, window.innerHeight/1080)
  document.documentElement.style.setProperty("--scale", scale)
}
window.addEventListener("resize", (e)=>adjustSize())

function mainLoop(){
  if(!state.paused && !state.failed && !state.won){
    state.playtime+=1
    state.attempTime+=1
    save()
  }
  updateCounters()
}

function init(){
  setupLocalStorage()
  setupCanvas()
  adjustSize()
  updateCounters()
  setInterval(()=>{mainLoop()},1000)
}
