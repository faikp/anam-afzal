const cover=document.getElementById("cover");
const openButton=document.getElementById("openInvitation");
const invitation=document.getElementById("invitation");
let opened=false;
openButton.addEventListener("click",()=>{
  if(opened)return;
  opened=true;
  openButton.disabled=true;
  cover.classList.add("is-opening");
  window.setTimeout(()=>{
    cover.classList.add("is-open");
    invitation.classList.add("is-visible");
    invitation.setAttribute("aria-hidden","false");
    window.scrollTo({top:0,behavior:"instant"});
  },1550);
});
