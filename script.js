                // chapter no 43 to 48

// Question no 01
function showalert(){
    alert("YOU CLICKED THE LINK");
}

// Question no 02
function showMsg() {
    alert("Thanks for purchasing a phone from us");
}

// Question no 03
function deleteRow(btn) {
    var row = btn.parentNode.parentNode;
    row.remove();
}

// Question no 04
function changeImage() {
  document.getElementById("myImg").src = "img2.jpg";
}

function originalImage() {
  document.getElementById("myImg").src = "img1.jpg";
}

// Question no 05
var count = 0;

function increase() {
  count++;
  document.getElementById("counter").innerText = count;
}

function decrease() {
  count--;
  document.getElementById("counter").innerText = count;
}