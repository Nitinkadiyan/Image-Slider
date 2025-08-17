let slide=document.querySelectorAll(".slide");
let prev_btn= document.querySelector(".prev")
let next_btn= document.querySelector(".next")
let currentSlide=0
next_btn.addEventListener("click",next)
prev_btn.addEventListener("click",()=>{
    let nextSlide = currentSlide ==0? slide.length-1:currentSlide-1;
    // if(currentSlide==0)nextSlide=slide.length-1;
    // else currentSlide-1;
 slide[currentSlide].style.display="none"
 slide[nextSlide].style.display="block"
 currentSlide=nextSlide

})
function next(){
let nextSlide = (currentSlide+1)%slide.length;
 slide[currentSlide].style.display="none"
 slide[nextSlide].style.display="block"
 currentSlide=nextSlide
}
setInterval(next,2000);