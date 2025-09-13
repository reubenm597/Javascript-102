//Javascript Events

//DOM property method-->
const button = document.getElementById('myButton')

button.onclick = function() {
    alert('Button Clicked - DOM Property Method');
};



//<!--Event Listener Method-->
//element.addEventListener(event,function,useCapture) --This uses camel case for variables
//event- action trigerring the event(click,hover,keydown)
//function -statement to be executed when the event occurs
//useCapture- boolean, optional, by default it's usually false

let btn = document.getElementById('thirdButton');
let output = document.getElementById('output');

btn.addEventListener('click', function(){

output.textContent = 'Button Clicked -addEventListener Method';
});


let input = document.getElementById('inputBox')

//Keydown Event
input.addEventListener('keydown', function(event){
    console.log("You Pressed This Key:", event.key);
});


//focus event
input.addEventListener('focus', function(){
input.style.backgroundColor = 'lightblue';
});

//blur event
input.addEventListener('blur', function(){
input.style.backgroundColor = 'lightyellow';
});





function toggleTheme(){
    document.body.classList.toggle('dark-theme');
}


//Interactive elements; 1. Toggle
//2. Drag and Drop

let dragItem = document.getElementById('dragItem');
let dropzone = document.getElementById('dropzone');

dragItem.addEventListener('dragstart', function(event){
    event.dataTransfer.setData('id', event.target.id);
});

dropzone.addEventListener('dragover', function(event){
    event.preventDefault(); //allow drop
});

dropzone.addEventListener('drop', function(event){
    event.preventDefault();
    let id = event.dataTransfer.getData('id');
    dropzone.appendChild(document.getElementById(id));
    dropzone.style.backgroundColor ='lightgreen';
});


//Form Validation

function validateSignUp(){
    let username = document.getElementById('username').value.trim();
    let email = document.getElementById('email').value.trim();
    let password = document.getElementById('password').valu.trim();

    //not empty
    if(!username || !email || !password){
        alert('All fields are required!');
        return false; // prevent form submission

    };
};

