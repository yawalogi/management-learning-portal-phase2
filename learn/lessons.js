/*
 * 講義一覧。第3回以降を公開するときは、status を "available" にし、
 * href に学習ページのパスを入れる。準備中の回はリンクにしない。
 */
window.COHORT2_LESSONS = [
  {
    number: 1,
    step: "ステップ1　「人が動ける言葉」の土台をつくる",
    title: "「人が動ける言葉」とは何か",
    summary: "自分が何を見て、何を大事にしているのかを整理します。",
    status: "available",
    href: "../lesson01/index.html"
  },
  {
    number: 2,
    step: "ステップ1　「人が動ける言葉」の土台をつくる",
    title: "自分マネジメント",
    summary: "感情を手がかりに、本当はどうしたいのかを言葉にします。",
    status: "available",
    href: "../lesson02/index.html"
  },
  {
    number: 3,
    step: "ステップ2　自分の軸を知り、相手との違いを見る",
    title: "自分の軸",
    summary: "自分の「わがまま」を手がかりに、自分らしさや強み、価値の出し方を考えます。",
    status: "available",
    href: "../lesson03/index.html"
  },
  {
    number: 4,
    step: "ステップ2　自分の軸を知り、相手との違いを見る",
    title: "他者の尊重と自分軸のバランス",
    summary: "自分の軸を持ちながら、価値観の異なる相手と仕事を進めることを考えます。",
    status: "available",
    href: "../lesson04/index.html"
  },
  {
    number: 5,
    step: "ステップ3　違和感を、課題と未来に変える",
    title: "問題解決",
    summary: "違和感や問題意識を、仕事上の課題として整理します。",
    status: "available",
    href: "../lesson05/index.html"
  },
  {
    number: 6,
    step: "ステップ3　違和感を、課題と未来に変える",
    title: "課題の深掘りと私のビジョン",
    summary: "実現したい未来やチームの方針を言葉にします。",
    status: "available",
    href: "../lesson06/index.html"
  },
  {
    number: 7,
    step: "ステップ4　相手と仕事を進める言葉にする",
    title: "建設的なコミュニケーション",
    summary: "事実・解釈・判断を分け、相手との違いを確認する対話を考えます。",
    status: "available",
    href: "../lesson07/index.html"
  },
  {
    number: 8,
    step: "ステップ4　相手と仕事を進める言葉にする",
    title: "根拠をもって伝える",
    summary: "相手が判断・行動できるように、問い・答え・根拠を組み立てます。",
    status: "available",
    href: "../lesson08/index.html"
  }
];

/*
 * 初回個人セッションの予約先。既存資料で確定したURLが確認できるまで空にする。
 * 推測したURLは入れない。
 */
window.COHORT2_SESSION_BOOKING = {
  url: "https://www.reservestock.jp/inquiry/164264",
  label: "個人セッションを予約する"
};
