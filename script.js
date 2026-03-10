console.log('Hi, This is BCA SDP') ;
// var name='Varshitha' ; // var is not used
let city='Bengaluru' ;
const college='MSR' ;

console.log(city + college) ;
let age=15 ;
if (age > 18) {
    console.log('Adult!') ;    
}
else {
    console.log('Minor') ;
}

//functions
//function greet() {
    //console.log('Hello Varshitha') ;
//}

//greet()

console.log(add(10,15)) ;

function add(a,b) {
    return a+b ;
}

console.log(add(10,15)) ;

const multiply = function(x,y) {
    return x*y ;
}
console.log(multiply(4,5)) ;

//const greet = () => {
    //alert('This is Arrow Function') ;
//};

//greet()

//DOM Document object model
//HTML - Document
//Elements in html are called as objects

let count=0;
function increase() {
    count++;
    document.getElementById('count').innerText=count;
}

function decrease() {
    count--;
    document.getElementById('count').innerText=count;
}

function changebg() {
    let r = Math.trunc(Math.random()*255) ;
    let g = Math.trunc(Math.random()*255) ;
    let b = Math.trunc(Math.random()*255) ;
    const body_bg= document.querySelector('body') ;
    body_bg.style.cssText = `background-color : rgb( ${r} ${g} ${b} )`
    const h2_bg = document.querySelector('#rgb') ;
    h2_bg.innerHTML = `RGB : rgb( ${r} ${g} ${b} )`
}