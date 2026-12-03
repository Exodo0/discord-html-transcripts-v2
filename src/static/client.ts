// TODO: create some sort of build system to compile this file

/*
// whenever user clicks on element with data-goto attribute, scroll to that message
document.addEventListener('click', (e) => {
  const target = e.target;
  if(!target) return;

  const goto = target?.getAttribute('data-goto');

  if (goto) {
    const message = document.getElementById(`m-\${goto}`);
    if (message) {
      message.scrollIntoView({ behavior: 'smooth', block: 'center' });
      message.style.backgroundColor = 'rgba(148, 156, 247, 0.1)';
      message.style.transition = 'background-color 0.5s ease';
      setTimeout(() => {
        message.style.backgroundColor = 'transparent';
      }, 1000);
    } else {
      console.warn(`Message \${goto} not found.`);
    }
  }
});
*/
export const scrollToMessage =
  'document.addEventListener("click",e=>{const link=e.target instanceof Element?e.target.closest("[data-goto]"):null;const id=link?.getAttribute("data-goto");if(!id)return;const message=document.getElementById(`m-${id}`);if(!message)return;message.scrollIntoView({behavior:"smooth",block:"center"});message.classList.add("discord-message-target");setTimeout(()=>message.classList.remove("discord-message-target"),1000)});';

export const revealSpoiler =
  'const reveal=s=>{s.classList.add("discord-spoiler--revealed");s.setAttribute("aria-expanded","true")};document.addEventListener("click",e=>{const s=e.target instanceof Element?e.target.closest(".discord-spoiler"):null;if(s)reveal(s)});document.addEventListener("keydown",e=>{if(e.key!=="Enter"&&e.key!==" ")return;const s=e.target instanceof Element?e.target.closest(".discord-spoiler"):null;if(s){e.preventDefault();reveal(s)}});';
