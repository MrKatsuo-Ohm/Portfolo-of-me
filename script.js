function tooggleHam(x) {
  x.classList.toggle("change");

  let mymenu = document.getElementById('mymenu');
  if(mymenu.className == 'nav-menu'){
     mymenu.className += ' menu-active'
  }else{
    mymenu.className = 'nav-menu';
  }
}