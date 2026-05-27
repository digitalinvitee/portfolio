// LANGUAGE SWITCH

const langButtons =
  document.querySelectorAll(".lang-btn");

const translatedElements =
  document.querySelectorAll("[data-en][data-ka]");

let currentLang =
  localStorage.getItem("invite-language") || "ka";


function setLanguage(lang){

  currentLang = lang;

  localStorage.setItem(
    "invite-language",
    lang
  );

  translatedElements.forEach((element)=>{

    const translation =
      element.getAttribute(`data-${lang}`);

    if(translation){
      element.textContent = translation;
    }

  });

  langButtons.forEach((button)=>{

    button.classList.toggle(
      "active",
      button.dataset.lang === lang
    );

  });

  document.documentElement.lang = lang;
}


// INIT

setLanguage(currentLang);


// BUTTON EVENTS

langButtons.forEach((button)=>{

  button.addEventListener("click", ()=>{

    setLanguage(button.dataset.lang);

  });

});




// REVEAL

const revealElements =
  document.querySelectorAll(
    ".portfolio-hero, .project-card, .portfolio-contact"
  );


const revealObserver =
  new IntersectionObserver(

    (entries)=>{

      entries.forEach((entry)=>{

        if(entry.isIntersecting){

          entry.target.classList.add(
            "is-visible"
          );

        }

      });

    },

    {
      threshold:.12
    }

  );


revealElements.forEach((element)=>{

  element.classList.add("reveal");

  revealObserver.observe(element);

});




// HEADER

const header =
  document.querySelector(".header");


window.addEventListener("scroll", ()=>{

  if(window.scrollY > 50){

    header.classList.add("header-small");

  }else{

    header.classList.remove("header-small");

  }

});




// CARD IMAGE EFFECT

const projectCards =
  document.querySelectorAll(".project-card");


projectCards.forEach((card)=>{

  const image =
    card.querySelector("img");

  card.addEventListener("mousemove", (e)=>{

    if(!image) return;

    const rect =
      card.getBoundingClientRect();

    const x =
      (e.clientX - rect.left) / rect.width - .5;

    const y =
      (e.clientY - rect.top) / rect.height - .5;

    image.style.transform =
      `scale(1.04) translate(${x * 8}px, ${y * 8}px)`;

  });

  card.addEventListener("mouseleave", ()=>{

    image.style.transform =
      "scale(1) translate(0,0)";

  });

});




// PAGE TRANSITION

document.querySelectorAll("a").forEach((link)=>{

  link.addEventListener("click", function(e){

    const href =
      this.getAttribute("href");

    if(
      href &&
      !href.startsWith("#") &&
      !href.startsWith("http") &&
      !href.startsWith("mailto")
    ){

      e.preventDefault();

      document.body.classList.add(
        "page-leave"
      );

      setTimeout(()=>{

        window.location = href;

      }, 250);

    }

  });

});