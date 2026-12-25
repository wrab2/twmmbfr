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
	}
}

function save(param){
	if(param.from === "loop"){
		if(state.failed || state.paused) return
	}
	console.log(state)
	localStorage.setItem(
		options.localStorageKey, 
		JSON.stringify(state))
}