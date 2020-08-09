// server.js
// where your node app starts

// we've started you off with Express (https://expressjs.com/)
// but feel free to use whatever libraries or frameworks you'd like through `package.json`.
const express = require("express");
const app = express();
const csv = require("./lib/parse");

// make all the files in 'public' available
// https://expressjs.com/en/starter/static-files.html
app.use(express.static("public"));

const contentTypes = {
  csv: "",
  json: "",
  kml: "application/vnd.google-earth.kml+xml"
};

// https://expressjs.com/en/starter/basic-routing.html
app.get("/", async (req, res) => {
  if (Object.keys(req.query).length === 0)
    return res.sendFile(__dirname + "/views/index.html");

  let output;
  const { download, type, url } = req.query;
  let disposition = "inline";
  if (download && download !== "false" && download !== "0")
    disposition = "download";
  try {
    output = await csv(url);
  } catch (e) {
    return res.status(400).send({ error: e.message });
  }
  // TODO: generate an actual file name
  res.set("Content-Disposition", `${download}; filename=myfilename.json`);
  return res.json(output);
});

// listen for requests :)
const listener = app.listen(process.env.PORT, () => {
  console.log("Your app is listening on port " + listener.address().port);
});
