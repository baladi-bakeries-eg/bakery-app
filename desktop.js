/* desktop.js - keyboard support on wide screens. Loads after the app script.
   Nothing here runs on a phone-sized window, so the phone behaves exactly as before. */
(function(){
  var wide=function(){return window.matchMedia('(min-width:900px)').matches};
  var tag=function(el){return (el&&el.tagName)||''};
  document.addEventListener('keydown',function(e){
    if(!wide())return;
    var t=e.target||{}, inField=/^(INPUT|TEXTAREA|SELECT)$/.test(tag(t))||!!t.isContentEditable;

    /* calculator: digits, operators, Enter/=, Backspace, C, % */
    var ck=document.getElementById('ck');
    if(ck&&!inField){
      var k=e.key,label=null;
      if(/^[0-9]$/.test(k))label=k;
      else if(k==='.'||k===',')label='.';
      else if(k==='+'||k==='-')label=k;
      else if(k==='*'||k==='x'||k==='X')label='×';
      else if(k==='/')label='÷';
      else if(k==='%')label='%';
      else if(k==='Enter'||k==='=')label='=';
      else if(k==='Backspace')label='⌫';
      else if(k==='c'||k==='C')label='C';
      if(label){
        var btn=Array.prototype.filter.call(ck.querySelectorAll('button'),function(b){return b.textContent===label})[0];
        if(btn){e.preventDefault();btn.click();return}
      }
    }

    /* Esc: clear the search box, otherwise step back a screen */
    if(e.key==='Escape'){
      if(t&&t.id==='q'){
        t.value='';
        t.dispatchEvent(new Event('input',{bubbles:true}));
        t.blur();
        e.preventDefault();
        return;
      }
      var bk=document.getElementById('bk');
      if(bk){e.preventDefault();bk.click();return}
      if(t&&t.blur)t.blur();
      return;
    }

    /* Enter in the search box opens the first match */
    if(e.key==='Enter'&&t&&t.id==='q'){
      var first=document.querySelector('#list .item');
      if(first){e.preventDefault();first.click()}
      return;
    }

    /* "/" jumps to the search box */
    if(e.key==='/'&&!inField){
      var q=document.getElementById('q');
      if(q){e.preventDefault();q.focus()}
    }
  });
})();
