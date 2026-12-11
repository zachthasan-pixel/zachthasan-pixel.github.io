/* "Share this book" on book pages: the phone's own share sheet where there is one,
   otherwise copy the page's address. */
document.querySelectorAll(".sharebtn").forEach(function (btn) {
  var note = btn.parentElement.querySelector(".sharenote");
  var say = function (text) {
    if (!note) return;
    note.textContent = text;
    setTimeout(function () { note.textContent = ""; }, 2500);
  };
  btn.addEventListener("click", async function () {
    var url = location.href.split(/[?#]/)[0];
    var title = btn.getAttribute("data-share-title") || document.title;
    if (navigator.share) {
      try { await navigator.share({ title: title, url: url }); return; }
      catch (e) { if (e && e.name === "AbortError") return; }
    }
    try { await navigator.clipboard.writeText(url); say("Link copied"); }
    catch (e) { say(url); }
  });
});
