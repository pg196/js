export const starterFiles = {
  "index.html": `<!doctype html>
<html lang="ja">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Document</title>
    <style>
      body {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        height: 100vh;
        margin: 0;
      }
      #question-1,
      #question-2 {
        text-align: center;
      }
      #question-2 {
        margin-top: 20px;
      }
      p {
        margin-top: 0;
        margin-bottom: 0px;
      }
    </style>
  </head>
  <body>
    <h3>STEP-23</h3>
    <div id="question-1">
      <img src="fujisan.png" width="200" height="100" />
      <p>⓵にほんでいちばんたかい山は？</p>
      <!-- 答えのIDをつくる -->
      <input type="text" size="15" />
      <!-- ボタンIDをつくる -->
      <button>check</button>
    </div>

    <div id="question-2">
      <p>⓶こうにゅうするくだものをえらんでください。</p>
      <!-- formのIDをつくる -->
      <form>
        <input type="checkbox" />りんご <input type="checkbox" />おれんじ
        <input type="checkbox" />ぶどう
      </form>
      <!-- 合計金額のIDをつくる -->
      <p>合計金額: <span>0</span>円</p>
    </div>

    <script>
      //buttonのIDを取得

      // 答えのIDを取得(イベントリスナーで関数をよびだす)

      //呼び出される関数

      //formのIDを取得(イベントリスナーで関数をよびだす)

      //呼び出される関数
    </script>
  </body>
</html>
`
};
