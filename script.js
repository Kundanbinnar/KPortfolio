function opentab(event, tabName){

    const tabs=document.querySelectorAll('.tab-content');
    tabs.forEach(tab=>tab.style.display='none');
    
    const links=document.querySelectorAll('.tab-links');
    links.forEach(link=>link.classList.remove('active'));

    document.getElementById(tabName).style.display='block';

    event.target.classList.add('active');
}



window.addEventListener("scroll", () => {
  document.querySelectorAll(".skill-progress").forEach(bar => {
    if (bar.getBoundingClientRect().top < window.innerHeight - 10) {
      bar.style.width = bar.dataset.width;
      bar.parentElement.classList.add("active");
    }
  });
});
