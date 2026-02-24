(function(){
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  const storageKey = "lumilash_checkout_link_v1";

  const checkoutLinkInput = document.getElementById("checkoutLink");
  const saveBtn = document.getElementById("saveLink");
  const clearBtn = document.getElementById("clearLink");
  const checkoutBtn = document.getElementById("checkoutBtn");
  const copyPix = document.getElementById("copyPix");

  function setCheckoutLink(url){
    if (!checkoutBtn) return;
    if (url){
      checkoutBtn.href = url;
      checkoutBtn.textContent = "Comprar agora";
    } else {
      checkoutBtn.href = "#";
      checkoutBtn.textContent = "Cole o link do checkout para comprar";
    }
  }

  function load(){
    const saved = localStorage.getItem(storageKey) || "";
    if (checkoutLinkInput) checkoutLinkInput.value = saved;
    setCheckoutLink(saved);
  }

  function isLikelyUrl(v){
    try{
      const u = new URL(v);
      return u.protocol === "http:" || u.protocol === "https:";
    } catch { return false; }
  }

  saveBtn?.addEventListener("click", () => {
    const v = (checkoutLinkInput?.value || "").trim();
    if (v && !isLikelyUrl(v)){
      alert("Cole um link válido (https://...)");
      return;
    }
    localStorage.setItem(storageKey, v);
    setCheckoutLink(v);
    alert("Link do checkout salvo!");
  });

  clearBtn?.addEventListener("click", () => {
    localStorage.removeItem(storageKey);
    if (checkoutLinkInput) checkoutLinkInput.value = "";
    setCheckoutLink("");
  });

  checkoutBtn?.addEventListener("click", (e) => {
    if (!checkoutBtn.href || checkoutBtn.href.endsWith("#")) {
      e.preventDefault();
      checkoutLinkInput?.focus();
      alert("Antes, cole e salve seu link de checkout.");
    }
  });

  copyPix?.addEventListener("click", async () => {
    const v = (checkoutBtn?.href || "").trim();
    if (!v || v.endsWith("#")) {
      alert("Cole e salve seu link do checkout primeiro.");
      return;
    }
    try{
      await navigator.clipboard.writeText(v);
      alert("Link copiado!");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = v;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      alert("Link copiado!");
    }
  });

  load();
})();