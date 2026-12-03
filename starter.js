export const starterFiles = {
  "index.html": `<!-- step24 select valueの箇所 -->
<!doctype html>
<html lang="en">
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
    </style>
  </head>
  <body>
    <h3>STEP-24</h3>
    <div>
      <form id="bg-form">
        <label><input type="radio" name="bgcolor" value="#FFFFFF" />しろ</label>
        <label><input type="radio" name="bgcolor" value="#FF0000" />あか</label>
        <label
          ><input type="radio" name="bgcolor" value="#00FF00" />みどり</label
        >
        <label><input type="radio" name="bgcolor" value="#0000FF" />あお</label>
      </form>
    </div>

    <script>
      let bgForm = document.getElementById("bg-form");
      bgForm.addEventListener("change", changeColor);

      function changeColor() {
        let radio = document.querySelectorAll("form input");
        for (let i = 0; i < radio.length; i++) {
          if (radio[i].checked === true) {
            document.body.style.backgroundColor = radio[i].value;
          }
        }
      }
    </script>
  </body>
</html>
`
};
