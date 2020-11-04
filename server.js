const contentType = require("content-type");
const express = require("express");
const app = express();

const getCounties = require("./lib/setup/counties");
const getPrecincts = require("./lib/setup/precincts");

const csv = require("./lib/csv");
const json = require("./lib/json");
const parsed = require("./lib/parse");
const transform = require("./lib/transform");

// make all the files in 'public' available
// https://expressjs.com/en/starter/static-files.html
app.use(express.static("public"));

app.set("counties", getCounties());
app.set("precincts", getPrecincts());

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

  // Valid Accept header takes priority over query parameter
  let accept;

  try {
    accept = req.get("accept") && contentType.parse(req.get("accept")).type;
  } catch (e) {}

  if (accept && Object.keys(contentTypes).includes(accept))
    req.type = contentTypes[accept];

  next();
});

// https://expressjs.com/en/starter/basic-routing.html
app.get("/", async (req, res) => {
  const { url } = req.query;

  if (url && req.type) {
    try {
      // parse CSV into object
      const stream = await parsed(url, res);

      // add precinct and county names
      const transformedStream = await transform(stream, req);

      // This feels a little dirty but I was running into a weird race condition...
      // not sure how to return a proper 400 AND avoid an UnhandledPromiseRejectionWarning
      stream.on("error", err => res.status(400).send({ error: err.message }));

      if (req.type === "csv") {
        if (req.disposition === "download") res.set("Content-Type", "text/csv");
        else res.set("Content-Type", "text/plain"); // plaintext is the only way to view CSVs in the browser (I think)
        return csv(transformedStream, res); // streams CSV to res
      } else if (req.type === "json") {
        // default to JSON
        res.set("Content-Disposition", `${req.disposition};`);
        res.set("Content-Type", "application/json");
        return json(transformedStream, res); // streams JSON to res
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
