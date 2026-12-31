// The fragment stays in the browser. Only a thread UUID can enter the app URL.
function openThread() {
  const id = location.hash.slice(1);
  const valid = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(id);
  const button = document.getElementById("open");
  document.getElementById("missing").hidden = valid;
  document.getElementById("ready").hidden = !valid;
  if (!valid) {
    button.removeAttribute("href");
    return;
  }
  button.href = "codex://threads/" + id.toLowerCase();
  location.replace(button.href);
}

window.addEventListener("hashchange", openThread);
openThread();
