const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
const toast = document.getElementById('toast');
function notify(message){toast.textContent=message;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2200)}
async function copyLink(){try{await navigator.clipboard.writeText(location.href);notify('Website link copied!')}catch{notify('Please copy the website address from your browser.')}}
document.getElementById('copyButton').addEventListener('click',copyLink);
document.getElementById('shareButton').addEventListener('click',async()=>{const data={title:document.title,text:"Connect with me through Chala's official social networks.",url:location.href};if(navigator.share){try{await navigator.share(data)}catch(e){if(e.name!=='AbortError')notify('Sharing is not available right now.')}}else{await copyLink()}});
const qr=document.getElementById('qrcode');
if(window.QRCode){new QRCode(qr,{text:location.href,width:156,height:156,colorDark:'#17211b',colorLight:'#ffffff',correctLevel:QRCode.CorrectLevel.H})}else{qr.textContent='Connect to the internet to load the QR code.'}
document.getElementById('downloadQr').addEventListener('click',()=>{const img=qr.querySelector('img');const canvas=qr.querySelector('canvas');const src=img?.src||canvas?.toDataURL('image/png');if(!src){notify('QR code is not ready yet.');return}const a=document.createElement('a');a.href=src;a.download='chala-journey-qr.png';a.click();notify('QR code downloaded!')});
