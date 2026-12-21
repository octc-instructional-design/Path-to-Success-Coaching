/* Printable tools: print button, two-step clear, plain-text paste, and
   marking which resources were picked. Nothing is saved anywhere. */
(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    var printBtn = document.querySelector("[data-print]");
    if (printBtn) printBtn.addEventListener("click", function () { window.print(); });

    var clearBtn = document.querySelector("[data-clear]");
    if (clearBtn) {
      var armed = false, label = clearBtn.textContent, timer;
      clearBtn.addEventListener("click", function () {
        if (!armed) {
          armed = true;
          clearBtn.textContent = "Click again to clear everything";
          timer = setTimeout(function () { armed = false; clearBtn.textContent = label; }, 4000);
          return;
        }
        clearTimeout(timer);
        document.querySelectorAll(".in").forEach(function (el) { el.textContent = ""; });
        document.querySelectorAll(".sheet input[type=checkbox]").forEach(function (el) { el.checked = false; });
        document.querySelectorAll(".res-list li").forEach(function (li) { li.classList.remove("picked"); });
        armed = false; clearBtn.textContent = label;
        var first = document.querySelector(".in");
        if (first) first.focus();
      });
    }

    /* Paste as plain text so formatting from other programs doesn't come along */
    document.querySelectorAll(".in").forEach(function (el) {
      el.addEventListener("paste", function (e) {
        e.preventDefault();
        var text = (e.clipboardData || window.clipboardData).getData("text");
        document.execCommand("insertText", false, text);
      });
    });

    /* Resources the coach checks are the only ones that print */
    document.querySelectorAll(".res-list input[type=checkbox]").forEach(function (box) {
      box.addEventListener("change", function () {
        box.closest("li").classList.toggle("picked", box.checked);
        var any = document.querySelector(".res-list li.picked");
        var empty = document.querySelector(".res-empty-print");
        if (empty) empty.hidden = !!any;
      });
    });
  });
}());
