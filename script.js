
document.querySelectorAll('.btn').forEach(btn=>{
btn.addEventListener('mouseenter',()=>{
btn.style.letterSpacing='0.5px';
});

btn.addEventListener('mouseleave',()=>{
btn.style.letterSpacing='0px';
});
});
