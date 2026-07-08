const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", revealSection);

function revealSection(){

    reveals.forEach(section=>{

        const windowHeight = window.innerHeight;
        const top = section.getBoundingClientRect().top;

        if(top < windowHeight - 100){
            section.classList.add("active");
        }

    });

}

revealSection();
