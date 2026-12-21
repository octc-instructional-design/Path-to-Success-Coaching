/* For Success Coaches access gate. A courtesy gate, not security: GitHub Pages
   serves every file publicly, and the page text is visible in the repository.
   Keep anything confidential off these pages.
   To change the code, replace CODE with btoa('newcode') (run it in any browser console). */
(function () {
  "use strict";
  var CODE = "cGF0aHRvc3VjY2Vzcw==", KEY = "pts-coaches";
  var root = document.documentElement;
  function isOpen() { try { return localStorage.getItem(KEY) === "1"; } catch (e) { return false; } }
  if (isOpen()) return;
  root.classList.add("gated");
  document.addEventListener("DOMContentLoaded", function () {
    var g = document.createElement("div");
    g.className = "gate";
    g.innerHTML =
      '<form class="gate-card" role="dialog" aria-modal="true" aria-labelledby="gate-h" novalidate>' +
      '<img src="../images/sun-mark.svg" alt="" width="60" height="30">' +
      '<h1 id="gate-h">For Success Coaches</h1>' +
      '<p>This section is for OCTC Success Coaches. Enter the access code to continue.</p>' +
      '<label for="gate-code">Access code</label>' +
      '<input id="gate-code" type="password" autocomplete="off" aria-describedby="gate-msg">' +
      '<p id="gate-msg" class="gate-msg" aria-live="polite"></p>' +
      '<button type="submit">Open</button>' +
      '<p class="gate-back"><a href="../index.html">Back to the guide</a></p>' +
      "</form>";
    document.body.appendChild(g);
    var input = g.querySelector("input"), msg = g.querySelector(".gate-msg");
    input.focus();
    g.querySelector("form").addEventListener("submit", function (e) {
      e.preventDefault();
      if (btoa(input.value.trim().toLowerCase()) === CODE) {
        try { localStorage.setItem(KEY, "1"); } catch (err) {}
        g.remove(); root.classList.remove("gated");
        var h = document.querySelector("#main h1"); if (h) { h.setAttribute("tabindex", "-1"); h.focus(); }
      } else {
        msg.textContent = "That code didn\u2019t work. Check with Stephanie Self.";
        input.select();
      }
    });
  });
}());
