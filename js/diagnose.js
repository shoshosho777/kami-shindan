/*
 * 診断ロジック
 *
 * 1. 選んだ答えの points を足し合わせて「あなたの点数」を作る
 * 2. あなたの点数と各神様の params を比べ、形がいちばん似ている神様を選ぶ
 *    （それぞれの平均を引いてから比べる「相関」のような計算なので、
 *      点数の大きさではなく「どこが高くてどこが低いか」で判定されます）
 */
(function (global) {
  function sumScores(edition, answers) {
    var scores = {};
    edition.axes.forEach(function (axis) {
      scores[axis.key] = 0;
    });
    answers.forEach(function (choiceIndex, questionIndex) {
      if (choiceIndex == null) return;
      var choice = edition.questions[questionIndex].choices[choiceIndex];
      Object.keys(choice.points || {}).forEach(function (key) {
        scores[key] = (scores[key] || 0) + choice.points[key];
      });
    });
    return scores;
  }

  function centered(edition, values) {
    var keys = edition.axes.map(function (a) {
      return a.key;
    });
    var list = keys.map(function (k) {
      return values[k] || 0;
    });
    var mean =
      list.reduce(function (a, b) {
        return a + b;
      }, 0) / list.length;
    return list.map(function (v) {
      return v - mean;
    });
  }

  function similarity(a, b) {
    var dot = 0;
    var na = 0;
    var nb = 0;
    for (var i = 0; i < a.length; i++) {
      dot += a[i] * b[i];
      na += a[i] * a[i];
      nb += b[i] * b[i];
    }
    if (na === 0 || nb === 0) return 0;
    return dot / Math.sqrt(na * nb);
  }

  function diagnose(edition, answers) {
    var scores = sumScores(edition, answers);
    var user = centered(edition, scores);
    var best = null;
    var bestScore = -Infinity;
    edition.gods.forEach(function (god) {
      var s = similarity(user, centered(edition, god.params));
      if (s > bestScore) {
        bestScore = s;
        best = god;
      }
    });
    return { god: best, scores: scores };
  }

  global.KamiDiagnose = { diagnose: diagnose, sumScores: sumScores };
})(typeof window !== "undefined" ? window : globalThis);
