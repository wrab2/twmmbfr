class Aura {
  constructor(){
    this.canvas = document.querySelector("#aura")
    this.ctx = this.canvas.getContext("2d");
    this.radius = 15;
    this.diameter = this.radius*2;
    this.rays = Math.floor((2*Math.PI*(this.radius-2)));
    this.rayCoords=[];
    this.raySizes=[];

    let angle = Math.PI*2/this.rays
    let center = [this.radius,this.radius]
    let centerpos = this.diameter*this.radius-this.radius
    this.ctx.lineWidth = 2
    this.ctx.strokeStyle = "#04AA6D"

    for(let i=0; i<this.rays; i++){
      let dirx = Math.cos(angle*i);
      let diry = Math.sin(angle*i);
      let startNumber = this.rayCoords.length
      let r = this.radius
      let j=0
      let lastSize = this.rayCoords.size
      while(Math.hypot(r-r+dirx*j, r-r+diry*j)<r){
        let x = Math.floor(r+dirx*j)
        let y = Math.floor(r+diry*j)
        this.rayCoords.push(x+y*this.diameter)
        //1d array so it's y*diameter + x
        j++
      }
      this.raySizes.push(this.rayCoords.length)
    }
    
  }
  draw(point) {
    let a = this.ctx
    a.lineWidth = 2
    a.strokeStyle = "#3fcf9a"

    const colordata = ctx.getImageData(point[0]-this.radius, point[1]-this.radius, this.diameter, this.diameter).data
    let corner = [point[0]-this.radius, point[1]-this.radius]

    let resumeAt = 0
    let order = 0
    this.rayCoords.forEach((e)=>{
      if(order>=resumeAt){

        //skip the ray we hit the black
        if((colordata[e*4])===0){
          for(const ray of this.raySizes){
            if(ray>order){
              resumeAt = ray
              break
            }
          }
        } else {
        //draw a dot
          this.ctx.strokeRect(corner[0]+e%this.diameter, corner[1]+Math.floor(e/this.diameter), 1, 1);
        }

      }
      order++
    })
    //a.strokeRect(point[0], point[1], 10, 10);
  }
  reset() {
    this.ctx.clearRect(0,0,this.canvas.clientWidth, this.canvas.clientHeight)
  }
  drawBLOOD(point){
    let a = document.querySelector("#display").getContext("2d")
    a.lineWidth = 1
    a.strokeStyle = "#7e040420"

    const colordata = ctx.getImageData(point[0]-this.radius, point[1]-this.radius, this.diameter, this.diameter).data
    let corner = [point[0]-this.radius, point[1]-this.radius]

    let resumeAt = 0
    let order = 0
    this.rayCoords.forEach((e)=>{
      if(order>=resumeAt){

        //skip the ray we hit the white
        if((colordata[e*4])>50){
          for(const ray of this.raySizes){
            if(ray>order){
              resumeAt = ray
              break
            }
          }
        } else {
        //draw a dot
          a.strokeRect(corner[0]+e%this.diameter, corner[1]+Math.floor(e/this.diameter), 1, 1);
        }

      }
      order++
    })
  }
}
let aura = new Aura

function formatTime(time){
  let hour=0
  let minute=0
  let second=0

  if(time>=3600)hour = Math.floor(time/3600)
  if(time>=60) minute = Math.floor((time%3600)/60)
  second = time%60

  let out = ""
  if(hour>0) out+= String(hour) + "h "
  if(minute>0 || hour>0) {
    out+= ("00"+String(minute)).substr(-2) +"m "
  }
  out+= ("00"+String(second)).substr(-2) +"s"
  return out
}

function updateCounters(){
  document.getElementById("this_att_timer").textContent = formatTime(state.attempTime)
  document.getElementById("bt_counter").textContent = state.bestTime?formatTime(state.bestTime):"--:--"
  document.getElementById("pt_counter").textContent = formatTime(state.playtime)
  document.getElementById("f_counter").textContent = state.fails
}

function moveCounters(){
  let el = document.querySelector("#counters").style
  if(el.top === "10px"){
    el.top = ""
    el.right = ""
    el.left = "10px"
    el.bottom = "10px"
  } else {
    el.top = "10px"
    el.right = "10px"
    el.left = ""
    el.bottom = ""
  }

}
