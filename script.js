function openTab(name){ 
 document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active')); 
 document.getElementById(name).classList.add('active'); 
}