const $=s=>document.querySelector(s);
$('#hero-start-btn').addEventListener('click',()=>{$('#hero-message').textContent='Great! Scroll down and start with getByRole section.';document.querySelector('#role').scrollIntoView({behavior:'smooth'})});
$('#click-me-btn').addEventListener('click',()=>{$('#click-result').textContent='You clicked the button!'});
$('#save-btn').addEventListener('click',()=>{$('#click-result').textContent='Changes saved successfully!'});
$('#role-volume').addEventListener('input',e=>{$('#volume-value').textContent=e.target.value});
$('#open-dialog-btn').addEventListener('click',()=>{$('#sample-dialog').showModal()});
$('#dialog-close-btn').addEventListener('click',()=>{$('#sample-dialog').close()});
$('#dialog-confirm-btn').addEventListener('click',()=>{$('#dialog-result').textContent='Confirmed: '+$('#dialog-input').value});
$('#show-alert-btn').addEventListener('click',()=>{$('#alert-banner').hidden=false});
$('#js-alert-btn').addEventListener('click',()=>{alert('Hello from Playwright practice page!')});
document.querySelectorAll('[role="tab"]').forEach(tab=>{tab.addEventListener('click',()=>{
 document.querySelectorAll('[role="tab"]').forEach(t=>t.setAttribute('aria-selected','false'));tab.setAttribute('aria-selected','true');
 ['desc','specs','reviews'].forEach(k=>{$('#panel-'+k).hidden=k!==tab.dataset.tab});
})});
let cart=0;function addCart(){$('#cart-result').textContent=`Cart: ${++cart} item(s) added`}
$('#add-cart-btn').addEventListener('click',addCart);$('#add-cart-exact-btn').addEventListener('click',addCart);
$('#login-form').addEventListener('submit',e=>{e.preventDefault();const u=$('#username').value,p=$('#password').value;$('#login-result').textContent=(u&&p)?`Login successful! Welcome, ${u}`:'Please enter username and password';});
$('#forgot-btn').addEventListener('click',()=>{$('#login-result').textContent='Password reset link sent to your email';});
$('#placeholder-submit').addEventListener('click',()=>{$('#placeholder-result').textContent='Details submitted successfully!'});
$('#print-btn').addEventListener('click',()=>{$('#print-result').textContent='Print button clicked (title attribute works!)'});
document.querySelector('[data-testid="edit-profile-button"]').addEventListener('click',()=>{$('#testid-result').textContent='Edit profile clicked'});
document.querySelector('[data-testid="delete-user-button"]').addEventListener('click',()=>{$('#testid-result').textContent='Delete user clicked'});
document.querySelector('[data-testid="search-button"]').addEventListener('click',()=>{const q=document.querySelector('[data-testid="search-input"]').value;document.querySelector('[data-testid="search-result-count"]').textContent=q?`1 results for "${q}"`:'0 results';});
let todoId=3;
document.querySelector('[data-testid="add-todo-button"]').addEventListener('click',()=>{
 const input=document.querySelector('[data-testid="todo-input"]');const v=input.value.trim();if(!v)return;
 const li=document.createElement('li');li.setAttribute('data-testid','todo-item');li.textContent=v+' ';
 const btn=document.createElement('button');btn.type='button';btn.setAttribute('data-testid','delete-todo-'+(todoId++));btn.textContent='Delete';btn.addEventListener('click',()=>li.remove());li.appendChild(btn);
 document.querySelector('[data-testid="todo-list"]').appendChild(li);input.value='';
});
document.querySelectorAll('[data-testid^="delete-todo-"]').forEach(b=>b.addEventListener('click',()=>b.parentElement.remove()));
let count=0;const cv=document.querySelector('[data-testid="counter-value"]');
document.querySelector('[data-testid="increment-button"]').addEventListener('click',()=>{cv.textContent=++count});
document.querySelector('[data-testid="decrement-button"]').addEventListener('click',()=>{cv.textContent=--count});
document.querySelectorAll('.buy-btn').forEach(b=>b.addEventListener('click',()=>{$('#shop-result').textContent=b.textContent+' clicked — added to cart!'}));
