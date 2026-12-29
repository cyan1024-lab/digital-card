// 배포 주소가 바뀌면 여기를 수정하고 QR 이미지 및 Open Graph 주소도 갱신하세요.
const CARD_URL = "https://cyan1024-lab.github.io/digital-card/";
const status = document.getElementById("status");
const announce = (message) => { status.textContent = message; };
async function copyLink() {
  try {
    if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(CARD_URL);
    else {
      const field = document.createElement("textarea");
      field.value = CARD_URL; field.setAttribute("readonly", ""); field.style.cssText = "position:fixed;left:0;top:0;opacity:0";
      document.body.append(field); field.select(); const ok = document.execCommand("copy"); field.remove(); if (!ok) throw new Error("copy");
    }
    announce("명함 주소를 복사했습니다.");
  } catch { announce("자동 복사를 지원하지 않습니다. 주소: " + CARD_URL); }
}
document.getElementById("copy").addEventListener("click", copyLink);
document.getElementById("share").addEventListener("click", async () => {
  if (!navigator.share) { await copyLink(); return; }
  try { await navigator.share({title:"김지현 | 경운대학교 간호학과",text:"김지현 조교수 디지털 명함",url:CARD_URL}); }
  catch(error) { if(error.name !== "AbortError") await copyLink(); }
});
const qr = document.getElementById("qr-panel");
const toggle = document.getElementById("qr-button");
toggle.addEventListener("click",()=>{qr.hidden = !qr.hidden;toggle.setAttribute("aria-expanded",String(!qr.hidden));});
if(location.protocol === "file:" || location.hostname !== "cyan1024-lab.github.io") document.getElementById("qr-note").textContent="배포 예정 주소입니다. GitHub Pages 배포 후 접속할 수 있습니다.";
