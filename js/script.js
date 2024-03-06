const bar = document.getElementById("bar")
const nav = document.getElementById("navbar")
const close = document.getElementById("close")


if (bar) {
    bar.addEventListener('click', () => {
        nav.classList.add('active');
    })
}
if (close) {
    close.addEventListener('click', () => {
        nav.classList.remove('active');
    })
}

// form 

const formName = document.getElementById("form-name-input")
const email = document.getElementById("form-email-input")
const formSubmit = document.getElementById("form-Submit")

if(formSubmit){
    formSubmit.addEventListener('click',()=>{
        if(formName.value !== '' && email.value !== '') 
           {
           alert('Thanks for your information')
        }
        else{
            alert('Please give your full details')
        }
   })
}



// faq script 

var acc = document.getElementsByClassName("accordion");
var i;

for (i = 0; i < acc.length; i++) {
  acc[i].addEventListener("click", function () {
    this.classList.toggle("active");
    this.parentElement.classList.toggle("active");

    var pannel = this.nextElementSibling;

    if (pannel.style.display === "block") {
      pannel.style.display = "none";
    } else {
      pannel.style.display = "block";
    }
  });
}