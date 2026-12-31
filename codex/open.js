// Only canonical, unpadded Base64URL for exactly 16 bytes is accepted.
// The last character contains two data bits and four zero padding bits.
function decodeThread(value) {
  if (!/^[A-Za-z0-9_-]{21}[AQgw]$/.test(value)) return null;
  const bytes = atob(value.replace(/-/g, "+").replace(/_/g, "/") + "==");
  const hex = Array.from(bytes, c => c.charCodeAt(0).toString(16).padStart(2, "0")).join("");
  return [hex.slice(0, 8), hex.slice(8, 12), hex.slice(12, 16), hex.slice(16, 20), hex.slice(20)].join("-");
}

function openThread() {
  const id = decodeThread(location.hash.slice(1));
  const button = document.getElementById("open");
  document.getElementById("missing").hidden = !!id;
  document.getElementById("ready").hidden = !id;
  if (!id) {
    button.removeAttribute("href");
    return;
  }
  button.href = "codex://threads/" + id;
  location.replace(button.href);
}

window.addEventListener("hashchange", openThread);
openThread();
