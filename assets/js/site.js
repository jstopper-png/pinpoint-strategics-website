(()=>{'use strict';
const c=window.PINPOINT_CONFIG||{},toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('#primary-navigation');
if(toggle&&nav){const close=()=>{toggle.setAttribute('aria-expanded','false');nav.classList.remove('is-open');};toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation menu':'Open navigation menu');nav.classList.toggle('is-open',open);});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});}
document.querySelectorAll('[data-current-year]').forEach(el=>el.textContent=new Date().getFullYear());
const email=document.querySelector('[data-contact-email-link]'),emRow=document.querySelector('[data-contact-email-row]'),phone=document.querySelector('[data-contact-phone-link]'),phRow=document.querySelector('[data-contact-phone-row]');
if(email&&emRow&&/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(c.contactEmail||'')){emRow.hidden=false;email.href='mailto:'+c.contactEmail;email.textContent=c.contactEmail;}
if(phone&&phRow&&c.phoneNumber){phRow.hidden=false;phone.href='tel:'+c.phoneNumber.replace(/[^\\d+]/g,'');phone.textContent=c.phoneNumber;}
const f=document.querySelector('#contact-form');
const highLevelSlot=document.querySelector('#highlevel-form-slot');
const formUrl=(c.highLevelFormUrl||'').trim();
let trustedFormUrl=null;
try {
 if(formUrl){
  const candidate=new URL(formUrl);
  if(candidate.protocol==='https:' && candidate.pathname.startsWith('/widget/form/') && /^[A-Za-z0-9_-]+$/.test(candidate.pathname.slice('/widget/form/'.length).replace(/\/$/,''))){
   trustedFormUrl=candidate.href;
  }
 }
} catch(_ignored) {}
if(trustedFormUrl && highLevelSlot && f){
 const iframe=document.createElement('iframe');
 iframe.title='Pinpoint Strategics secure contact form';
 iframe.src=trustedFormUrl;
 iframe.className='highlevel-form-frame';
 iframe.loading='eager';
 iframe.setAttribute('referrerpolicy','strict-origin-when-cross-origin');
 iframe.setAttribute('allow','clipboard-write');
 highLevelSlot.hidden=false;
 highLevelSlot.appendChild(iframe);
 const privacy=document.createElement('p');
 privacy.className='form-privacy';
 privacy.textContent='Please do not submit classified, export-controlled, sensitive government, or other protected information.';
 highLevelSlot.appendChild(privacy);
 f.hidden=true;
}
if(!f || trustedFormUrl)return;
const s=document.querySelector('#contact-submit'),n=document.querySelector('#form-config-notice'),m=document.querySelector('#form-status');let endpoint=(c.contactFormEndpoint||'').trim(),emailTo=(c.contactEmail||'').trim();
const endpointOK=/^https:\/\//.test(endpoint),emailOK=/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(emailTo);
if(!endpointOK&&!emailOK){if(n)n.hidden=false;if(s){s.disabled=true;s.title='Configure a business email or form provider before accepting inquiries';}}
const state=(message,kind='')=>{if(m){m.textContent=message;m.className='form-status '+(kind?'is-'+kind:'');}};
f.addEventListener('submit',async e=>{e.preventDefault();if(f.elements.website?.value||!f.reportValidity())return;
if(!endpointOK&&!emailOK){state('Online inquiries are not enabled yet.','error');return;}
const d=new FormData(f),fields=Object.fromEntries(d.entries());
if(endpointOK){s.disabled=true;state('Sending…');try{const r=await fetch(endpoint,{method:'POST',body:d,headers:{Accept:'application/json'}});if(!r.ok)throw new Error('Submission rejected');f.reset();state('Thank you. Your inquiry has been submitted.','success');}catch(e){state('We could not send your inquiry. Please try again later.','error');}finally{s.disabled=false;}}
else{const lines=['Name: '+(fields.name||''),'Email: '+(fields.email||''),'Organization: '+(fields.organization||''),'Inquiry type: '+(fields.inquiry_type||''),'',String(fields.message||'')].join('\\n');location.href='mailto:'+emailTo+'?subject='+encodeURIComponent('Pinpoint Strategics inquiry')+'&body='+encodeURIComponent(lines);state('Your email application should open. Please send the message to complete your inquiry.','success');}}
);
})();