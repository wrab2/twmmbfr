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
          if(e%this.diameter===-10)console.log("asdfdff")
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
}
let aura = new Aura
function drawBLOOD(point){
    let a = document.querySelector("#display").getContext("2d")
    a.lineWidth = 1
    a.strokeStyle = "#7e040420"

    const colordata = ctx.getImageData(point[0]-aura.radius, point[1]-aura.radius, aura.diameter, aura.diameter).data
    let corner = [point[0]-aura.radius, point[1]-aura.radius]

    let resumeAt = 0
    let order = 0
    aura.rayCoords.forEach((e)=>{
      if(order>=resumeAt){

        //skip the ray we hit the white
        if((colordata[e*4])!==0){
          for(const ray of aura.raySizes){
            if(ray>order){
              resumeAt = ray
              break
            }
          }
        } else {
        //draw a dot
          if(e%aura.diameter===-10)console.log("asdfdff")
          a.strokeRect(corner[0]+e%aura.diameter, corner[1]+Math.floor(e/aura.diameter), 1, 1);
        }

      }
      order++
    })
}