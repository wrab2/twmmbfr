function pause(restore=false){
	if(!restore && (state.failed || state.paused))return
	state.paused = true
	save({from: "pause"})
	let el = document.querySelector("#pause_indication")
	el.style.left = `${state.lastCoordinates[0] - el.width/2}px`
	el.style.top = `${state.lastCoordinates[1] - el.height/2}px`
	el.style.display="block"
	clearInterval(saveLoop)
}
function unpause(e){
	if(state.failed || !state.paused)return
	let coordinates = [Math.floor(e.offsetX), Math.floor(e.offsetY)]
	let x = coordinates[0]-state.lastCoordinates[0]
  let y = coordinates[1]-state.lastCoordinates[1]
	if(Math.hypot(x,y)<15){
		state.paused = false
		document.querySelector("#pause_indication").style.display="none"
	}
}
window.addEventListener("keydown", ()=>pause())
pathCanvas.addEventListener("pointerleave", (e)=>pause())

pathCanvas.addEventListener("click", (e)=>unpause(e))