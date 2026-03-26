const { useState, useEffect, useCallback, useRef } = React;

const PF = {
  mercari: { n: "メルカリ", fee: 0.1, c: "#FF0211" },
  rakuma: { n: "ラクマ", fee: 0.06, c: "#9333ea" },
  yahoo: { n: "ヤフオク", fee: 0.1, c: "#FF6633" },
};
const SHIP = [
  { id: "nekoposu", n: "ネコポス", c: 210, box: 0, note: "A4/3cm/1kg" },
  { id: "yupacket", n: "ゆうパケット", c: 230, box: 0, note: "A4/3cm/1kg" },
  { id: "compact", n: "宅急便コンパクト", c: 450, box: 70, note: "+BOX¥70" },
  { id: "yup", n: "ゆうパケットプラス", c: 455, box: 65, note: "+BOX¥65" },
  { id: "t60", n: "宅急便60", c: 750, box: 0, note: "〜2kg" },
  { id: "t80", n: "宅急便80", c: 850, box: 0, note: "〜5kg" },
  { id: "t100", n: "宅急便100", c: 1050, box: 0, note: "〜10kg" },
];
const YEN = n => `¥${Math.round(n || 0).toLocaleString()}`;
const TABS = [
  { id: "discover", icon: "🔍", label: "発掘" },
  { id: "research", icon: "📊", label: "リサーチ" },
  { id: "calc", icon: "💰", label: "利益計算" },
  { id: "inventory", icon: "📋", label: "管理" },
];

const DD = {
  ranking: {
    title: "利益率が高いジャンル TOP10",
    items: [
      { rank:1, name:"トレーディングカード", profitRate:"50〜300%", avgBuyPrice:"¥100〜¥5,000", avgSellPrice:"¥500〜¥50,000", examples:["ポケモンカード","遊戯王","ワンピースカード"], difficulty:"medium", size:"small", demandLevel:"high", tip:"レアカードの相場知識が重要。未開封BOX買いで当たりを狙う方法も。シングル買いが安全。", riskNote:"相場変動が激しい。偽物に注意。", whereToFind:"カードショップ、ブックオフ、メルカリ", bestPlatform:"mercari" },
      { rank:2, name:"限定コスメ・化粧品", profitRate:"30〜70%", avgBuyPrice:"¥2,000〜¥6,000", avgSellPrice:"¥5,000〜¥15,000", examples:["クリスマスコフレ","限定パレット","韓国コスメ"], difficulty:"easy", size:"small", demandLevel:"high", tip:"季節限定品は販売終了後に高騰。百貨店の発売日に並んで購入が王道。", riskNote:"使用期限あり。メルカリの出品規約を確認。", whereToFind:"百貨店、ドラッグストア、公式オンライン", bestPlatform:"mercari" },
      { rank:3, name:"ゲームソフト・本体", profitRate:"20〜60%", avgBuyPrice:"¥1,000〜¥20,000", avgSellPrice:"¥3,000〜¥30,000", examples:["Switch限定版","PS5ソフト","レトロゲーム"], difficulty:"easy", size:"small", demandLevel:"high", tip:"廃盤・限定版が狙い目。ゲオやブックオフのセール時に仕入れ。", riskNote:"新作は値崩れが早い。傷・動作確認必須。", whereToFind:"ゲオ、ブックオフ、ハードオフ", bestPlatform:"mercari" },
      { rank:4, name:"アイドル・アーティストグッズ", profitRate:"30〜200%", avgBuyPrice:"¥500〜¥5,000", avgSellPrice:"¥2,000〜¥30,000", examples:["ライブ限定タオル","生写真","ペンライト"], difficulty:"medium", size:"small", demandLevel:"high", tip:"イベント限定品は高値。人気メンバーのグッズは特に高騰。", riskNote:"人気の移り変わりが早い。", whereToFind:"ライブ会場、公式通販、中古ショップ", bestPlatform:"mercari" },
      { rank:5, name:"DVD・Blu-ray（限定版）", profitRate:"20〜50%", avgBuyPrice:"¥1,000〜¥15,000", avgSellPrice:"¥3,000〜¥30,000", examples:["初回限定版","廃盤Blu-ray","ライブ映像"], difficulty:"easy", size:"small", demandLevel:"medium", tip:"初回限定版・特典付きが高値。ブックオフの108円コーナーが穴場。", riskNote:"サブスクの影響で需要減少傾向。", whereToFind:"ブックオフ、ゲオ、メルカリ", bestPlatform:"yahoo" },
      { rank:6, name:"スニーカー・限定アパレル", profitRate:"30〜100%", avgBuyPrice:"¥5,000〜¥20,000", avgSellPrice:"¥10,000〜¥50,000", examples:["Nike Dunk","Supreme","限定コラボ"], difficulty:"hard", size:"medium", demandLevel:"high", tip:"抽選販売に応募して定価入手→プレミア価格で販売。", riskNote:"偽物が多い。抽選倍率が高い。", whereToFind:"SNKRS、公式オンライン", bestPlatform:"mercari" },
      { rank:7, name:"小型家電・ガジェット", profitRate:"15〜40%", avgBuyPrice:"¥3,000〜¥15,000", avgSellPrice:"¥5,000〜¥25,000", examples:["ワイヤレスイヤホン","モバイルバッテリー","美容家電"], difficulty:"medium", size:"small", demandLevel:"high", tip:"型落ち品をセールで仕入れ。Amazon・楽天のセール時期を狙う。", riskNote:"初期不良リスク。保証書の有無で価格差。", whereToFind:"家電量販店セール、Amazon", bestPlatform:"mercari" },
      { rank:8, name:"本（専門書・絶版本）", profitRate:"50〜500%", avgBuyPrice:"¥100〜¥1,000", avgSellPrice:"¥1,000〜¥10,000", examples:["医学書","大学教科書","絶版マンガ"], difficulty:"easy", size:"small", demandLevel:"medium", tip:"ブックオフの100円コーナーが最強。セット売りで利益率UP。", riskNote:"検品が手間。回転率は低め。", whereToFind:"ブックオフ、古本市", bestPlatform:"yahoo" },
      { rank:9, name:"おもちゃ・フィギュア", profitRate:"20〜100%", avgBuyPrice:"¥1,000〜¥10,000", avgSellPrice:"¥3,000〜¥30,000", examples:["プレミアレゴ","一番くじ","トミカ限定"], difficulty:"medium", size:"medium", demandLevel:"high", tip:"限定品・廃盤品が利益大。クリスマス前は需要急増。", riskNote:"箱の状態で価格差大。偽物注意。", whereToFind:"トイザらス、リサイクルショップ", bestPlatform:"mercari" },
      { rank:10, name:"健康グッズ・サプリ", profitRate:"15〜40%", avgBuyPrice:"¥1,000〜¥5,000", avgSellPrice:"¥2,000〜¥8,000", examples:["マッサージガン","プロテイン","フィットネス用品"], difficulty:"easy", size:"medium", demandLevel:"high", tip:"健康志向の高まりで安定需要。セールで仕入れてAmazonで販売。", riskNote:"使用期限注意。薬機法に注意。", whereToFind:"ドラッグストア、コストコ", bestPlatform:"mercari" },
    ]
  },
  trending: {
    title: "2026年春 トレンド商品",
    items: [
      { rank:1, name:"ポケモンカード 最新弾", profitRate:"30〜200%", avgBuyPrice:"¥180〜¥5,000", avgSellPrice:"¥500〜¥50,000", whyTrending:"新弾発売で需要急増。レアカードは即高騰。", difficulty:"medium", size:"small", demandLevel:"high", tip:"BOX予約が鍵。シングル売りで確実に利益を出す。", riskNote:"再販で価格下落リスク。", whereToFind:"コンビニ、カードショップ", trendDuration:"中期", bestPlatform:"mercari" },
      { rank:2, name:"新生活家電セット", profitRate:"15〜30%", avgBuyPrice:"¥5,000〜¥20,000", avgSellPrice:"¥8,000〜¥30,000", whyTrending:"3〜4月は新生活需要で家電が急騰。", difficulty:"easy", size:"large", demandLevel:"high", tip:"決算セールで安く仕入れ→新生活シーズンに販売。", riskNote:"大型商品は送料注意。", whereToFind:"家電量販店決算セール", trendDuration:"短期", bestPlatform:"mercari" },
      { rank:3, name:"花粉症対策グッズ", profitRate:"20〜40%", avgBuyPrice:"¥500〜¥3,000", avgSellPrice:"¥1,000〜¥5,000", whyTrending:"花粉シーズン到来で需要急増。", difficulty:"easy", size:"small", demandLevel:"high", tip:"シーズン前に仕入れるのがコツ。", riskNote:"シーズン後は需要激減。", whereToFind:"ドラッグストア、Amazon", trendDuration:"短期", bestPlatform:"mercari" },
      { rank:4, name:"Switch 新作ゲーム", profitRate:"10〜30%", avgBuyPrice:"¥4,000〜¥7,000", avgSellPrice:"¥5,500〜¥9,000", whyTrending:"人気タイトル新作で需要増。", difficulty:"easy", size:"small", demandLevel:"high", tip:"発売日に購入→即出品が最も利益率が高い。", riskNote:"値崩れ早い。2週間以内に売り切る。", whereToFind:"家電量販店、ゲオ", trendDuration:"短期", bestPlatform:"mercari" },
      { rank:5, name:"日焼け止め・UV対策品", profitRate:"20〜35%", avgBuyPrice:"¥800〜¥3,000", avgSellPrice:"¥1,500〜¥5,000", whyTrending:"春から需要が増加。限定パッケージが人気。", difficulty:"easy", size:"small", demandLevel:"high", tip:"人気ブランドの限定品を押さえる。", riskNote:"使用期限に注意。", whereToFind:"ドラッグストア", trendDuration:"中期", bestPlatform:"mercari" },
      { rank:6, name:"入学・卒業関連グッズ", profitRate:"25〜50%", avgBuyPrice:"¥500〜¥3,000", avgSellPrice:"¥1,500〜¥5,000", whyTrending:"3〜4月のフォーマル小物の需要増。", difficulty:"easy", size:"small", demandLevel:"high", tip:"コサージュ、フォーマルバッグなど小物が狙い目。", riskNote:"シーズン過ぎると売れない。", whereToFind:"しまむら、GU、メルカリ", trendDuration:"短期", bestPlatform:"mercari" },
      { rank:7, name:"アウトドア・キャンプ用品", profitRate:"15〜40%", avgBuyPrice:"¥2,000〜¥15,000", avgSellPrice:"¥4,000〜¥25,000", whyTrending:"春のキャンプシーズン開始。", difficulty:"medium", size:"medium", demandLevel:"medium", tip:"冬のオフシーズンに安く仕入れて春に販売。", riskNote:"サイズが大きい商品は送料注意。", whereToFind:"セカスト、メルカリ", trendDuration:"中期", bestPlatform:"mercari" },
      { rank:8, name:"AI関連書籍", profitRate:"15〜30%", avgBuyPrice:"¥1,000〜¥3,000", avgSellPrice:"¥1,800〜¥4,500", whyTrending:"AI学習ブーム継続で技術書需要が高い。", difficulty:"easy", size:"small", demandLevel:"medium", tip:"最新のAI書籍は回転率が高い。", riskNote:"情報が古くなると価値低下。", whereToFind:"書店、ブックオフ", trendDuration:"長期", bestPlatform:"mercari" },
      { rank:9, name:"ワイヤレスイヤホン", profitRate:"15〜30%", avgBuyPrice:"¥5,000〜¥20,000", avgSellPrice:"¥8,000〜¥30,000", whyTrending:"新モデル発売で旧モデルがセール→転売チャンス。", difficulty:"medium", size:"small", demandLevel:"high", tip:"セール価格と市場価格の差をリサーチ。", riskNote:"初期不良の対応が必要な場合あり。", whereToFind:"家電量販店、Amazon", trendDuration:"中期", bestPlatform:"mercari" },
      { rank:10, name:"ディズニー・サンリオ限定グッズ", profitRate:"30〜100%", avgBuyPrice:"¥500〜¥5,000", avgSellPrice:"¥1,500〜¥15,000", whyTrending:"季節限定品が常に人気。", difficulty:"easy", size:"small", demandLevel:"high", tip:"パーク限定品は高値になりやすい。", riskNote:"転売規制が厳しくなる傾向。", whereToFind:"ディズニーリゾート、サンリオピューロランド", trendDuration:"長期", bestPlatform:"mercari" },
    ]
  },
  beginner: {
    title: "初心者おすすめ商品",
    items: [
      { rank:1, name:"不用品（自宅にあるもの）", profitRate:"100%（元手0）", avgBuyPrice:"¥0", avgSellPrice:"¥300〜¥10,000", whyBeginner:"リスクゼロ。出品〜発送の練習に最適。メルカリの操作に慣れる。", difficulty:"easy", size:"small", demandLevel:"medium", tip:"ブランド品、家電、服を出品。写真の撮り方と説明文で差がつく。", riskNote:"リスクなし。", whereToFind:"自宅", bestPlatform:"mercari" },
      { rank:2, name:"本（専門書・セット売り）", profitRate:"50〜300%", avgBuyPrice:"¥100〜¥500", avgSellPrice:"¥500〜¥5,000", whyBeginner:"仕入れ100円から。失敗しても損失が小さい。ブックオフで簡単に仕入れ。", difficulty:"easy", size:"small", demandLevel:"medium", tip:"マンガ全巻セット、資格本が売れ筋。状態の良い本を選ぶ。", riskNote:"重いとネコポス不可。検品に時間がかかる。", whereToFind:"ブックオフ、古本市", bestPlatform:"mercari" },
      { rank:3, name:"CD・DVD（ブックオフ仕入れ）", profitRate:"30〜200%", avgBuyPrice:"¥108〜¥500", avgSellPrice:"¥500〜¥5,000", whyBeginner:"100円台で仕入れ可能。ネコポス対応。ワゴンセールが狙い目。", difficulty:"easy", size:"small", demandLevel:"medium", tip:"廃盤品・初回限定版を狙う。K-POPは安定して売れる。", riskNote:"ディスクの傷チェック必須。", whereToFind:"ブックオフ、ゲオ", bestPlatform:"mercari" },
      { rank:4, name:"ゲームソフト（中古）", profitRate:"20〜50%", avgBuyPrice:"¥500〜¥3,000", avgSellPrice:"¥1,000〜¥5,000", whyBeginner:"相場が安定。小さくて軽い。ゲオで簡単に仕入れ。", difficulty:"easy", size:"small", demandLevel:"high", tip:"Switchソフトが回転率◎。レトロゲームはプレミア化。", riskNote:"動作確認必須。値崩れの早い新作は避ける。", whereToFind:"ゲオ、ブックオフ、ハードオフ", bestPlatform:"mercari" },
      { rank:5, name:"コスメサンプル・雑誌付録", profitRate:"50〜150%", avgBuyPrice:"¥0〜¥1,500", avgSellPrice:"¥500〜¥4,000", whyBeginner:"元手ゼロも可能。書店で確実に定価で買える。", difficulty:"easy", size:"small", demandLevel:"high", tip:"デパコスのサンプルセットや人気ブランドコラボ付録が人気。", riskNote:"メルカリの規約確認。使用期限に注意。", whereToFind:"百貨店、書店、コンビニ", bestPlatform:"mercari" },
      { rank:6, name:"スマホケース・アクセサリー", profitRate:"20〜50%", avgBuyPrice:"¥300〜¥1,500", avgSellPrice:"¥800〜¥3,000", whyBeginner:"小さい・軽い・ネコポス対応。仕入れ単価安くリスク小。", difficulty:"easy", size:"small", demandLevel:"high", tip:"人気機種の最新ケースが狙い目。デザイン性が高いものが売れる。", riskNote:"競合が多い。差別化が必要。", whereToFind:"300円ショップ、ネット問屋", bestPlatform:"mercari" },
      { rank:7, name:"トレカ（低価格帯）", profitRate:"30〜100%", avgBuyPrice:"¥100〜¥2,000", avgSellPrice:"¥300〜¥5,000", whyBeginner:"100円から始められる。ネコポスで発送可能。", difficulty:"easy", size:"small", demandLevel:"high", tip:"コンビニでパック買い→レアが出たら即出品。", riskNote:"相場変動あり。ハズレも多い。", whereToFind:"コンビニ、カードショップ", bestPlatform:"mercari" },
      { rank:8, name:"文房具・手帳", profitRate:"20〜40%", avgBuyPrice:"¥300〜¥2,000", avgSellPrice:"¥500〜¥3,500", whyBeginner:"軽量・小型でネコポス向き。新生活シーズンに需要増。", difficulty:"easy", size:"small", demandLevel:"medium", tip:"限定デザイン・コラボ文具が狙い目。", riskNote:"季節性あり。通常文具は利益出にくい。", whereToFind:"ロフト、ハンズ、100均", bestPlatform:"mercari" },
      { rank:9, name:"ハンドメイド素材・パーツ", profitRate:"30〜80%", avgBuyPrice:"¥200〜¥1,000", avgSellPrice:"¥500〜¥3,000", whyBeginner:"100均やパーツショップで安く仕入れ。まとめ売りで利益UP。", difficulty:"easy", size:"small", demandLevel:"medium", tip:"ビーズ、レジン素材、布地のセット売りが人気。", riskNote:"需要の見極めが重要。", whereToFind:"100均、手芸店", bestPlatform:"mercari" },
      { rank:10, name:"古着（ブランド物）", profitRate:"30〜80%", avgBuyPrice:"¥300〜¥3,000", avgSellPrice:"¥1,000〜¥8,000", whyBeginner:"仕入れ価格が安い。失敗時の損失小。1点物で差別化しやすい。", difficulty:"easy", size:"small", demandLevel:"high", tip:"ブランド古着のジャケット・カーディガンが売れ筋。", riskNote:"サイズ感の説明が重要。状態の見極め必要。", whereToFind:"セカスト、キングファミリー", bestPlatform:"mercari" },
    ]
  },
  seasonal: {
    title: "春（3〜5月）の狙い目商品",
    currentSeason: "春",
    items: [
      { rank:1, name:"入学式・卒業式フォーマル", profitRate:"30〜60%", avgBuyPrice:"¥1,000〜¥5,000", avgSellPrice:"¥2,000〜¥10,000", timing:"1〜2月仕入れ→2〜4月販売", difficulty:"easy", size:"small", demandLevel:"high", seasonalReason:"一度しか着ないフォーマルは中古需要が高い。", tip:"コサージュ、フォーマルバッグなど小物が利益率◎。", riskNote:"シーズン後は急激に需要減。", whereToFind:"セカスト、しまむら", bestPlatform:"mercari" },
      { rank:2, name:"花粉症・アレルギー対策", profitRate:"20〜40%", avgBuyPrice:"¥500〜¥3,000", avgSellPrice:"¥1,000〜¥5,000", timing:"1〜2月仕入れ→2〜5月販売", difficulty:"easy", size:"small", demandLevel:"high", seasonalReason:"花粉シーズンで空気清浄機フィルター等の需要急増。", tip:"空気清浄機の交換フィルターが安定して売れる。", riskNote:"5月以降は需要激減。", whereToFind:"ドラッグストア、Amazon", bestPlatform:"mercari" },
      { rank:3, name:"UVケア・日焼け止め", profitRate:"20〜35%", avgBuyPrice:"¥800〜¥2,500", avgSellPrice:"¥1,500〜¥4,000", timing:"3月仕入れ→4〜8月販売", difficulty:"easy", size:"small", demandLevel:"high", seasonalReason:"春から紫外線が強まり需要増。夏までロングセラー。", tip:"ANESSA等の人気ブランドが安定。限定パッケージは高値。", riskNote:"使用期限に注意。", whereToFind:"ドラッグストア", bestPlatform:"mercari" },
      { rank:4, name:"アウトドア・キャンプ用品", profitRate:"20〜45%", avgBuyPrice:"¥2,000〜¥15,000", avgSellPrice:"¥4,000〜¥25,000", timing:"冬に仕入れ→春〜夏に販売", difficulty:"medium", size:"medium", demandLevel:"high", seasonalReason:"暖かくなりキャンプシーズン開始。冬に安く仕入れ可能。", tip:"コールマン、スノーピーク等のブランド品が高値安定。", riskNote:"保管スペースが必要。", whereToFind:"セカスト、ハードオフ", bestPlatform:"mercari" },
      { rank:5, name:"春物アパレル（古着）", profitRate:"30〜80%", avgBuyPrice:"¥300〜¥3,000", avgSellPrice:"¥1,000〜¥8,000", timing:"1〜2月仕入れ→3〜5月販売", difficulty:"easy", size:"small", demandLevel:"high", seasonalReason:"春物の需要が高まるタイミング。冬に安く仕入れ可能。", tip:"ブランド古着のジャケット・カーディガンが売れ筋。", riskNote:"サイズ感の説明が重要。", whereToFind:"セカスト、キングファミリー", bestPlatform:"mercari" },
      { rank:6, name:"ゴルフ用品", profitRate:"20〜50%", avgBuyPrice:"¥2,000〜¥20,000", avgSellPrice:"¥5,000〜¥35,000", timing:"2〜3月仕入れ→3〜6月販売", difficulty:"medium", size:"medium", demandLevel:"medium", seasonalReason:"春のゴルフシーズン開始で中古クラブ需要増。", tip:"ハードオフが穴場。ウェアは小型で送料安。", riskNote:"クラブは送料が高い。知識が必要。", whereToFind:"ハードオフ、ゴルフパートナー", bestPlatform:"yahoo" },
      { rank:7, name:"自転車用品", profitRate:"15〜35%", avgBuyPrice:"¥1,000〜¥10,000", avgSellPrice:"¥2,000〜¥15,000", timing:"2〜3月仕入れ→3〜6月販売", difficulty:"medium", size:"medium", demandLevel:"medium", seasonalReason:"春の通勤通学シーズンで需要増。パーツが狙い目。", tip:"ライト、鍵、サドルバッグなど小物が送料的にも有利。", riskNote:"大型パーツは送料注意。", whereToFind:"リサイクルショップ", bestPlatform:"mercari" },
      { rank:8, name:"園芸・ガーデニング用品", profitRate:"15〜30%", avgBuyPrice:"¥500〜¥3,000", avgSellPrice:"¥1,000〜¥5,000", timing:"2〜3月仕入れ→3〜6月販売", difficulty:"easy", size:"small", demandLevel:"medium", seasonalReason:"春の園芸シーズン開始。", tip:"珍しい品種の種・苗が高値。100均グッズのセット売りも。", riskNote:"生ものは発送に注意。", whereToFind:"ホームセンター、100均", bestPlatform:"mercari" },
      { rank:9, name:"ランドセル（型落ち）", profitRate:"30〜60%", avgBuyPrice:"¥5,000〜¥15,000", avgSellPrice:"¥10,000〜¥30,000", timing:"秋〜冬に仕入れ→1〜3月販売", difficulty:"easy", size:"medium", demandLevel:"high", seasonalReason:"入学準備シーズン。型落ちでも状態良ければ高値。", tip:"土屋鞄、セイバン等のブランドが人気。", riskNote:"4月以降は急激に需要減。", whereToFind:"メルカリ、リサイクルショップ", bestPlatform:"mercari" },
      { rank:10, name:"新生活家電", profitRate:"15〜30%", avgBuyPrice:"¥3,000〜¥15,000", avgSellPrice:"¥5,000〜¥25,000", timing:"2〜3月仕入れ→3〜4月販売", difficulty:"medium", size:"large", demandLevel:"high", seasonalReason:"引越し・一人暮らし開始で需要爆発。", tip:"電子レンジ、炊飯器、ドライヤー。決算セールで仕入れて即出品。", riskNote:"大型商品は送料に注意。4月下旬以降は需要減。", whereToFind:"家電量販店決算セール", bestPlatform:"mercari" },
    ]
  }
};

const MODES = [
  { id: "ranking", icon: "👑", label: "利益率TOP", color: "#f59e0b" },
  { id: "trending", icon: "🔥", label: "トレンド", color: "#ef4444" },
  { id: "beginner", icon: "🌱", label: "初心者向け", color: "#22c55e" },
  { id: "seasonal", icon: "🗓️", label: "季節もの", color: "#6366f1" },
];

async function aiResearch(productName) {
  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514", max_tokens: 8000,
        system: "You are a Japanese reselling market research AI. Search the web then respond with ONLY a JSON object. No markdown. Start with { end with }.",
        tools: [{ type: "web_search_20250305", name: "web_search" }],
        messages: [{ role: "user", content: `この商品のメルカリ・ヤフオクでの相場をリサーチして以下のJSON形式で回答:
商品: ${productName}
{"productName":"商品名","category":"カテゴリ","marketPrice":{"low":1000,"mid":3000,"high":5000},"recommendedSellPrice":3500,"demand":"high","demandReason":"理由","competition":"medium","competitionReason":"理由","sellSpeed":"fast","sellSpeedReason":"理由","recommendedShipping":"nekoposu","tips":"コツ2-3文","riskLevel":"low","riskNote":"注意点","seasonality":"none","seasonalityNote":""}
数値は実際の相場で。全て日本語。` }],
      }),
    });
    if (!r.ok) return null;
    const d = await r.json();
    const texts = d.content?.filter(b => b.type === "text" && b.text).map(b => b.text).join("\n") || "";
    if (!texts) return null;
    let js = texts.replace(/```json|```/g, "").trim();
    const a = js.indexOf("{"), b = js.lastIndexOf("}");
    if (a === -1 || b <= a) return null;
    return JSON.parse(js.substring(a, b + 1));
  } catch (e) { console.error(e); return null; }
}

async function loadS(k, fb) { try { const r = { value: localStorage.getItem(k) }; return r?.value ? JSON.parse(r.value) : fb; } catch { return fb; } }
async function saveS(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }

const cs = {
  card: { background: "rgba(255,255,255,0.025)", borderRadius: 16, border: "1px solid rgba(255,255,255,0.06)", padding: 16, marginBottom: 10 },
  lbl: { fontSize: 11, color: "#64748b", fontFamily: "'JetBrains Mono',monospace", letterSpacing: 0.8, marginBottom: 4, display: "block" },
  inp: { width: "100%", boxSizing: "border-box", padding: "11px 14px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, color: "#e2e8f0", fontSize: 16, fontWeight: 600, fontFamily: "'JetBrains Mono',monospace", outline: "none" },
  btn: (on = true) => ({ width: "100%", padding: 13, borderRadius: 12, border: "none", background: on ? "linear-gradient(135deg,#4f46e5,#7c3aed)" : "rgba(255,255,255,0.05)", color: on ? "#fff" : "#475569", fontSize: 14, fontWeight: 700, cursor: on ? "pointer" : "default" }),
};
function Tag({ children, color }) { return <span style={{ display: "inline-block", padding: "2px 8px", borderRadius: 6, background: `${color}18`, color, fontSize: 10, fontWeight: 600, marginRight: 3, marginBottom: 2, whiteSpace: "nowrap" }}>{children}</span>; }
function Spinner({ color = "#6366f1" }) { return <><style>{`@keyframes sp{to{transform:rotate(360deg)}}`}</style><div style={{ width: 36, height: 36, border: `3px solid ${color}30`, borderTopColor: color, borderRadius: "50%", animation: "sp .7s linear infinite", margin: "0 auto" }} /></>; }
const DF = { easy: { l: "簡単", c: "#22c55e" }, medium: { l: "普通", c: "#eab308" }, hard: { l: "難", c: "#ef4444" } };
const SZ = { small: "小📦", medium: "中📫", large: "大🚚" };
const DM = { high: { l: "需要◎", c: "#22c55e" }, medium: { l: "需要○", c: "#eab308" }, low: { l: "需要△", c: "#ef4444" } };

function DiscoverTab({ onPick }) {
  const [mode, setMode] = useState(null);
  const data = mode ? DD[mode] : null;
  return <div>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 16 }}>
      {MODES.map(m => <button key={m.id} onClick={() => setMode(m.id)} style={{ padding: "14px 10px", borderRadius: 14, textAlign: "left", background: mode === m.id ? `${m.color}10` : "rgba(255,255,255,0.02)", border: mode === m.id ? `2px solid ${m.color}50` : "1px solid rgba(255,255,255,0.06)", color: mode === m.id ? m.color : "#94a3b8", cursor: "pointer" }}>
        <div style={{ fontSize: 22, marginBottom: 2 }}>{m.icon}</div>
        <div style={{ fontSize: 13, fontWeight: 700 }}>{m.label}</div>
      </button>)}
    </div>
    {!mode && <div style={{ textAlign: "center", padding: 40, color: "#334155", fontSize: 13 }}>カードをタップしてリサーチ開始 ☝️</div>}
    {data && <>
      <div style={{ fontSize: 15, fontWeight: 700, color: MODES.find(m => m.id === mode)?.color, marginBottom: 10 }}>{data.title}</div>
      {data.currentSeason && <div style={{ padding: "8px 14px", borderRadius: 12, marginBottom: 10, background: "rgba(99,102,241,0.08)", border: "1px solid rgba(99,102,241,0.15)", fontSize: 13, color: "#a5b4fc" }}>現在の季節: <strong>{data.currentSeason}</strong></div>}
      {data.items.map((item, i) => <DCard key={i} item={item} i={i} mc={MODES.find(m => m.id === mode)?.color} onPick={onPick} />)}
      <div style={{ ...cs.card, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, textAlign: "center", marginTop: 8 }}>
        <div><div style={{ fontSize: 18, fontWeight: 800, color: "#22c55e", fontFamily: "'JetBrains Mono',monospace" }}>{data.items.filter(i => i.difficulty === "easy").length}</div><div style={{ fontSize: 10, color: "#475569" }}>簡単</div></div>
        <div><div style={{ fontSize: 18, fontWeight: 800, color: "#60a5fa", fontFamily: "'JetBrains Mono',monospace" }}>{data.items.filter(i => i.size === "small").length}</div><div style={{ fontSize: 10, color: "#475569" }}>小サイズ</div></div>
        <div><div style={{ fontSize: 18, fontWeight: 800, color: "#f59e0b", fontFamily: "'JetBrains Mono',monospace" }}>{data.items.filter(i => i.demandLevel === "high").length}</div><div style={{ fontSize: 10, color: "#475569" }}>高需要</div></div>
      </div>
    </>}
  </div>;
}
function DCard({ item, i, mc, onPick }) {
  const [open, setOpen] = useState(false);
  return <div style={{ ...cs.card, padding: 0, overflow: "hidden" }}>
    <button onClick={() => setOpen(!open)} style={{ width: "100%", padding: "12px 14px", background: "none", border: "none", color: "#e2e8f0", cursor: "pointer", textAlign: "left", display: "flex", alignItems: "center", gap: 10 }}>
      <div style={{ minWidth: 32, height: 32, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", background: i < 3 ? `${mc}20` : "rgba(255,255,255,0.04)", border: i < 3 ? `1.5px solid ${mc}40` : "none", fontSize: 14, fontWeight: 800, fontFamily: "'JetBrains Mono',monospace", color: i < 3 ? mc : "#64748b" }}>{i + 1}</div>
      <div style={{ flex: 1 }}><div style={{ fontSize: 13, fontWeight: 600, marginBottom: 3 }}>{item.name}</div><div style={{ display: "flex", flexWrap: "wrap", gap: 2 }}>{item.difficulty && <Tag color={DF[item.difficulty]?.c}>{DF[item.difficulty]?.l}</Tag>}{item.size && <Tag color="#60a5fa">{SZ[item.size]}</Tag>}{item.demandLevel && <Tag color={DM[item.demandLevel]?.c}>{DM[item.demandLevel]?.l}</Tag>}</div></div>
      <div style={{ textAlign: "right" }}><div style={{ fontSize: 13, fontWeight: 700, color: "#22c55e", fontFamily: "'JetBrains Mono',monospace" }}>{item.profitRate}</div></div>
      <div style={{ fontSize: 10, color: "#475569", transform: open ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}>▼</div>
    </button>
    {open && <div style={{ padding: "0 14px 14px", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, margin: "10px 0" }}>
        <div style={{ background: "rgba(99,102,241,0.08)", borderRadius: 10, padding: 10, border: "1px solid rgba(99,102,241,0.15)" }}><div style={{ fontSize: 10, color: "#818cf8" }}>仕入れ目安</div><div style={{ fontSize: 14, fontWeight: 700, color: "#a5b4fc" }}>{item.avgBuyPrice}</div></div>
        <div style={{ background: "rgba(34,197,94,0.08)", borderRadius: 10, padding: 10, border: "1px solid rgba(34,197,94,0.15)" }}><div style={{ fontSize: 10, color: "#4ade80" }}>販売目安</div><div style={{ fontSize: 14, fontWeight: 700, color: "#22c55e" }}>{item.avgSellPrice}</div></div>
      </div>
      {item.examples?.length > 0 && <div style={{ marginBottom: 8 }}><div style={cs.lbl}>具体例</div><div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>{item.examples.map((e, j) => <span key={j} style={{ padding: "3px 8px", borderRadius: 6, background: "rgba(255,255,255,0.04)", fontSize: 11, color: "#cbd5e1" }}>{e}</span>)}</div></div>}
      {item.whyTrending && <Dt icon="🔥" l="トレンドの理由" t={item.whyTrending} />}
      {item.whyBeginner && <Dt icon="🌱" l="初心者向きの理由" t={item.whyBeginner} />}
      {item.seasonalReason && <Dt icon="🗓️" l="この時期の理由" t={item.seasonalReason} />}
      {item.timing && <Dt icon="⏰" l="タイミング" t={item.timing} />}
      {item.whereToFind && <Dt icon="🏪" l="仕入れ先" t={item.whereToFind} />}
      {item.tip && <div style={{ background: "rgba(245,158,11,0.06)", borderRadius: 10, padding: 10, border: "1px solid rgba(245,158,11,0.12)", marginBottom: 6 }}><div style={{ fontSize: 10, color: "#f59e0b", fontWeight: 600 }}>💡 コツ</div><div style={{ fontSize: 12, color: "#cbd5e1", marginTop: 2, lineHeight: 1.6 }}>{item.tip}</div></div>}
      {item.riskNote && <div style={{ background: "rgba(239,68,68,0.06)", borderRadius: 10, padding: 10, border: "1px solid rgba(239,68,68,0.12)", marginBottom: 6 }}><div style={{ fontSize: 10, color: "#ef4444", fontWeight: 600 }}>⚠️ リスク</div><div style={{ fontSize: 12, color: "#cbd5e1", marginTop: 2, lineHeight: 1.6 }}>{item.riskNote}</div></div>}
      <button onClick={() => onPick(item.examples?.[0] || item.name)} style={{ width: "100%", marginTop: 6, padding: 10, borderRadius: 10, background: "rgba(99,102,241,0.12)", border: "1px solid rgba(99,102,241,0.25)", color: "#a5b4fc", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>📊 この商品を詳しくリサーチ →</button>
    </div>}
  </div>;
}
function Dt({ icon, l, t }) { return <div style={{ marginBottom: 6 }}><div style={{ fontSize: 10, color: "#64748b", fontWeight: 600 }}>{icon} {l}</div><div style={{ fontSize: 12, color: "#cbd5e1", marginTop: 1, lineHeight: 1.5 }}>{t}</div></div>; }

function ResearchTab({ prefill, onCalc }) {
  const [q, setQ] = useState(""); const [loading, setLoading] = useState(false); const [result, setResult] = useState(null); const [error, setError] = useState(null); const ref = useRef(null);
  useEffect(() => { if (prefill) { setQ(prefill); setResult(null) } }, [prefill]);
  async function search() { if (!q.trim()) return; setLoading(true); setError(null); setResult(null); const d = await aiResearch(q.trim()); if (!d?.productName) setError("データの取得に失敗しました。再試行してください。"); else setResult(d); setLoading(false); }
  const dc = { high: "#22c55e", medium: "#eab308", low: "#ef4444" }, dl = { high: "高い", medium: "普通", low: "低い" };
  const cc = { low: "#22c55e", medium: "#eab308", high: "#ef4444" }, cl = { high: "多い", medium: "普通", low: "少ない" };
  const sc = { fast: "#22c55e", normal: "#eab308", slow: "#ef4444" }, sl = { fast: "速い", normal: "普通", slow: "遅い" };
  return <div>
    <div style={cs.card}><span style={cs.lbl}>商品名を入力</span><input ref={ref} type="text" value={q} onChange={e => setQ(e.target.value)} onKeyDown={e => e.key === "Enter" && search()} placeholder="例: AirPods Pro 第2世代" style={cs.inp} /><button onClick={search} disabled={!q.trim()} style={{ ...cs.btn(!!q.trim()), marginTop: 10 }}>AIリサーチ開始</button></div>
    {!result && !loading && <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: 12 }}>{["AirPods Pro", "Switch 有機EL", "ダイソン ドライヤー", "ポケカ 151"].map(s => <button key={s} onClick={() => { setQ(s); ref.current?.focus() }} style={{ padding: "5px 10px", borderRadius: 14, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", color: "#64748b", fontSize: 11, cursor: "pointer" }}>{s}</button>)}</div>}
    {loading && <div style={{ textAlign: "center", padding: "60px 20px" }}><Spinner /><div style={{ fontSize: 14, color: "#6366f1", fontWeight: 600, marginTop: 16 }}>商品情報を分析中...</div><div style={{ fontSize: 11, color: "#475569", marginTop: 4 }}>30秒〜1分ほどかかります</div></div>}
    {error && <div style={{ ...cs.card, borderColor: "rgba(239,68,68,0.3)", color: "#ef4444", fontSize: 13 }}><div>{error}</div><button onClick={search} style={{ marginTop: 8, padding: "8px 16px", borderRadius: 8, background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.3)", color: "#ef4444", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>🔄 再試行</button></div>}
    {result && !loading && <>
      <div style={cs.card}><div style={{ fontSize: 11, color: "#6366f1", fontWeight: 600 }}>{result.category}</div><div style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>{result.productName}</div>
        {result.marketPrice?.high > 0 && <><div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#475569", marginBottom: 2 }}><span>最安 {YEN(result.marketPrice.low)}</span><span style={{ color: "#22c55e" }}>中央 {YEN(result.marketPrice.mid)}</span><span>最高 {YEN(result.marketPrice.high)}</span></div><div style={{ height: 8, borderRadius: 4, background: "linear-gradient(90deg,#3b82f6,#22c55e,#f59e0b)", opacity: 0.3, marginBottom: 4 }} /><div style={{ fontSize: 13, color: "#f59e0b", textAlign: "center", fontWeight: 600 }}>推奨販売価格 {YEN(result.recommendedSellPrice)}</div></>}
      </div>
      <div style={cs.card}>
        <Meter l="需要" v={dl[result.demand]} c={dc[result.demand]} p={result.demand === "high" ? 90 : result.demand === "medium" ? 55 : 25} /><div style={{ fontSize: 11, color: "#475569", marginBottom: 10 }}>{result.demandReason}</div>
        <Meter l="競合" v={cl[result.competition]} c={cc[result.competition]} p={result.competition === "high" ? 90 : result.competition === "medium" ? 55 : 25} /><div style={{ fontSize: 11, color: "#475569", marginBottom: 10 }}>{result.competitionReason}</div>
        <Meter l="回転" v={sl[result.sellSpeed]} c={sc[result.sellSpeed]} p={result.sellSpeed === "fast" ? 90 : result.sellSpeed === "normal" ? 55 : 25} /><div style={{ fontSize: 11, color: "#475569" }}>{result.sellSpeedReason}</div>
      </div>
      {result.tips && <div style={{ ...cs.card, background: "rgba(245,158,11,0.05)", borderColor: "rgba(245,158,11,0.12)" }}><div style={{ fontSize: 10, color: "#f59e0b", fontWeight: 600 }}>💡 コツ</div><div style={{ fontSize: 13, color: "#cbd5e1", marginTop: 4, lineHeight: 1.7 }}>{result.tips}</div></div>}
      <button onClick={() => onCalc(result)} style={{ ...cs.btn(), marginBottom: 8 }}>💰 利益計算に進む →</button>
      <button onClick={() => { setResult(null); setQ("") }} style={{ width: "100%", padding: 11, borderRadius: 12, background: "none", border: "1px solid rgba(255,255,255,0.08)", color: "#64748b", fontSize: 13, cursor: "pointer" }}>別の商品をリサーチ</button>
    </>}
  </div>;
}
function Meter({ l, v, c, p }) { return <div style={{ marginBottom: 4 }}><div style={{ display: "flex", justifyContent: "space-between", marginBottom: 2 }}><span style={{ fontSize: 12, color: "#94a3b8" }}>{l}</span><span style={{ fontSize: 12, color: c, fontWeight: 600, fontFamily: "'JetBrains Mono',monospace" }}>{v}</span></div><div style={{ height: 5, background: "#1e293b", borderRadius: 3, overflow: "hidden" }}><div style={{ height: "100%", width: `${p}%`, borderRadius: 3, background: c, transition: "width 0.5s" }} /></div></div>; }

function CalcTab({ prefill, onSave }) {
  const [plat, setPlat] = useState("mercari"); const [sell, setSell] = useState(0); const [buy, setBuy] = useState(0); const [shipId, setShipId] = useState("nekoposu"); const [pack, setPack] = useState(50); const [other, setOther] = useState(0); const [name, setName] = useState("");
  useEffect(() => { if (prefill) { setName(prefill.productName || ""); setSell(prefill.recommendedSellPrice || 0); if (prefill.recommendedShipping) setShipId(prefill.recommendedShipping) } }, [prefill]);
  const pf = PF[plat], sh = SHIP.find(s => s.id === shipId) || SHIP[0]; const fee = Math.floor(sell * pf.fee), shC = sh.c + (sh.box || 0), total = buy + fee + shC + pack + other, profit = sell - total;
  const rate = sell > 0 ? (profit / sell) * 100 : 0, roi = buy > 0 ? (profit / buy) * 100 : 0;
  const jd = profit >= 2000 ? "仕入れGO!" : profit >= 500 ? "薄利" : profit > 0 ? "ギリギリ" : "赤字!", jc = profit >= 2000 ? "#22c55e" : profit >= 500 ? "#eab308" : "#ef4444";
  return <div>
    <div style={cs.card}><span style={cs.lbl}>商品名</span><input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="商品名を入力" style={{ ...cs.inp, fontSize: 14 }} /></div>
    <div style={{ display: "flex", gap: 6, marginBottom: 10 }}>{Object.entries(PF).map(([k, p]) => <button key={k} onClick={() => setPlat(k)} style={{ flex: 1, padding: "10px 0", borderRadius: 10, border: plat === k ? `2px solid ${p.c}` : "1px solid rgba(255,255,255,0.06)", background: plat === k ? `${p.c}12` : "transparent", color: plat === k ? p.c : "#64748b", fontSize: 12, fontWeight: plat === k ? 700 : 400, cursor: "pointer" }}>{p.n}<div style={{ fontSize: 10, opacity: 0.6 }}>{p.fee * 100}%</div></button>)}</div>
    <div style={cs.card}><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}><div><span style={cs.lbl}>仕入れ価格</span><input type="number" inputMode="numeric" value={buy || ""} onChange={e => setBuy(+e.target.value || 0)} style={cs.inp} /></div><div><span style={cs.lbl}>販売価格</span><input type="number" inputMode="numeric" value={sell || ""} onChange={e => setSell(+e.target.value || 0)} style={cs.inp} /></div></div></div>
    <div style={cs.card}><span style={cs.lbl}>配送方法</span><select value={shipId} onChange={e => setShipId(e.target.value)} style={{ ...cs.inp, fontSize: 13, appearance: "auto" }}>{SHIP.map(s => <option key={s.id} value={s.id}>{s.n} ¥{s.c}{s.box ? ` (+¥${s.box})` : ""} {s.note}</option>)}</select></div>
    <div style={cs.card}><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}><div><span style={cs.lbl}>梱包資材費</span><input type="number" inputMode="numeric" value={pack || ""} onChange={e => setPack(+e.target.value || 0)} style={cs.inp} /></div><div><span style={cs.lbl}>その他経費</span><input type="number" inputMode="numeric" value={other || ""} onChange={e => setOther(+e.target.value || 0)} style={cs.inp} /></div></div></div>
    <div style={{ ...cs.card, position: "relative", borderColor: profit >= 0 ? "rgba(34,197,94,0.2)" : "rgba(239,68,68,0.2)", background: profit >= 0 ? "rgba(34,197,94,0.03)" : "rgba(239,68,68,0.03)" }}>
      <div style={{ position: "absolute", top: 14, right: 14, background: `${jc}20`, border: `1px solid ${jc}40`, borderRadius: 8, padding: "3px 10px", fontSize: 12, fontWeight: 700, color: jc }}>{jd}</div>
      <div style={{ fontSize: 10, color: "#64748b" }}>最終利益</div>
      <div style={{ fontSize: 34, fontWeight: 800, color: profit >= 0 ? "#22c55e" : "#ef4444", fontFamily: "'JetBrains Mono',monospace", lineHeight: 1.1 }}>{profit >= 0 ? "+" : ""}{YEN(profit)}</div>
      <div style={{ display: "flex", gap: 4, marginTop: 8, fontSize: 11, color: "#475569", flexWrap: "wrap" }}><span>利益率 {rate.toFixed(1)}%</span><span>|</span><span>ROI {roi.toFixed(0)}%</span><span>|</span><span>手数料 {YEN(fee)}</span><span>|</span><span>送料 {YEN(shC)}</span></div>
      {sell > 0 && <div style={{ display: "flex", height: 8, borderRadius: 4, overflow: "hidden", gap: 1, marginTop: 10 }}><div style={{ width: `${(buy / sell) * 100}%`, background: "#6366f1" }} /><div style={{ width: `${(fee / sell) * 100}%`, background: pf.c }} /><div style={{ width: `${(shC / sell) * 100}%`, background: "#0ea5e9" }} /><div style={{ width: `${((pack + other) / sell) * 100}%`, background: "#a855f7" }} /><div style={{ flex: 1, background: profit >= 0 ? "#22c55e" : "#ef4444" }} /></div>}
    </div>
    <button onClick={() => { if (!name.trim() || sell <= 0) return; onSave({ name: name.trim(), platform: plat, buyPrice: buy, sellPrice: sell, shipping: shC, packaging: pack, other, fee, profit, profitRate: rate, roi, shippingMethod: shipId, timestamp: Date.now(), status: "候補" }) }} disabled={!name.trim() || sell <= 0} style={cs.btn(!!(name.trim() && sell > 0))}>📋 在庫管理に保存</button>
  </div>;
}

function InvTab() {
  const [items, setItems] = useState([]); const [filter, setFilter] = useState("all");
  useEffect(() => { loadS("inventory", []).then(setItems) }, []);
  function save(ni) { setItems(ni); saveS("inventory", ni) }
  const sts = ["候補", "仕入済", "出品中", "売却済"]; const stc = { "候補": "#6366f1", "仕入済": "#f59e0b", "出品中": "#0ea5e9", "売却済": "#22c55e" };
  const fi = filter === "all" ? items : items.filter(i => i.status === filter);
  const tp = items.filter(i => i.status === "売却済").reduce((s, i) => s + (i.profit || 0), 0);
  return <div>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 14 }}>
      <div style={{ ...cs.card, marginBottom: 0, textAlign: "center" }}><div style={{ fontSize: 10, color: "#64748b" }}>売却利益合計</div><div style={{ fontSize: 18, fontWeight: 800, color: "#22c55e", fontFamily: "'JetBrains Mono',monospace" }}>{YEN(tp)}</div></div>
      <div style={{ ...cs.card, marginBottom: 0, textAlign: "center" }}><div style={{ fontSize: 10, color: "#64748b" }}>売却数</div><div style={{ fontSize: 18, fontWeight: 800, color: "#a5b4fc", fontFamily: "'JetBrains Mono',monospace" }}>{items.filter(i => i.status === "売却済").length}</div></div>
      <div style={{ ...cs.card, marginBottom: 0, textAlign: "center" }}><div style={{ fontSize: 10, color: "#64748b" }}>在庫数</div><div style={{ fontSize: 18, fontWeight: 800, color: "#f59e0b", fontFamily: "'JetBrains Mono',monospace" }}>{items.filter(i => i.status === "仕入済" || i.status === "出品中").length}</div></div>
    </div>
    <div style={{ display: "flex", gap: 4, marginBottom: 12, overflowX: "auto" }}>{["all", ...sts].map(f => <button key={f} onClick={() => setFilter(f)} style={{ padding: "6px 14px", borderRadius: 16, whiteSpace: "nowrap", background: filter === f ? "rgba(99,102,241,0.15)" : "rgba(255,255,255,0.03)", border: filter === f ? "1px solid rgba(99,102,241,0.3)" : "1px solid rgba(255,255,255,0.06)", color: filter === f ? "#a5b4fc" : "#64748b", fontSize: 12, cursor: "pointer" }}>{f === "all" ? `すべて(${items.length})` : `${f}(${items.filter(i => i.status === f).length})`}</button>)}</div>
    {fi.length === 0 && <div style={{ textAlign: "center", padding: 40, color: "#334155", fontSize: 13 }}>データなし</div>}
    {fi.map((item, idx) => { const ri = items.indexOf(item); return <div key={`${item.name}-${idx}`} style={{ ...cs.card, padding: "12px 14px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
        <div style={{ flex: 1 }}><div style={{ fontSize: 14, fontWeight: 600 }}>{item.name}</div><div style={{ fontSize: 11, color: "#475569", marginTop: 2 }}>{PF[item.platform]?.n || ""} | 仕入 {YEN(item.buyPrice)} → 売値 {YEN(item.sellPrice)}</div></div>
        <div style={{ textAlign: "right" }}><div style={{ fontSize: 16, fontWeight: 700, color: item.profit >= 0 ? "#22c55e" : "#ef4444", fontFamily: "'JetBrains Mono',monospace" }}>{item.profit >= 0 ? "+" : ""}{YEN(item.profit)}</div><Tag color={stc[item.status]}>{item.status}</Tag></div>
      </div>
      <div style={{ display: "flex", gap: 4, marginTop: 6 }}>{sts.filter(s => s !== item.status).map(s => <button key={s} onClick={() => { const ni = [...items]; ni[ri] = { ...ni[ri], status: s }; save(ni) }} style={{ flex: 1, padding: "5px 0", borderRadius: 8, background: `${stc[s]}10`, border: `1px solid ${stc[s]}30`, color: stc[s], fontSize: 10, fontWeight: 600, cursor: "pointer" }}>{s}</button>)}<button onClick={() => save(items.filter((_, i) => i !== ri))} style={{ padding: "5px 10px", borderRadius: 8, background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)", color: "#ef4444", fontSize: 10, cursor: "pointer" }}>削除</button></div>
    </div> })}
  </div>;
}

function App() {
  const [tab, setTab] = useState("discover"); const [rp, setRp] = useState(""); const [cp, setCp] = useState(null); const [inv, setInv] = useState([]);
  useEffect(() => { loadS("inventory", []).then(setInv) }, []);
  return <div style={{ minHeight: "100vh", paddingBottom: 72, background: "linear-gradient(175deg,#04060f 0%,#080c1e 30%,#060a16 100%)", color: "#e2e8f0", fontFamily: "'Noto Sans JP',sans-serif" }}>
    <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=Noto+Sans+JP:wght@300;400;600;700;900&display=swap" rel="stylesheet" />
    <div style={{ padding: "16px 16px 12px", textAlign: "center", background: "linear-gradient(180deg,rgba(4,6,15,1) 60%,transparent)", position: "sticky", top: 0, zIndex: 20 }}>
      <div style={{ fontSize: 9, letterSpacing: 5, color: "#1e293b", fontFamily: "'JetBrains Mono',monospace" }}>TOMO SEDORI SUITE</div>
      <h1 style={{ fontSize: 20, fontWeight: 900, margin: "2px 0 0", background: "linear-gradient(135deg,#c7d2fe 0%,#6366f1 50%,#a78bfa 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>せどりオールインワン</h1>
    </div>
    <div style={{ maxWidth: 520, margin: "0 auto", padding: "0 14px" }}>
      {tab === "discover" && <DiscoverTab onPick={n => { setRp(n); setTab("research") }} />}
      {tab === "research" && <ResearchTab prefill={rp} onCalc={d => { setCp(d); setTab("calc") }} />}
      {tab === "calc" && <CalcTab prefill={cp} onSave={item => { const ni = [item, ...inv]; setInv(ni); saveS("inventory", ni); setTab("inventory") }} />}
      {tab === "inventory" && <InvTab />}
    </div>
    <nav style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: "rgba(4,6,15,0.95)", backdropFilter: "blur(12px)", borderTop: "1px solid rgba(255,255,255,0.06)", display: "flex", justifyContent: "center", padding: "6px 0 env(safe-area-inset-bottom,8px)", zIndex: 30 }}>
      {TABS.map(t => <button key={t.id} onClick={() => setTab(t.id)} style={{ flex: 1, maxWidth: 90, padding: "6px 0", background: "none", border: "none", color: tab === t.id ? "#a5b4fc" : "#475569", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
        <span style={{ fontSize: 20, lineHeight: 1 }}>{t.icon}</span>
        <span style={{ fontSize: 10, fontWeight: tab === t.id ? 700 : 400, fontFamily: "'JetBrains Mono',monospace" }}>{t.label}</span>
        {tab === t.id && <div style={{ width: 16, height: 2, borderRadius: 1, background: "#6366f1", marginTop: 1 }} />}
      </button>)}
    </nav>
  </div>;
}
