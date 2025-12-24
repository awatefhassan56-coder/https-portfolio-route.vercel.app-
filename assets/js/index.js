// ^ Write your JavaScript code here
window.addEventListener("DOMContentLoaded", function () {
  var savedColor = localStorage.getItem("selectedColor"); // العنصر المختار
  var savedGradient = localStorage.getItem("maincolor");
  var savedSolid = localStorage.getItem("maincolorStatic");

  if (savedGradient && savedSolid) {
    document.documentElement.style.setProperty("--maincolor", savedGradient);
    document.documentElement.style.setProperty("--maincolorStatic", savedSolid);
  }

  if (savedColor) {
    colorCir.forEach(b => b.classList.remove("active"));
    var selected = document.querySelector("." + savedColor);
    if (selected) selected.classList.add("active");
  }
});


// dark mood code
var moodCircle=document.querySelector("#moodCircle");
var themeMood=document.querySelector("#themeMood");

moodCircle.addEventListener("click", function () {

    themeMood.classList.toggle("dark");

    if (themeMood.classList.contains("dark")) {
        themeMood.classList.remove("bg-white");
        themeMood.classList.add("bg-black");
    } else {
        themeMood.classList.remove("bg-black");
        themeMood.classList.add("bg-white");
    }

});

// back to top scroll button
 var scrollToTop=document.querySelector("#scroll-to-top");
 window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        scrollToTop.classList.remove("opacity-0", "invisible");
        scrollToTop.classList.add("opacity-100", "visible");
    } else {
        scrollToTop.classList.add("opacity-0", "invisible");
       scrollToTop.classList.remove("opacity-100", "visible");
    }
});

 scrollToTop.addEventListener("click",function(e){
   
   scrollToTop.setAttribute("href","#main-content");

 })

// window for change font and main color open
var settingsToggle=document.querySelector("#settings-toggle");
var settingsSidebar=document.querySelector("#settings-sidebar");

//open settigs slider
settingsToggle.addEventListener("click",function(){
    settingsSidebar.classList.remove("translate-x-full");
     settingsSidebar.classList.add("translate-x-0");
})

//close settigs slider
var closeSettings=document.querySelector("#close-settings");
closeSettings.addEventListener("click",function(){
    settingsSidebar.classList.remove("translate-x-0");
     settingsSidebar.classList.add("translate-x-full");
})

var fontAlexandria = document.querySelector("#font-alexandria");
var fontTajawal = document.querySelector("#font-tajawal");
var fontCairo = document.querySelector("#font-cairo");

function applyFont(fontClass, activeBtn) {
  document.body.classList.remove("font-alexandria", "font-tajawal", "font-cairo");
  document.body.classList.add(fontClass);

  fontAlexandria.classList.remove("active");
  fontTajawal.classList.remove("active");
  fontCairo.classList.remove("active");
  activeBtn.classList.add("active");

  localStorage.setItem("siteFont", fontClass);
}

// Alexandria
fontAlexandria.addEventListener("click", function () {
  applyFont("font-alexandria", fontAlexandria);
});

// Tajawal
fontTajawal.addEventListener("click", function () {
  applyFont("font-tajawal", fontTajawal);
});

// Cairo
fontCairo.addEventListener("click", function () {
  applyFont("font-cairo", fontCairo);
});
// reset setting
var resetSettings = document.getElementById("reset-settings");

resetSettings.addEventListener("click", function () {

  // Reset Font
  applyFont("font-tajawal", fontTajawal);
  localStorage.setItem("siteFont", "font-tajawal");

  // Reset Colors
  var gradient = "linear-gradient(135deg, #6366f1, #8b5cf6)";
  var solid = "#7a61f4";

  document.documentElement.style.setProperty("--maincolor", gradient);
  document.documentElement.style.setProperty("--maincolorStatic", solid);

  localStorage.setItem("maincolor", gradient);
  localStorage.setItem("maincolorStatic", solid);

});


// choose color

 var themeColorsGrid=document.querySelector("#theme-colors-grid");
 themeColorsGrid.innerHTML=`<div class="colorPerant ">
 <div class="color1 colorCir col-3 "></div>
<div class="color2 colorCir col-3 "></div>
<div class="color3 colorCir col-3 "></div>
<div class="color4 colorCir col-3 "></div>
<div class="color5 colorCir col-3 "></div>
<div class="color6 colorCir col-3 "></div>
 </div>`
 var colorCir=Array.from(document.querySelectorAll(".colorCir"))
// color 1 (Purple)
var color1 = document.querySelector(".color1");
color1.addEventListener("click", function () {
  colorCir.forEach(b => b.classList.remove("active"));
color1.classList.add("active");

  var gradient = "linear-gradient(135deg, #6366f1, #8b5cf6)";
  var solid = "#7a61f4";

  document.documentElement.style.setProperty("--maincolor", gradient);
  document.documentElement.style.setProperty("--maincolorStatic", solid);
  localStorage.setItem("selectedColor", "color1");

  localStorage.setItem("maincolor", gradient);
  localStorage.setItem("maincolorStatic", solid);
});


// color 2 (Pink / Orange)
var color2 = document.querySelector(".color2");
color2.addEventListener("click", function () {
colorCir.forEach(b => b.classList.remove("active"));
color2.classList.add("active");
  var gradient = "linear-gradient(135deg, #ec4899, #f97316)";
  var solid = "#f05f58";

  document.documentElement.style.setProperty("--maincolor", gradient);
  document.documentElement.style.setProperty("--maincolorStatic", solid);
  localStorage.setItem("selectedColor", "color2");

  localStorage.setItem("maincolor", gradient);
  localStorage.setItem("maincolorStatic", solid);
});


// color 3 (Green)
var color3 = document.querySelector(".color3");
color3.addEventListener("click", function () {
colorCir.forEach(b => b.classList.remove("active"));
color3.classList.add("active");
  var gradient = "linear-gradient(135deg, #10b981, #059669)";
  var solid = "#0ea56f";

  document.documentElement.style.setProperty("--maincolor", gradient);
  document.documentElement.style.setProperty("--maincolorStatic", solid);
  localStorage.setItem("selectedColor", "color3");

  localStorage.setItem("maincolor", gradient);
  localStorage.setItem("maincolorStatic", solid);
});


// color 4 (Blue)
var color4 = document.querySelector(".color4");
color4.addEventListener("click", function () {
colorCir.forEach(b => b.classList.remove("active"));
color4.classList.add("active");
  var gradient = "linear-gradient(135deg, #3b82f6, #06b6d4)";
  var solid = "#2563eb";

  document.documentElement.style.setProperty("--maincolor", gradient);
  document.documentElement.style.setProperty("--maincolorStatic", solid);
  localStorage.setItem("selectedColor", "color4");

  localStorage.setItem("maincolor", gradient);
  localStorage.setItem("maincolorStatic", solid);
});


// color 5 (Red)
var color5 = document.querySelector(".color5");
color5.addEventListener("click", function () {
colorCir.forEach(b => b.classList.remove("active"));
color5.classList.add("active");
  var gradient = "linear-gradient(135deg, #ef4444, #f43f5e)";
  var solid = "#ef4444";

  document.documentElement.style.setProperty("--maincolor", gradient);
  document.documentElement.style.setProperty("--maincolorStatic", solid);
  localStorage.setItem("selectedColor", "color5");

  localStorage.setItem("maincolor", gradient);
  localStorage.setItem("maincolorStatic", solid);
});


// color 6 
var color6 = document.querySelector(".color6");
color6.addEventListener("click", function () {
colorCir.forEach(b => b.classList.remove("active"));
color6.classList.add("active");
  var gradient = "linear-gradient(135deg, #dc2626, #ef4444)";
  var solid = "#dc2626";

  document.documentElement.style.setProperty("--maincolor", gradient);
  document.documentElement.style.setProperty("--maincolorStatic", solid);
  localStorage.setItem("selectedColor", "color6");

  localStorage.setItem("maincolor", gradient);
  localStorage.setItem("maincolorStatic", solid);
});


//nav and tabes 
var portfolioItem = Array.from(document.querySelectorAll(".portfolio-item"));
var portfolioGrid = document.getElementById("portfolio-grid");

// All
document.getElementById("all").addEventListener("click", function(){
  var html = "";
  for (var i = 0; i < portfolioItem.length; i++) {
    html += portfolioItem[i].outerHTML;
  }
  portfolioGrid.innerHTML = html;
});

// Web
document.getElementById("wep").addEventListener("click", function(){
  var html = "";
  for (var i = 0; i < portfolioItem.length; i++) {
    var text = portfolioItem[i].querySelector("span").textContent.trim().toLowerCase();
    if (text === "موقع ويب") {
      html += portfolioItem[i].outerHTML;
    }
  }
  portfolioGrid.innerHTML = html;
});

// App
document.getElementById("app").addEventListener("click", function(){
  var html = "";
  for (var i = 0; i < portfolioItem.length; i++) {
    var text = portfolioItem[i].querySelector("span").textContent.trim().toLowerCase();
    if (text === "تطبيق") {
      html += portfolioItem[i].outerHTML;
    }
  }
  portfolioGrid.innerHTML = html;
});

// Design
document.getElementById("design").addEventListener("click", function(){
  var html = "";
  for (var i = 0; i < portfolioItem.length; i++) {
    var text = portfolioItem[i].querySelector("span").textContent.trim().toLowerCase();
    if (text === "تصميم") {
      html += portfolioItem[i].outerHTML;
    }
  }
  portfolioGrid.innerHTML = html;
});

// Commerce
document.getElementById("commerce").addEventListener("click", function(){
  var html = "";
  for (var i = 0; i < portfolioItem.length; i++) {
    var text = portfolioItem[i].querySelector("span").textContent.trim().toLowerCase();
    if (text === "تجارة") {
      html += portfolioItem[i].outerHTML;
    }
  }
  portfolioGrid.innerHTML = html;
});

var buttons = Array.from(document.querySelectorAll(".portfolio-filter"));

for (var i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function(e){
    var clicked = e.target;
 buttons[0].classList.remove("background-gradient")

    for (var j = 0; j < buttons.length; j++) {
      buttons[j].classList.remove("background-gradient");
    }

    clicked.classList.add("background-gradient");
  });
}
// testimonials-carousel
var testimonialsCard=Array.from(document.querySelectorAll(".testimonial-card"));
var testimonialsCarousel=document.getElementById("testimonials-carousel") ;
var nextTestimonial=document.getElementById("next-testimonial");
var prevTestimonial=document.getElementById("prev-testimonial");
var testimonialsCard = Array.from(document.querySelectorAll(".testimonial-card"));
var testimonialsCarousel = document.getElementById("testimonials-carousel");

var visibleCount = 3; 
var startIndex = 0;   

function showTestimonials() {
  var html = "";
  for (var i = 0; i < visibleCount; i++) {
    var index = startIndex + i;

    if (index >= testimonialsCard.length) {
      index = index - testimonialsCard.length;
    }

    html += testimonialsCard[index].outerHTML;
  }
  testimonialsCarousel.innerHTML = html;
}


// Next
nextTestimonial.addEventListener("click", function() {
  startIndex++;
  if (startIndex > testimonialsCard.length - 1) {
    startIndex = 0; 
  }
  showTestimonials();
});

// Previous
prevTestimonial.addEventListener("click", function() {
  startIndex--;
  if (startIndex < 0) {
    startIndex = testimonialsCard.length - 1; // ارجع للنهاية
  }
  showTestimonials();
});

showTestimonials();

var carouselIndicator = Array.from(document.querySelectorAll(".carousel-indicator"));

for (var i = 0; i < carouselIndicator.length; i++) {
  (function(index) {
    carouselIndicator[index].addEventListener("click", function() {
      for (var j = 0; j < carouselIndicator.length; j++) {
        carouselIndicator[j].classList.remove("active");
      }

      carouselIndicator[index].classList.add("active");

      startIndex = index;
      showTestimonials();
    });
  })(i);
}


// active link
var sections = document.querySelectorAll("section");
var navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", function() {
  var scrollPos = window.scrollY + 100; // تعديل حسب احتياجك

  for (var i = 0; i < sections.length; i++) {
    var section = sections[i];
    var sectionTop = section.offsetTop;
    var sectionBottom = section.offsetTop + section.offsetHeight;

    if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
      for (var j = 0; j < navLinks.length; j++) {
        navLinks[j].classList.remove("active");
      }

      var id = section.getAttribute("id");
      for (var k = 0; k < navLinks.length; k++) {
        if (navLinks[k].getAttribute("href") === "#" + id) {
          navLinks[k].classList.add("active");
        }
      }
    }
  }
});

