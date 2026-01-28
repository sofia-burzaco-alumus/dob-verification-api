const express = require("express");
const app = express();

app.use(express.json());

app.post("/verify-dob", (req, res) => {
  const { spoken_dob, expected_dob } = req.body;

  if (!spoken_dob || !expected_dob) {
    return res.status(400).json({
      identity_verified: false,
      error: "Missing DOB values",
    });
  }

  const normalizedSpoken = spoken_dob.trim();
  const normalizedExpected = expected_dob.trim();

  const identity_verified = normalizedSpoken === normalizedExpected;

  return res.json({ identity_verified });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`DOB verification API running on port ${PORT}`);
});
