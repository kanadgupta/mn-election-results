const contentType = require("content-type");
const express = require("express");
const app = express();
const parsed = require("./lib/parse");
const json = require("./lib/json");
const csv = require("./lib/csv");

// make all the files in 'public' available
// https://expressjs.com/en/starter/static-files.html
app.use(express.static("public"));

const contentTypes = {
  "text/csv": "csv",
  "application/json": "json"
};

// middleware for setting content disposition and type
app.use("/", (req, res, next) => {
  const { download, type } = req.query;
  req.disposition = "inline";
  if (download && download !== "false" && download !== "0")
    req.disposition = "download";

  if (type) req.type = type;

  // Accept header takes precedent over query parameter
  const accept = req.get("accept") && contentType.parse(req.get("accept")) && contentType.parse(req.get("accept")).type;
  
  if (
    req.get("accept") &&
    Object.keys(contentTypes).includes(req.get("accept"))
  )
    req.type = contentTypes[req.get("accept")];

  next();
});

// https://expressjs.com/en/starter/basic-routing.html
app.get("/", async (req, res) => {
  const { url } = req.query;

  if (url && req.type) {
    try {
      const stream = await parsed(url, res);

      // This feels a little dirty but I was running into a weird race condition...
      // not sure how to return a proper 400 AND avoid an UnhandledPromiseRejectionWarning
      stream.on("error", err => {
        throw res.status(400).send({ error: err.message });
      });

      if (req.type === "csv") {
        if (req.disposition === "download") res.set("Content-Type", "text/csv");
        else res.set("Content-Type", "text/plain"); // plaintext is the only way to view CSVs in the browser (I think)
        return csv(stream, res); // streams CSV to res
      } else if (req.type === "json") {
        // default to JSON
        res.set("Content-Disposition", `${req.disposition};`);
        res.set("Content-Type", "application/json");
        return json(stream, res); // streams JSON to res
      }
    } catch (e) {
      return res.status(400).send({ error: e.message });
    }
  }
  return res.sendFile(__dirname + "/views/index.html");
});

// listen for requests :)
const listener = app.listen(process.env.PORT, () => {
  console.log("Your app is listening on port " + listener.address().port);
});
