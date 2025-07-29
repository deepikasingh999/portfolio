var skill=document.querySelector(".skill")
var  education=document.querySelector(".education")
var  Experience=document.querySelector(".experience")
var skillcontent=document.getElementById("skill-content")
var educationcontent=document.getElementById("education-content")
var experiencecontent=document.getElementById("experience-content")

function clearTabs() {
  skillcontent.classList.remove("active-tab");
  experiencecontent.classList.remove("active-tab");
  educationcontent.classList.remove("active-tab");

  skill.classList.remove("active-link");
 Experience.classList.remove("active-link");
  education.classList.remove("active-link");
}

skill.addEventListener("click", () => {
  clearTabs();
  skillcontent.classList.add("active-tab");
  skill.classList.add("active-link");
});

Experience.addEventListener("click", () => {
  clearTabs();
  experiencecontent.classList.add("active-tab");
  Experience.classList.add("active-link");
});

education.addEventListener("click", () => {
  clearTabs();
 educationcontent.classList.add("active-tab");
  education.classList.add("active-link");
});

// Simulate click to show Skills tab
window.addEventListener("DOMContentLoaded", () => {
  skill.click(); 
});


const menu=document.querySelector('.ri-menu-line')
const topdata=document.getElementById('top-data')
const close=document.querySelector('.ri-close-line')
menu.addEventListener('click',()=>{
        topdata.style.right="0"
})
close.addEventListener('click',()=>{
      topdata.style.right="-200px"
})