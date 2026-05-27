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




// REVEAL ANIMATION

const revealElements =
  document.querySelectorAll(
    ".hero-left, .hero-right, .section-intro, .project-row, .studio-image, .studio-content, .service-item, .package-card, .contact-section"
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
      threshold:0.12
    }

  );


revealElements.forEach((element)=>{

  element.classList.add("reveal");

  revealObserver.observe(element);

});




// HEADER SCROLL

const header =
  document.querySelector(".header");


window.addEventListener("scroll", ()=>{

  if(window.scrollY > 50){

    header.classList.add("header-small");

  }else{

    header.classList.remove("header-small");

  }

});




// HERO IMAGE PARALLAX

const heroImage =
  document.querySelector(".hero-image img");


window.addEventListener("scroll", ()=>{

  if(!heroImage) return;

  const scrollY = window.scrollY;

  heroImage.style.transform =
    `translateY(${scrollY * 0.03}px) scale(1.02)`;

});




// PROJECT IMAGE EFFECT

const projectRows =
  document.querySelectorAll(".project-row");


projectRows.forEach((row)=>{

  const image =
    row.querySelector("img");

  row.addEventListener("mousemove", (e)=>{

    if(!image) return;

    const rect =
      row.getBoundingClientRect();

    const x =
      (e.clientX - rect.left) / rect.width - .5;

    const y =
      (e.clientY - rect.top) / rect.height - .5;

    image.style.transform =
      `scale(1.04) translate(${x * 8}px, ${y * 8}px)`;

  });

  row.addEventListener("mouseleave", ()=>{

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