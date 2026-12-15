/*
 * 画面の切り替えと表示
 */
(function () {
  var LOADING_MS = 2200; // 診断中の演出を見せる時間（ミリ秒）

  var state = {
    edition: null,
    current: 0,
    answers: [],
  };

  function $(id) {
    return document.getElementById(id);
  }

  function showScreen(name) {
    document.querySelectorAll(".screen").forEach(function (el) {
      el.classList.toggle("active", el.id === "screen-" + name);
    });
    window.scrollTo(0, 0);
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  // ---------- トップ画面 ----------
  function renderTop() {
    var list = $("edition-list");
    list.innerHTML = "";
    window.KAMI_EDITION_LIST.forEach(function (item) {
      var edition = window.KAMI_EDITIONS[item.id];
      var available = !item.comingSoon && edition;
      var button = el("button", "edition-button" + (available ? "" : " disabled"));
      button.type = "button";
      button.disabled = !available;
      button.appendChild(el("span", "edition-icon", item.icon));
      var textBox = el("span", "edition-text");
      textBox.appendChild(el("span", "edition-label", item.label));
      textBox.appendChild(
        el("span", "edition-sub", available ? edition.subtitle : "準備中…お楽しみに！")
      );
      button.appendChild(textBox);
      if (available) {
        button.addEventListener("click", function () {
          startQuiz(edition);
        });
      }
      list.appendChild(button);
    });
  }

  // ---------- 質問画面 ----------
  function startQuiz(edition) {
    state.edition = edition;
    state.current = 0;
    state.answers = new Array(edition.questions.length).fill(null);
    renderQuestion();
    showScreen("quiz");
  }

  function renderQuestion() {
    var edition = state.edition;
    var total = edition.questions.length;
    var question = edition.questions[state.current];

    $("progress-text").textContent = "Q" + (state.current + 1) + " / " + total;
    $("progress-bar").style.width = (state.current / total) * 100 + "%";
    $("question-text").textContent = question.text;
    $("back-button").textContent = state.current === 0 ? "← トップへ" : "← 戻る";

    var choices = $("choices");
    choices.innerHTML = "";
    question.choices.forEach(function (choice, index) {
      var button = el("button", "choice-button", choice.text);
      button.type = "button";
      if (state.answers[state.current] === index) button.classList.add("selected");
      button.addEventListener("click", function () {
        selectChoice(index);
      });
      choices.appendChild(button);
    });
  }

  function selectChoice(index) {
    state.answers[state.current] = index;
    if (state.current < state.edition.questions.length - 1) {
      state.current++;
      renderQuestion();
    } else {
      $("progress-bar").style.width = "100%";
      finish();
    }
  }

  function goBack() {
    if (state.current === 0) {
      showScreen("top");
      return;
    }
    state.current--;
    renderQuestion();
  }

  // ---------- 診断中 → 結果 ----------
  function finish() {
    var edition = state.edition;
    var result = window.KamiDiagnose.diagnose(edition, state.answers);
    showScreen("loading");

    var recorded = window.KamiStats.record(edition.id, result.god.id)
      .catch(function () {})
      .then(function () {
        return window.KamiStats.get(edition.id);
      })
      .catch(function () {
        return null;
      });
    var wait = new Promise(function (resolve) {
      setTimeout(resolve, LOADING_MS);
    });

    Promise.all([recorded, wait]).then(function (values) {
      renderResult(result, values[0]);
      showScreen("result");
    });
  }

  function renderEmblem(container, god, small) {
    container.innerHTML = "";
    container.className = small ? "emblem small" : "emblem";
    container.style.setProperty("--god-color", god.color);
    if (god.image) {
      var img = el("img");
      img.src = god.image;
      img.alt = god.name;
      container.appendChild(img);
    } else {
      container.appendChild(el("span", "emblem-icon", god.icon));
    }
  }

  function renderResult(result, stats) {
    var edition = state.edition;
    var god = result.god;

    renderEmblem($("result-emblem"), god, false);
    $("result-title").textContent = god.title;
    $("result-name").textContent = god.name;
    $("result-reading").textContent = god.reading;
    $("result-description").textContent = god.description;

    // 性格バランス
    var traits = $("result-traits");
    traits.innerHTML = "";
    var max = Math.max.apply(
      null,
      edition.axes.map(function (a) {
        return result.scores[a.key] || 0;
      }).concat([1])
    );
    edition.axes.forEach(function (axis) {
      var row = el("div", "trait");
      row.appendChild(el("span", "trait-label", axis.label));
      var bar = el("div", "trait-bar");
      var fill = el("div", "trait-fill");
      fill.style.width = ((result.scores[axis.key] || 0) / max) * 100 + "%";
      fill.style.background = god.color;
      bar.appendChild(fill);
      row.appendChild(bar);
      traits.appendChild(row);
    });

    // 同じ神様だった人数
    if (stats && stats.total > 0) {
      var count = stats.counts[god.id] || 0;
      var percent = Math.round((count / stats.total) * 1000) / 10;
      $("result-stats").innerHTML = "";
      $("result-stats").appendChild(
        document.createTextNode(stats.total.toLocaleString() + "人中 ")
      );
      $("result-stats").appendChild(el("strong", null, count.toLocaleString() + "人"));
      $("result-stats").appendChild(document.createTextNode("（" + percent + "%）"));
    } else {
      $("result-stats").textContent = "集計できませんでした";
    }
    $("result-stats-note").textContent =
      window.KamiStats.adapter.isLocal
        ? "※ 現在はお試し版のため、この端末で診断した回数で集計しています。"
        : "";

    // 相性の良い神様
    var matchGod = edition.gods.filter(function (g) {
      return g.id === god.match;
    })[0];
    var match = $("result-match");
    match.innerHTML = "";
    if (matchGod) {
      var emblem = el("div");
      renderEmblem(emblem, matchGod, true);
      match.appendChild(emblem);
      var info = el("div", "match-info");
      info.appendChild(el("p", "match-title", matchGod.title));
      info.appendChild(el("p", "match-name", matchGod.name));
      match.appendChild(info);
    }

    // シェア
    var url = location.origin + location.pathname;
    var text =
      "私にぴったりの神様は「" + god.name + "」でした！【" + god.title + "】\n#神様診断 #" + edition.title;
    $("share-x").href =
      "https://twitter.com/intent/tweet?text=" +
      encodeURIComponent(text) +
      "&url=" +
      encodeURIComponent(url);
    $("share-line").href =
      "https://line.me/R/share?text=" + encodeURIComponent(text + "\n" + url);
  }

  // ---------- ボタン ----------
  $("back-button").addEventListener("click", goBack);
  $("retry-button").addEventListener("click", function () {
    startQuiz(state.edition);
  });
  $("top-button").addEventListener("click", function () {
    showScreen("top");
  });

  renderTop();
})();
