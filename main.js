(function(){var d=document.querySelector('.mobnav');if(!d)return;
d.addEventListener('click',function(e){if(e.target.closest('a')){d.removeAttribute('open');}});
window.addEventListener('resize',function(){if(window.innerWidth>900){d.removeAttribute('open');}});
})();
