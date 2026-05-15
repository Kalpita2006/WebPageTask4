// script.js

// WELCOME SCREEN TYPING EFFECT

const text = "Welcome to My Portfolio";

let index = 0;

function typingEffect(){

  if(index < text.length){

    document.getElementById("welcome-text").innerHTML += text.charAt(index);

    index++;

    setTimeout(typingEffect,70);
  }
}

window.addEventListener("load",typingEffect);


// ACTIVE NAVBAR

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll",()=>{

  let current = "";

  sections.forEach(section=>{

    const sectionTop = section.offsetTop - 150;

    if(pageYOffset >= sectionTop){

      current = section.getAttribute("id");
    }

  });

  navLinks.forEach(link=>{

    link.classList.remove("active");

    if(link.getAttribute("href").includes(current)){

      link.classList.add("active");
    }

  });

});


// SCROLL REVEAL

const revealElements = document.querySelectorAll(
  ".home-text,.home-image,.about-text,.skill-box,.project-card,#contact1,.contact-box"
);

function revealOnScroll(){

  const windowHeight = window.innerHeight;

  revealElements.forEach(element=>{

    const elementTop = element.getBoundingClientRect().top;

    if(elementTop < windowHeight - 100){

      element.classList.add("show");
    }

  });
}

window.addEventListener("scroll",revealOnScroll);

revealOnScroll();


// CONTACT FORM

document.getElementById("contactForm").addEventListener("submit",(e)=>{

  e.preventDefault();

  const name = document.getElementById("name").value.trim();

  const email = document.getElementById("email").value.trim();

  const message = document.getElementById("message").value.trim();

  if(!name || !email || !message){

    showNotification("❌ Please fill all fields","error");

    return;
  }

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  if(!email.match(emailPattern)){

    showNotification("❌ Invalid Email","error");

    return;
  }

  showNotification(`✅ Thank You ${name}! Message Sent`,"success");

  e.target.reset();

});


// NOTIFICATION FUNCTION

function showNotification(message,type){

  const notification = document.createElement("div");

  notification.classList.add("notification");

  notification.innerText = message;

  document.body.appendChild(notification);

  if(type === "success"){

    notification.style.background = "#22c55e";

  }else{

    notification.style.background = "#ef4444";
  }

  setTimeout(()=>{

    notification.classList.add("showNotification");

  },100);

  setTimeout(()=>{

    notification.classList.remove("showNotification");

    setTimeout(()=>{

      notification.remove();

    },500);

  },3000);
}


// CARD TILT EFFECT

const cards = document.querySelectorAll(".project-card");

cards.forEach(card=>{

  card.addEventListener("mousemove",(e)=>{

    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;

    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;

    const centerY = rect.height / 2;

    const rotateX = ((y - centerY)/25);

    const rotateY = ((centerX - x)/25);

    card.style.transform =
      `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;

  });

  card.addEventListener("mouseleave",()=>{

    card.style.transform =
      "rotateX(0deg) rotateY(0deg) scale(1)";

  });

});


// BUTTON RIPPLE EFFECT

const button = document.querySelector("#contact1 button");

button.addEventListener("click",function(e){

  let x = e.clientX - e.target.offsetLeft;

  let y = e.clientY - e.target.offsetTop;

  let ripple = document.createElement("span");

  ripple.classList.add("ripple");

  ripple.style.left = `${x}px`;

  ripple.style.top = `${y}px`;

  this.appendChild(ripple);

  setTimeout(()=>{

    ripple.remove();

  },600);

});