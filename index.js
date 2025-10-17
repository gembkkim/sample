import express from "express"; // npm i express
// var cors = require("cors"); // npm i cors

const app = express();
const port = 3000;

// 모든 경로에서 오는 요청을 허용
// app.use(
//   cors({
//     origin: "*",
//   })
// );

app.get("/", (req, res) => {
  res.send("동물소리 벡엔드 서버 입니다.");
});

app.get("/sound/:name", (req, res) => {
  const { name } = req.params;
  if (name === "dog") {
    res.json({ sound: "멍멍" });
  } else if (name === "cat") {
    res.json({ sound: "야옹" });
  } else {
    res.send("I don't know that sound");
  }
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
