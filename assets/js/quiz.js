/* quiz.js — instant-feedback multiple-choice quizzes.
   Data lives in assets/quiz/mNN.js as window.QUIZ["mNN"] = [{q, choices, answer, why}, ...]
   Markup: <div class="quiz" data-quiz="m01"></div>
   Works offline, keyboard accessible (native radio inputs), no network. */
(function () {
  "use strict";

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function build(host) {
    var key = host.getAttribute("data-quiz");
    var data = (window.QUIZ || {})[key];
    if (!data || !data.length) {
      host.appendChild(el("p", "note", "Quiz data for “" + key + "” did not load. Check assets/quiz/" + key + ".js."));
      return;
    }
    var heading = el("h3", null, "Check your understanding");
    host.appendChild(heading);
    host.appendChild(el("p", "note", "Five questions. Every answer is explained as soon as you choose. Nothing is sent anywhere."));

    var answered = 0, correct = 0, total = data.length;
    var scoreLine = el("p", "score");
    scoreLine.setAttribute("aria-live", "polite");

    data.forEach(function (item, qi) {
      var wrap = el("div", "q");
      var p = el("p");
      p.appendChild(el("span", "qnum", "Q" + (qi + 1) + "."));
      p.appendChild(document.createTextNode(item.q));
      wrap.appendChild(p);

      var list = el("ul", "choices");
      var name = key + "-q" + qi;
      var feedback = el("div", "feedback");
      feedback.setAttribute("role", "status");

      item.choices.forEach(function (choiceText, ci) {
        var li = el("li");
        var label = el("label", "choice");
        var input = document.createElement("input");
        input.type = "radio";
        input.name = name;
        input.value = String(ci);
        var span = el("span", null, choiceText);
        label.appendChild(input);
        label.appendChild(span);
        li.appendChild(label);
        list.appendChild(li);

        input.addEventListener("change", function () {
          if (wrap.getAttribute("data-done") === "1") return;
          wrap.setAttribute("data-done", "1");
          answered++;
          var right = ci === item.answer;
          if (right) correct++;
          feedback.className = "feedback " + (right ? "correct" : "wrong");
          feedback.innerHTML = "";
          var verdict = el("span", "verdict", right ? "Correct." : "Not quite — the correct answer is " +
            String.fromCharCode(65 + item.answer) + ".");
          feedback.appendChild(verdict);
          feedback.appendChild(document.createTextNode(item.why));
          // lock the other inputs of this question
          Array.prototype.forEach.call(list.querySelectorAll("input"), function (i2) {
            i2.disabled = true;
            if (i2.value === String(item.answer)) i2.parentNode.style.borderColor = "#1c6b3a";
            else if (i2.checked) i2.parentNode.style.borderColor = "#9b2020";
          });
          scoreLine.textContent = "Answered " + answered + " of " + total + ". Correct so far: " + correct + ".";
        });
      });

      wrap.appendChild(list);
      wrap.appendChild(feedback);
      host.appendChild(wrap);
    });

    scoreLine.textContent = "Answered 0 of " + total + ".";
    host.appendChild(scoreLine);

    var reset = el("button", "reset", "Start the quiz again");
    reset.type = "button";
    reset.addEventListener("click", function () {
      host.innerHTML = "";
      build(host);
      host.querySelector("input") && host.querySelector("input").focus();
    });
    host.appendChild(reset);
  }

  function init() {
    Array.prototype.forEach.call(document.querySelectorAll(".quiz"), function (host) {
      if (!host.getAttribute("data-built")) {
        host.setAttribute("data-built", "1");
        build(host);
      }
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
  window.SiteQuiz = { init: init };
})();
