// Always start a fresh visit at the top of the invitation.
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
if ("scrollBehavior" in document.documentElement.style) {
  document.documentElement.style.scrollBehavior = "auto";
}
window.addEventListener("pageshow", () => {
  window.scrollTo(0, 0);
  requestAnimationFrame(() => window.scrollTo(0, 0));
});

const cover=document.getElementById("cover");
const openButton=document.getElementById("openInvitation");
const invitation=document.getElementById("invitation");
let opened=false;
openButton.addEventListener("click",()=>{
  if(opened)return;
  opened=true;
  openButton.disabled=true;
  invitation.classList.add("is-visible");
  invitation.setAttribute("aria-hidden","false");
  cover.classList.add("is-opening");
  window.setTimeout(()=>{
    cover.classList.add("is-open");
    invitation.classList.add("is-settled");
    window.scrollTo({top:0,behavior:"instant"});
  },1550);
});
