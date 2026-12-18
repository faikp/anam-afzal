const cover=document.getElementById("cover");
const openButton=document.getElementById("openInvitation");
const invitationSite=document.getElementById("invitationSite");
let hasOpened=false;

openButton.addEventListener("click",()=>{
  if(hasOpened)return;
  hasOpened=true;
  openButton.disabled=true;
  cover.classList.add("is-opening");
  window.setTimeout(()=>{
    cover.classList.add("is-open");
    invitationSite.classList.add("is-visible");
    invitationSite.setAttribute("aria-hidden","false");
    document.body.style.background="#f8f4ed";
    window.scrollTo({top:0,behavior:"smooth"});
  },1450);
});
