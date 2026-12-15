/*
 * トップ画面に並ぶ「編」の一覧
 *
 * 新しい編を追加するときは：
 *   1. js/editions/ に japan.js をまねたファイルを作る（例: world.js）
 *   2. index.html に <script src="js/editions/world.js"></script> を追加する
 *   3. 下の一覧の comingSoon を外す
 */
window.KAMI_EDITION_LIST = [
  { id: "japan", label: "日本の神様編", icon: "⛩" },
  { id: "world", label: "世界の神様編", icon: "🌍", comingSoon: true },
];
