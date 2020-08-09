// server.js
// where your node app starts

// we've started you off with Express (https://expressjs.com/)
// but feel free to use whatever libraries or frameworks you'd like through `package.json`.
const express = require("express");
const app = express();
const csv = require("./build-csv");

// make all the files in 'public' available
// https://expressjs.com/en/starter/static-files.html
app.use(express.static("public"));

// https://expressjs.com/en/starter/basic-routing.html
app.get("/", (request, response) => {
  response.sendFile(__dirname + "/views/index.html");
});

app.get("/csv", async (req, res) => {
  let output;
  try {
    output = await csv(req.query.url);
  } catch (e) {
    return res.status(400).send({ error: e.message });
  }
  res.set("Content-Disposition", "inline; filename=myfilename.json");
  return res.json(output);
});

// listen for requests :)
const listener = app.listen(process.env.PORT, () => {
  console.log("Your app is listening on port " + listener.address().port);
});
