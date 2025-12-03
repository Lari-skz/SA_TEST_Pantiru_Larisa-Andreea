const button = document.querySelector('#greetButton');
const div = document.querySelector('#greeting');

button.addEventListener("click", (event) => {
    const name = document.querySelector('#nameInput').value;
 
    if(name=="") {
    div.innerHTML = `<p> Please enter your name!  </p>`;
    }
    else {div.innerHTML = `<p> Hello, ${name}! Welcome to JavaScript! </p>`};
 
    console.log("Button was clicked.");
 
});