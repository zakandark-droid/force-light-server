const express = require("express");
const bcrypt = require("bcrypt");

const app = express();
app.use(express.json());

const passwordHash = bcrypt.hashSync("ceo", 10);

app.post("/login", async (req, res) => {
  const { username, password } = req.body;

  if (
    username !== "arkan" ||
    !(await bcrypt.compare(password, passwordHash))
  ) {
    return res.status(401).json({
      success: false,
      message: "Login gagal"
    });
  }

  res.json({
    success: true,
    app: "FORCE LIGHT"
  });
});

app.listen(3000, "0.0.0.0", () => {
  console.log("FORCE LIGHT SERVER aktif di port 3000");
});
