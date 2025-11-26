const express = require("express");

const app = express();

app.use(express.json());

app.post("/post", (req, res) => {
  const { MAC } = req.body;
  console.log("MAC address: ", MAC);
  res.json({ id: "1234" });
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
