"use strict";

let hamMenu = document.querySelector('.ham-menu');
let sideBar = document.querySelector('.sidebar');

hamMenu.addEventListener("click",()=>{
    hamMenu.classList.toggle("active");
    sideBar.classList.toggle("active");
});

window.onload = ()=>{
    hamMenu.classList.remove('active');
    sideBar.classList.remove('active')
}

let navButtons = document.querySelectorAll('.nav-buttons');
let images = document.querySelectorAll('.disp-item');

navButtons.forEach(button=>{

    button.addEventListener('click',function(){

          // remove all images
        images.forEach(image=>{
            image.style.display="none";
        });

        // remove active from all button
        navButtons.forEach(btn=>{
            btn.classList.remove('active');
        });

        // add active current click button
        this.classList.add('active');


        let dataButton = this.getAttribute('data-button');

        images.forEach(image=>{
            let dataImage = image.getAttribute('data-image');

            if(dataButton === "all" || dataImage.includes(dataButton)){
                image.style.display="block";
            }
        });

    });
});