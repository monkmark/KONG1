let a = document.querySelector(".bcell");
let b = document.querySelector(".bcell");
let c = document.querySelector(".bcell");
let d = document.querySelector(".bcell");
let e = document.querySelector(".bcell");
let f =document.querySelector(".bcell");
let g = document.querySelector(".bcell");

document.addEventListener('keydown', function(event) {
    if (event.key === 'z' || event.keyCode === 90) {
      // Code to execute when the "A" key is released
      console.log('A  key pressed');
      // Add your desired functionality here, such as moving an element,
      // triggering an animation, or updating a game state.
      // a.classList.add('shake-arrow'); 
    }
    /*left.addEventListener("animationend", function() {
      left.classList.remove('shake-arrow') 
    }); */
});

document.addEventListener('keydown', function(event) {
    if (event.key === 'x' || event.keyCode === 88) {
      // Code to execute when the "A" key is released
      console.log('B key pressed');
      // Add your desired functionality here, such as moving an element,
      // triggering an animation, or updating a game state.
      // a.classList.add('shake-arrow'); 
    }
    /*left.addEventListener("animationend", function() {
      left.classList.remove('shake-arrow') 
    }); */
});

document.addEventListener('keydown', function(event) {
    if (event.key === 'c' || event.keyCode === 67) {
      // Code to execute when the "A" key is released
      console.log('C key pressed');
      // Add your desired functionality here, such as moving an element,
      // triggering an animation, or updating a game state.
      // a.classList.add('shake-arrow'); 
    }
    /*left.addEventListener("animationend", function() {
      left.classList.remove('shake-arrow') 
    }); */
});

document.addEventListener('keydown', function(event) {
    if (event.key === 'v' || event.keyCode === 86) {
      // Code to execute when the "A" key is released
      console.log('D key released');
      // Add your desired functionality here, such as moving an element,
      // triggering an animation, or updating a game state.
      // a.classList.add('shake-arrow'); 
    }
    /*left.addEventListener("animationend", function() {
      left.classList.remove('shake-arrow') 
    }); */
});

document.addEventListener('keydown', function(event) {
    if (event.key === 'B' || event.keyCode === 66) {
      // Code to execute when the "A" key is released
      console.log('E key pressed');
      // Add your desired functionality here, such as moving an element,
      // triggering an animation, or updating a game state.
      // a.classList.add('shake-arrow'); 
    }
    /*left.addEventListener("animationend", function() {
      left.classList.remove('shake-arrow') 
    }); */
});

document.addEventListener('keydown', function(event) {
    if (event.key === 'N' || event.keyCode === 78) {
      // Code to execute when the "A" key is released
      console.log('F key pressed');
      // Add your desired functionality here, such as moving an element,
      // triggering an animation, or updating a game state.
      // a.classList.add('shake-arrow'); 
    }
    /*left.addEventListener("animationend", function() {
      left.classList.remove('shake-arrow') 
    }); */
});

document.addEventListener('keydown', function(event) {
    if (event.key === 'M' || event.keyCode === 77) {
      // Code to execute when the "A" key is released
      console.log('G key pressed');
      // Add your desired functionality here, such as moving an element,
      // triggering an animation, or updating a game state.
      // a.classList.add('shake-arrow'); 
    }
    /*left.addEventListener("animationend", function() {
      left.classList.remove('shake-arrow') 
    }); */
});

//Code for drag and drop sound into html div and play it on element Keyup
const dropZone = document.getElementById('dropzone');
const audioPlayer = document.getElementById('audioPlayer');
// Prevent default drag behavior
dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.style.borderColor = '#007bff'; // Visual feedback
});
dropZone.addEventListener('dragleave', () => {
    dropZone.style.borderColor = '#ccc'; // Reset visual feedback
});
// Handle the dropped file
dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.style.borderColor = '#ccc'; // Reset visual feedback

    const files = e.dataTransfer.files;
    if (files.length > 0) {
        const file = files[0];
        // Check if the dropped file is an audio file
        if (file.type.startsWith('audio/')) {
            const fileURL = URL.createObjectURL(file);
            audioPlayer.src = fileURL;
            audioPlayer.play();
        } else {
            alert('Please drop an audio file.');
        }
    }
});
// Play sound on keyup
document.addEventListener('keyup', (e) => {
    // For example, play on 'P' keypress (keyCode 80)
    if (e.keyCode === 80 && audioPlayer.src) {
        audioPlayer.play();
    }
});