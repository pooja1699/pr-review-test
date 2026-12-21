import express from "express";

const app= express();
app.use(express.json());
app.get("/health", (_req, res) => {
  res.send("ok");
});

app.post("/webhook", (req, res) => {
  const event = req.header("x-github-event");
  console.log("Event:", event, "Action:", req.body.action);
  if (event === "pull_request") {
    console.log(`PR #${req.body.number}: ${req.body.pull_request.title}`);
  }
  res.sendStatus(200);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});