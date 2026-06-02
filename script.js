function menu_open() {
    document.getElementById("side-menu-container").style.transform = "translateX(-230px)";
    document.getElementById("menu-btn").style.display = "none";
    document.getElementById("logo").style.display = "flex";
}

function menu_close() {
    document.getElementById("side-menu-container").style.transform = "translateX(230px)";
    document.getElementById("menu-btn").style.display = "flex";
    document.getElementById("logo").style.display = "flex";
}

function open_about_me() {
    location.replace("about_me.html")
}

function open_instagram() {
    location.replace("https://www.instagram.com/ahrenpinto/")
}

function open_gallery() {
    location.replace("gallery.html")
}

const swiper = new Swiper('.swiper', {
    autoplay: {
        delay: 3000,
        diableOnInteraction: true,
    },
    loop: true,

    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },

    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
});

function disableImgDragging() {
	var images = document.getElementsByTagName("img");
	for(var i = 0 ; i < images.length ; i++) {
		images[i].classList.add('no-drag');
		images[i].setAttribute('no-drag', 'on');
		images[i].setAttribute('draggable', 'false');
		images[i].addEventListener('dragstart', function( event ) {
			event.preventDefault();
		}, false);	
	}
}
disableImgDragging();

function open_gallery_preview(src) {
    const gallery_preview_container = document.getElementById("gallery_preview_container");
    const img = document.getElementById("gallery_preview_img");
    img.src = src;

    img.onload = () => {
    img.style.width = "";
    img.style.height = "";

    if (img.naturalWidth > img.naturalHeight) {
        img.style.width = "90%";
        img.style.height = "auto";
    }else{
        img.style.height = "90%";
        img.style.width = "auto";
    }
};
    
    gallery_preview_container.style.display = "flex";
}

function close_image_preview() {
  document.getElementById("gallery_preview_container").style.display = "none";
}

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        close_image_preview();
    }
});

const context_menu = document.getElementById("copyright_alert");

let hideTimeout;

document.addEventListener('mousemove', function(e) {
    let x = e.clientX, y = e.clientY,
        winWidth = window.innerWidth,
        winHeight = window.innerHeight,
        cmWidth = context_menu.offsetWidth,
        cmHeight = context_menu.offsetHeight;

    x = x > winWidth - cmWidth ? winWidth - cmWidth : x;
    y = y > winHeight - cmHeight ? winHeight - cmHeight : y;

     context_menu.style.left = `${x}px`;
     context_menu.style.top = `${y}px`;
 });

 document.addEventListener('contextmenu', function(e) {
     e.preventDefault();

     context_menu.style.opacity = "1";
     context_menu.style.pointerEvents = "auto";

     clearTimeout(hideTimeout);

     hideTimeout = setTimeout(() => {
         context_menu.style.opacity = "0";
         context_menu.style.pointerEvents = "none";
     }, 3000);
 });

 /* function devToolsOpen() {
    return (
        window.outerWidth - window.innerWidth > 160 ||
        window.outerHeight - window.innerHeight > 160
    );
}

setInterval(() => {

    if (devToolsOpen()) {

        document.body.innerHTML = `
            <div style="
                height:100vh;
                display:flex;
                justify-content:center;
                align-items:center;
                background:black;
                color:white;
                font-size:2rem;
                font-family:sans-serif;
            ">
                Developer Tools Detected!!!
            </div>
        `;
    }

}, 1000);

document.addEventListener("keydown", (e) => {

    if (
        e.key === "F12" ||
        (e.ctrlKey && e.shiftKey &&
            ["I", "J", "C"].includes(e.key.toUpperCase())) ||
        (e.ctrlKey && e.key.toUpperCase() === "U")
    ) {
        e.preventDefault();
    }
}); */

const scriptURL = "https://script.google.com/macros/s/AKfycbzI7xF_pL5H0gYC-Z0LYf80YWUkFHaWTDVhTnR_4iQbc2bI6KB64EeDpOoiWQwTUw9fsg/exec";

const form = document.getElementById("contact-form");

form.addEventListener("submit", e => {

    e.preventDefault();

    fetch(scriptURL, {
        method: "POST",
        body: new FormData(form)
    })

    .then(response => {
        alert("Form submitted successfully");
        form.reset();
        window.location.href ="thanks.html";
    })

    .catch(error => {
        alert("Error!");
        console.error(error);
    });

});