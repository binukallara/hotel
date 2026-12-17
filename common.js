import {initializeApp} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import * as fs from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {getAuth,signInWithEmailAndPassword,onAuthStateChanged} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {firebaseConfig,HOTEL_NAME} from "./firebase-config.js";
const app=initializeApp(firebaseConfig);
export const db=fs.getFirestore(app), auth=getAuth(app), F=fs;
export const $=s=>document.querySelector(s);
export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export let CUR='₹';
export const money=n=>CUR+(+n).toFixed(2).replace(/\.?0+$/,'');   // 2.25 -> 2.25, 10 -> 10
export function watchCurrency(cb){fs.onSnapshot(fs.doc(db,'settings','main'),s=>{CUR=(s.exists()&&s.data().currency)||'₹';cb()})}
export function requireLogin(start){
  onAuthStateChanged(auth,u=>{
    if(u){$('#login')?.remove();start(u);return}
    document.body.insertAdjacentHTML('afterbegin',`<main id="login"><h3>Staff login</h3>
    <div class="row"><input id="em" type="email" placeholder="Email"><input id="pw" type="password" placeholder="Password">
    <button id="lg">Login</button></div></main>`);
    $('#lg').onclick=()=>signInWithEmailAndPassword(auth,$('#em').value,$('#pw').value).catch(()=>alert('Wrong email or password'));
  });
}
export function bill(orders){const m={};orders.forEach(o=>o.lines.forEach(l=>{const k=l.name+'|'+l.price;m[k]=m[k]||{...l,qty:0};m[k].qty+=l.qty}));
  const rows=Object.values(m);return {rows,total:Math.round(rows.reduce((a,l)=>a+l.price*l.qty,0)*100)/100}}
export function printBill(table,orders){const {rows,total}=bill(orders);
  $('#receipt').innerHTML=`<h3 style="text-align:center">${esc(HOTEL_NAME)}</h3><div>Table ${esc(table)} - ${new Date().toLocaleString()}</div><hr>
  ${rows.map(l=>`<div class="r"><span>${esc(l.name)} x${l.qty}</span><span>${money(l.price*l.qty)}</span></div>`).join('')}
  <hr><div class="r"><b>TOTAL</b><b>${money(total)}</b></div><p style="text-align:center">Thank you!</p>`;
  window.print();}
export function waText(table,orders){const {rows,total}=bill(orders);
  return `*${HOTEL_NAME}*\nTable ${table}\n`+rows.map(l=>`${l.name} x${l.qty} = ${money(l.price*l.qty)}`).join('\n')+`\n*Total: ${money(total)}*\nThank you!`}

if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
