function setupLocalStorage() {
	let savedState = localStorage.getItem(options.localStorageKey)
	if(savedState === null) {
		state.failed = true
		return
	}
	//restore the last paused location
	savedState = JSON.parse(savedState)
	Object.assign(state, savedState)
	if(!state.failed){
		pause(true)
  	document.querySelector("#info").style.display = "none"
	}
}

function save(){
	localStorage.setItem(
		options.localStorageKey, 
		JSON.stringify(state)
	)
}