const express = require("express");
const app = express();
const parsed = require("./lib/parse");
const json = require("./lib/json");
const csv = require("./lib/csv");

// make all the files in 'public' available
// https://expressjs.com/en/starter/static-files.html
app.use(express.static("public"));

// TODO: use these in the checks for the 'Accept' header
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

    // This feels a little dirty but I was running into a weird race condition...
    // not sure how to return a proper 400 AND avoid an UnhandledPromiseRejectionWarning
    stream.on("error", err => {
      throw res.status(400).send({ error: err.message });
    });

    if (type === "csv") {
      if (disposition === "download") res.set("Content-Type", "text/csv");
      else res.set("Content-Type", "text/plain"); // plaintext is the only way to view CSVs in the browser (I think)
      csv(stream, res); // streams CSV to res
    } else if (type === "json") {
      // default to JSON
      res.set("Content-Disposition", `${disposition};`);
      res.set("Content-Type", "application/json");
      json(stream, res); // streams JSON to res
    } else {
      // TODO: add a render of the html web page
      return res.sendFile(__dirname + "/views/index.html");
    }
  } catch (e) {
    return res.status(400).send({ error: e.message });
  }
});

// listen for requests :)
const listener = app.listen(process.env.PORT, () => {
  console.log("Your app is listening on port " + listener.address().port);
});
