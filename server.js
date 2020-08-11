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
  "text/csv": "csv",
  "application/json": "json"
};

app.use("/", (req, res, next) => {
  const { download, type } = req.query;
  req.disposition = "inline";
  if (download && download !== "false" && download !== "0")
    req.disposition = "download";

  if (type) req.type = type;

  // Accept header takes precedent over query parameter
  if (
    req.get("accept") &&
    Object.keys(contentTypes).includes(req.get("accept"))
  )
    req.type = contentTypes[req.get("accept")];

  console.log("req.type",req.type)
  console.log("req.dispositio",req.dispositio)
  next();
});

// https://expressjs.com/en/starter/basic-routing.html
app.get("/", async (req, res) => {
  const { url } = req.query;

  try {
    // TODO: look into why characters like the á in Julián Castro don't stringify properly
    const stream = await parsed(url, res);

    // This feels a little dirty but I was running into a weird race condition...
    // not sure how to return a proper 400 AND avoid an UnhandledPromiseRejectionWarning
    stream.on("error", err => {
      throw res.status(400).send({ error: err.message });
    });
    
    console.log(req.type)

    if (req.type === "csv") {
      if (req.disposition === "download") res.set("Content-Type", "text/csv");
      else res.set("Content-Type", "text/plain"); // plaintext is the only way to view CSVs in the browser (I think)
      csv(stream, res); // streams CSV to res
    } else if (req.type === "json") {
      // default to JSON
      res.set("Content-Disposition", `${req.disposition};`);
      res.set("Content-Type", "application/json");
      json(stream, res); // streams JSON to res
    } else {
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
