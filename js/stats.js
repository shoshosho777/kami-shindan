/*
 * 「同じ神様だった人数」の集計
 *
 * いまは仮実装として、この端末（ブラウザ）の中だけに記録しています。
 * あとで Firebase などのサーバーにつなぐときは、下の LocalStatsAdapter と
 * 同じ形（record と get の2つの関数）を持つものを作って、
 * 一番下の `KamiStats.adapter = ...` を差し替えるだけで動くようにしてあります。
 *
 *   record(editionId, godId) … 結果を1件記録する（Promise を返す）
 *   get(editionId)           … { counts: { godId: 人数 }, total: 合計人数 } を返す（Promise）
 */
(function (global) {
  var STORAGE_KEY = "kami-shindan-stats-v1";

  function load() {
    try {
      return JSON.parse(global.localStorage.getItem(STORAGE_KEY)) || {};
    } catch (e) {
      return {};
    }
  }

  function save(data) {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      /* 保存できない環境では何もしない */
    }
  }

  var LocalStatsAdapter = {
    isLocal: true,
    record: function (editionId, godId) {
      var data = load();
      data[editionId] = data[editionId] || {};
      data[editionId][godId] = (data[editionId][godId] || 0) + 1;
      save(data);
      return Promise.resolve();
    },
    get: function (editionId) {
      var counts = load()[editionId] || {};
      var total = Object.keys(counts).reduce(function (sum, k) {
        return sum + counts[k];
      }, 0);
      return Promise.resolve({ counts: counts, total: total });
    },
  };

  global.KamiStats = {
    adapter: LocalStatsAdapter,
    record: function (editionId, godId) {
      return this.adapter.record(editionId, godId);
    },
    get: function (editionId) {
      return this.adapter.get(editionId);
    },
  };
})(window);
