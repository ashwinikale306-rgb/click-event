let cl =console.log;

const btnInfo = document.getElementById('btnInfo');
const btnInfo1 = document.getElementById('btnInfo1');
const btnInfo2 = document.getElementById('btnInfo2');
const btnEvent = document.getElementById('btnEvent');
const btnEvent2 = document.getElementById('btnEvent2');
const box = document.getElementById('box');

//css
box.style.width = "300px";
box.style.height = "300px";
box.style.backgroundColor = "red";
box.style.color = "white";

//bootstrap
// box.classList.add('bg-danger','text-white','p-3','text-center'); 


let hide = ()=>{
	box.classList.add('d-none');
}

let show = ()=>{
	box.classList.remove('d-none');
}

let toggle = ()=>{
	box.classList.toggle('d-none');
}

let eventHandler= () =>{
	let classes = box.className;
	if(classes.includes('d-none')){
		box.classList.remove('d-none')
	}else{
		box.classList.add('d-none');
	}
}

btnInfo.addEventListener('click',hide);
btnInfo1.addEventListener('dblclick',show);
btnInfo2.addEventListener('click',toggle);
btnEvent.addEventListener('dblclick',eventHandler);


// let flag = true;
// btnEvent2.addEventListener('click', function(){
// 	if(flag === true){
// 	    box.classList.add('d-none');
// 		btnEvent2.innerText = "Show Box";
// 		flag = false;
// 	}else{
// 		// box.style.display = "block";
// 		box.classList.remove('d-none');
// 		btnEvent2.innerText = "Hide Box";
// 		flag = true;
// 	}
// });

// function btnEvent2 (eve){
// 	if(flag){
// 		box.classList.add('d-none')
// 		btnEvent2.innerText = "Show Box";
// 		flag = false;
// 	}else{
// 		box.classList.add('d-block')
// 		btnEvent2.innerText = "hide Box";
// 		flag = true;
// 	 }
// }