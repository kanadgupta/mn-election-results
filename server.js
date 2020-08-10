// server.js
// where your node app starts

// we've started you off with Express (https://expressjs.com/)
// but feel free to use whatever libraries or frameworks you'd like through `package.json`.
const express = require("express");
const app = express();
const parsed = require("./lib/parse");
const json = require("./lib/json");
const csv = require("./lib/csv");

// make all the files in 'public' available
// https://expressjs.com/en/starter/static-files.html
app.use(express.static("public"));

const contentTypes = {
  csv: "text/csv",
  json: "application/json"
};

// https://expressjs.com/en/starter/basic-routing.html
app.get("/", async (req, res) => {
  if (Object.keys(req.query).length === 0)
    return res.sendFile(__dirname + "/views/index.html");

  const { download, type, url } = req.query;
  let disposition = "inline";
  if (download && download !== "false" && download !== "0")
    disposition = "download";

  try {
    // TODO: look into why characters like the á in Julián Castro don't stringify properly
    const stream = await parsed(url, res);

    // This feels a little dirty but not sure how to return a proper 400 AND
    // not see an UnhandledPromiseRejectionWarning
    stream.on("error", err => {
      return res.status(400).send({ error: err.message });
    });

    if (type === "csv") {
      // res.set("Content-Disposition", `${disposition}; filename="election-results.csv"`);

      if (disposition === "download") res.set("Content-Type", "text/csv");
      else res.set("Content-Type", "text/plain"); // this is the only way we can view CSVs in the browser
      csv(stream, res); // writes CSV to res
    } else {
      // default to JSON
      res.set("Content-Disposition", `${disposition};`);
      res.set("Content-Type", "application/json");
      json(stream, res); // writes CSV to res
    }
  } catch (e) {
    return res.status(400).send({ error: e.message });
  }
});

// listen for requests :)
const listener = app.listen(process.env.PORT, () => {
  console.log("Your app is listening on port " + listener.address().port);
});
