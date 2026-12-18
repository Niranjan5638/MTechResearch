/* stepper.js — step-through diagrams for anything sequential.
   Markup:
     <div class="stepper" data-stepper="m02-schedule" tabindex="0">
       <div class="stepper-stage"> <svg>… elements with data-step="0" / "0 1" …</svg> </div>
       <div class="stepper-controls">
         <button data-prev>← Previous</button>
         <span class="stepper-status" aria-live="polite"></span>
         <button data-next>Next →</button>
       </div>
       <p class="stepper-caption"></p>
       <script type="application/json" class="stepper-steps">["caption 0","caption 1"]</script>
     </div>
   Every element carrying data-step is dimmed unless its list contains the current step.
   Keyboard: ← / → while the stepper has focus. Touch: the two buttons. */
(function () {
  "use strict";

  function initOne(root) {
    var stepsNode = root.querySelector(".stepper-steps");
    var captions = [];
    try { captions = JSON.parse(stepsNode.textContent); } catch (e) { captions = []; }
    var stage = root.querySelector(".stepper-stage") || root;
    var nodes = Array.prototype.slice.call(root.querySelectorAll("[data-step]"));
    var prev = root.querySelector("[data-prev]");
    var next = root.querySelector("[data-next]");
    var status = root.querySelector(".stepper-status");
    var caption = root.querySelector(".stepper-caption");
    var i = 0;

    function render() {
      nodes.forEach(function (n) {
        var list = (n.getAttribute("data-step") || "").split(/[\s,]+/);
        var on = list.indexOf(String(i)) !== -1;
        if (on) n.classList.remove("hidden-step");
        else n.classList.add("hidden-step");
      });
      if (status) status.textContent = "Step " + (i + 1) + " of " + captions.length;
      if (caption) caption.textContent = captions[i] || "";
      if (prev) prev.disabled = i === 0;
      if (next) next.disabled = i >= captions.length - 1;
    }

    function go(d) {
      var n = i + d;
      if (n < 0 || n >= captions.length) return;
      i = n;
      render();
    }

    if (prev) prev.addEventListener("click", function () { go(-1); });
    if (next) next.addEventListener("click", function () { go(1); });
    root.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "PageDown") { go(1); e.preventDefault(); }
      else if (e.key === "ArrowLeft" || e.key === "PageUp") { go(-1); e.preventDefault(); }
      else if (e.key === "Home") { i = 0; render(); e.preventDefault(); }
      else if (e.key === "End") { i = captions.length - 1; render(); e.preventDefault(); }
    });
    if (captions.length) render();
  }

  function init() {
    Array.prototype.forEach.call(document.querySelectorAll(".stepper"), initOne);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
  window.SiteStepper = { init: init };
})();
