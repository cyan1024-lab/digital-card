const CARD_URL =
  "https://cyan1024-lab.github.io/digital-card/";

const status = document.getElementById("status");

function announce(message) {
  status.textContent = message;
}

async function copyLink() {
  try {
    await navigator.clipboard.writeText(CARD_URL);
    announce("명함 주소를 복사했습니다.");
    return;
  } catch {}

  const field = document.createElement("textarea");
  field.value = CARD_URL;
  document.body.appendChild(field);
  field.focus();
  field.select();
  field.setSelectionRange(0, field.value.length);

  let copied = false;

  try {
    copied = document.execCommand("copy");
  } catch {}

  field.remove();

  if (copied) {
    announce("명함 주소를 복사했습니다.");
  } else {
    window.prompt("아래 명함 주소를 복사하세요.", CARD_URL);
  }
}

document.getElementById("copy")
  .addEventListener("click", copyLink);

document.getElementById("share")
  .addEventListener("click", async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "김지현 교수 디지털 명함",
          url: CARD_URL
        });
        return;
      } catch (error) {
        if (error.name === "AbortError") return;
      }
    }
    await copyLink();
  });

const qr = document.getElementById("qr-panel");
const toggle = document.getElementById("qr-button");

toggle.addEventListener("click", () => {
  qr.hidden = !qr.hidden;
  toggle.setAttribute("aria-expanded", String(!qr.hidden));
});
