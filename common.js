import {initializeApp} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import * as fs from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {getAuth,signInWithEmailAndPassword,onAuthStateChanged} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {firebaseConfig,HOTEL_NAME} from "./firebase-config.js";
const app=initializeApp(firebaseConfig);
export const db=fs.getFirestore(app), auth=getAuth(app), F=fs;
export const $=s=>document.querySelector(s);
export function requireLogin(start){
  onAuthStateChanged(auth,u=>{
    if(u){$('#login')?.remove();start(u);return}
    document.body.insertAdjacentHTML('afterbegin',`<main id="login"><h3>Staff login</h3>
    <div class="row"><input id="em" type="email" placeholder="Email"><input id="pw" type="password" placeholder="Password">
    <button id="lg">Login</button></div></main>`);
    $('#lg').onclick=()=>signInWithEmailAndPassword(auth,$('#em').value,$('#pw').value).catch(()=>alert('Wrong email or password'));
  });
}
export function printBill(table,orders){
  const m={};orders.forEach(o=>o.lines.forEach(l=>{const k=l.name+'|'+l.price;m[k]=m[k]||{...l,qty:0};m[k].qty+=l.qty}));
  let t=0;const rows=Object.values(m).map(l=>{t+=l.price*l.qty;
    return `<div class="r"><span>${l.name} x${l.qty}</span><span>${l.price*l.qty}</span></div>`}).join('');
  $('#receipt').innerHTML=`<h3 style="text-align:center">${HOTEL_NAME}</h3><div>Table ${table} - ${new Date().toLocaleString()}</div><hr>${rows}<hr><div class="r"><b>TOTAL</b><b>₹${t}</b></div><p style="text-align:center">Thank you!</p>`;
  window.print();
}
