/*
 * 日本の神様編
 *
 * ここを書き換えると、神様や質問を変更できます。
 *
 * ■ 性格パラメータ（axes）
 *   passion   … 情熱
 *   wisdom    … 知恵
 *   kindness  … 優しさ
 *   freedom   … 自由
 *   leadership… まとめ力
 *   cheer     … 明るさ
 *
 * ■ 神様（gods）
 *   params は 0〜5 の点数。答えから出た「あなたの点数」と形がいちばん近い神様が結果になります。
 *   match は相性の良い神様の id です。
 *   icon / color は仮のイラスト（プレースホルダ）用です。本番のイラストができたら image に画像パスを入れてください。
 *
 * ■ 質問（questions）
 *   各選択肢の points に、どのパラメータに何点入るかを書きます。
 */
window.KAMI_EDITIONS = window.KAMI_EDITIONS || {};

window.KAMI_EDITIONS.japan = {
  id: "japan",
  title: "日本の神様編",
  subtitle: "あなたにぴったりの日本の神様は？",
  description: "10個の質問に答えると、古事記や日本神話に登場する神様の中から、あなたに似ている神様がわかります。",

  axes: [
    { key: "passion", label: "情熱" },
    { key: "wisdom", label: "知恵" },
    { key: "kindness", label: "優しさ" },
    { key: "freedom", label: "自由" },
    { key: "leadership", label: "まとめ力" },
    { key: "cheer", label: "明るさ" },
  ],

  gods: [
    {
      id: "amaterasu",
      name: "天照大御神",
      reading: "あまてらすおおみかみ",
      title: "太陽のリーダー",
      icon: "☀",
      color: "#f4a62a",
      params: { passion: 2, wisdom: 3, kindness: 4, freedom: 1, leadership: 5, cheer: 4 },
      description:
        "日本の神様の中心ともいえる太陽の女神。あなたは周りを明るく照らし、自然と人が集まってくるリーダータイプ。責任感が強く、みんなのために頑張れる人です。ときには岩戸にこもりたくなるほど抱え込むことも。疲れたら素直に休むのも大切です。",
      match: "amenouzume",
    },
    {
      id: "susanoo",
      name: "須佐之男命",
      reading: "すさのおのみこと",
      title: "嵐の情熱家",
      icon: "🌪",
      color: "#3b6ea5",
      params: { passion: 4, wisdom: 1, kindness: 3, freedom: 5, leadership: 2, cheer: 3 },
      description:
        "ヤマタノオロチを退治した、嵐のように激しい神様。あなたは思い立ったらすぐ行動する情熱家で、型にはまらない自由な人。ぶつかることもあるけれど、大切な人を守るときは誰よりも頼もしい、熱いハートの持ち主です。",
      match: "konohanasakuya",
    },
    {
      id: "tsukuyomi",
      name: "月読命",
      reading: "つくよみのみこと",
      title: "静かな月の賢者",
      icon: "🌙",
      color: "#5b5f97",
      params: { passion: 0, wisdom: 4, kindness: 3, freedom: 3, leadership: 0, cheer: 0 },
      description:
        "夜の世界を治める月の神様。神話の中でも多くを語られない、ミステリアスな存在です。あなたは落ち着いていて、自分の世界をしっかり持っている人。ひとりの時間を大切にし、物事を静かに見つめる観察力があります。",
      match: "omoikane",
    },
    {
      id: "okuninushi",
      name: "大国主命",
      reading: "おおくにぬしのみこと",
      title: "縁結びの人気者",
      icon: "🐇",
      color: "#d9677f",
      params: { passion: 1, wisdom: 3, kindness: 5, freedom: 2, leadership: 4, cheer: 3 },
      description:
        "因幡の白うさぎを助けた、優しさで国をつくった神様。出雲大社の縁結びの神としても有名です。あなたは困っている人を放っておけない優しい人。その人柄で自然とたくさんの縁が生まれ、人に愛されるタイプです。",
      match: "sukunahikona",
    },
    {
      id: "sukunahikona",
      name: "少彦名命",
      reading: "すくなひこなのみこと",
      title: "小さな天才発明家",
      icon: "🌱",
      color: "#6aa84f",
      params: { passion: 2, wisdom: 5, kindness: 3, freedom: 4, leadership: 1, cheer: 4 },
      description:
        "ガガイモの舟に乗ってやってきた小さな神様。大国主命と一緒に国づくりをし、薬やお酒の知恵を広めました。あなたは好奇心旺盛で、アイデアと工夫で周りを助けるタイプ。小回りがきいて、どこへでも軽やかに飛び込んでいけます。",
      match: "okuninushi",
    },
    {
      id: "amenouzume",
      name: "天宇受売命",
      reading: "あめのうずめのみこと",
      title: "笑顔を呼ぶムードメーカー",
      icon: "💃",
      color: "#e2725b",
      params: { passion: 4, wisdom: 1, kindness: 4, freedom: 3, leadership: 0, cheer: 5 },
      description:
        "天岩戸の前で踊り、神々を大笑いさせて太陽を取り戻した芸能の女神。あなたはその場の空気を一瞬で明るくするムードメーカー。人を楽しませることが大好きで、暗い雰囲気を吹き飛ばす力を持っています。",
      match: "amaterasu",
    },
    {
      id: "omoikane",
      name: "思金神",
      reading: "おもいかねのかみ",
      title: "知恵の参謀",
      icon: "📜",
      color: "#7a6a53",
      params: { passion: 1, wisdom: 5, kindness: 2, freedom: 0, leadership: 3, cheer: 1 },
      description:
        "天岩戸に隠れた天照大御神を外に出す作戦を考えた、知恵の神様。あなたは状況を冷静に分析し、最善の作戦を立てられる頭脳派。表に立つよりも、裏でチームを動かす名参謀タイプです。",
      match: "tsukuyomi",
    },
    {
      id: "takemikazuchi",
      name: "建御雷神",
      reading: "たけみかづちのかみ",
      title: "まっすぐな雷の武神",
      icon: "⚡",
      color: "#c9a227",
      params: { passion: 5, wisdom: 3, kindness: 0, freedom: 1, leadership: 4, cheer: 0 },
      description:
        "鹿島神宮にまつられる、雷と剣の武神。国譲りの交渉でも大活躍しました。あなたは正義感が強く、決めたことは最後までやり抜くまっすぐな人。勝負どころで頼りになる、芯の強さを持っています。",
      match: "sarutahiko",
    },
    {
      id: "konohanasakuya",
      name: "木花咲耶姫",
      reading: "このはなさくやひめ",
      title: "一途な桜の女神",
      icon: "🌸",
      color: "#e89bb5",
      params: { passion: 4, wisdom: 3, kindness: 5, freedom: 2, leadership: 1, cheer: 3 },
      description:
        "桜の花のように美しいといわれる女神で、富士山の神様としても知られています。あなたは華やかさと芯の強さをあわせ持つ人。大切な人や信じたことには一途で、いざというときは驚くほどの強さを見せます。",
      match: "susanoo",
    },
    {
      id: "ukanomitama",
      name: "宇迦之御魂神",
      reading: "うかのみたまのかみ",
      title: "実りを育むお稲荷さん",
      icon: "🌾",
      color: "#c0392b",
      params: { passion: 1, wisdom: 3, kindness: 5, freedom: 0, leadership: 2, cheer: 1 },
      description:
        "お稲荷さんとして親しまれる、お米と実りの神様。あなたはコツコツと努力を積み重ね、周りの人を支える縁の下の力持ち。面倒見がよく、あなたのそばにいると安心できると思っている人がたくさんいます。",
      match: "ebisu",
    },
    {
      id: "ebisu",
      name: "恵比寿",
      reading: "えびす",
      title: "笑顔の福の神",
      icon: "🎣",
      color: "#2e86ab",
      params: { passion: 0, wisdom: 2, kindness: 3, freedom: 5, leadership: 0, cheer: 5 },
      description:
        "釣り竿と鯛を持った、七福神の中でも人気の福の神。あなたはいつもニコニコしていて、マイペースに人生を楽しめる人。あなたの笑顔には周りを安心させ、福を呼び込む不思議な力があります。",
      match: "ukanomitama",
    },
    {
      id: "sarutahiko",
      name: "猿田彦神",
      reading: "さるたひこのかみ",
      title: "道をひらく案内人",
      icon: "🧭",
      color: "#8e5a2b",
      params: { passion: 2, wisdom: 4, kindness: 2, freedom: 4, leadership: 4, cheer: 1 },
      description:
        "天孫降臨のとき、神々を地上へと案内した道ひらきの神様。あなたは新しい道を切り開き、迷っている人を導くことができる人。行動力と判断力があり、先頭に立って進むのが似合います。",
      match: "takemikazuchi",
    },
    {
      id: "hachiman",
      name: "八幡神",
      reading: "はちまんしん",
      title: "仲間を守る勝負の神",
      icon: "🏹",
      color: "#9b2335",
      params: { passion: 5, wisdom: 1, kindness: 5, freedom: 1, leadership: 4, cheer: 2 },
      description:
        "全国の八幡宮にまつられる、勝負と守護の神様。武士たちにも深く信仰されました。あなたは負けず嫌いで、仲間のためなら全力で戦える人。チームを守る盾のような存在として、みんなに信頼されています。",
      match: "tenjin",
    },
    {
      id: "tenjin",
      name: "天神様（菅原道真）",
      reading: "てんじんさま",
      title: "努力家の学問の神",
      icon: "🖋",
      color: "#6c3483",
      params: { passion: 3, wisdom: 5, kindness: 1, freedom: 1, leadership: 0, cheer: 1 },
      description:
        "学問の神様として受験生に大人気の天神様。あなたは目標に向かってコツコツ努力できる勉強家。知りたいことはとことん追究する情熱があり、積み上げた努力がいつか大きな花を咲かせます。",
      match: "hachiman",
    },
  ],

  questions: [
    {
      text: "休日はどう過ごしたい？",
      choices: [
        { text: "外で思いきり体を動かす", points: { passion: 2, cheer: 1 } },
        { text: "本や映画で知識を深める", points: { wisdom: 2 } },
        { text: "家族や友達とのんびり", points: { kindness: 2, cheer: 1 } },
        { text: "気ままにひとり旅", points: { freedom: 2 } },
      ],
    },
    {
      text: "グループでのあなたの役割は？",
      choices: [
        { text: "みんなをまとめるリーダー", points: { leadership: 2 } },
        { text: "場を盛り上げるムードメーカー", points: { cheer: 2 } },
        { text: "作戦を考える参謀", points: { wisdom: 2, leadership: 1 } },
        { text: "みんなを支えるサポート役", points: { kindness: 2 } },
      ],
    },
    {
      text: "困っている人がいたら？",
      choices: [
        { text: "すぐに駆けつける", points: { passion: 1, kindness: 2 } },
        { text: "一緒に解決策を考える", points: { wisdom: 2 } },
        { text: "そっと見守る", points: { freedom: 1, kindness: 1 } },
        { text: "周りの人を巻き込んで助ける", points: { leadership: 2 } },
      ],
    },
    {
      text: "いちばん好きな時間帯は？",
      choices: [
        { text: "朝", points: { leadership: 1, passion: 1 } },
        { text: "昼", points: { cheer: 2 } },
        { text: "夕方", points: { kindness: 2 } },
        { text: "夜", points: { wisdom: 1, freedom: 1 } },
      ],
    },
    {
      text: "いちばん大事にしたいものは？",
      choices: [
        { text: "勝つこと", points: { passion: 2 } },
        { text: "知識", points: { wisdom: 2 } },
        { text: "人とのつながり", points: { kindness: 2 } },
        { text: "自由", points: { freedom: 2 } },
      ],
    },
    {
      text: "行ってみたい場所は？",
      choices: [
        { text: "雄大な山", points: { passion: 1, leadership: 1 } },
        { text: "きらめく海", points: { freedom: 1, cheer: 1 } },
        { text: "にぎやかな都会", points: { cheer: 2 } },
        { text: "歴史ある町並み", points: { wisdom: 2 } },
      ],
    },
    {
      text: "ピンチのとき、あなたは？",
      choices: [
        { text: "正面から突破する", points: { passion: 2 } },
        { text: "冷静に分析する", points: { wisdom: 2 } },
        { text: "仲間を頼る", points: { kindness: 1, leadership: 1 } },
        { text: "笑ってなんとかする", points: { cheer: 1, freedom: 1 } },
      ],
    },
    {
      text: "友達によく言われるのは？",
      choices: [
        { text: "頼りになる", points: { leadership: 2 } },
        { text: "面白い", points: { cheer: 2 } },
        { text: "落ち着いている", points: { wisdom: 1, freedom: 1 } },
        { text: "優しい", points: { kindness: 2 } },
      ],
    },
    {
      text: "大金が手に入ったら？",
      choices: [
        { text: "新しいことに挑戦する", points: { passion: 2 } },
        { text: "コツコツ貯めておく", points: { wisdom: 1, kindness: 1 } },
        { text: "みんなにごちそうする", points: { leadership: 1, cheer: 1 } },
        { text: "世界中を旅する", points: { freedom: 2 } },
      ],
    },
    {
      text: "自分を自然にたとえると？",
      choices: [
        { text: "太陽", points: { leadership: 2, cheer: 1 } },
        { text: "月", points: { wisdom: 1, freedom: 1 } },
        { text: "嵐", points: { passion: 2, freedom: 1 } },
        { text: "花", points: { kindness: 2, cheer: 1 } },
      ],
    },
  ],
};
