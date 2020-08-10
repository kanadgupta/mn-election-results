const parse = require("csv-parse");
const bent = require("bent");
const stringify = require("csv-stringify");

const stringifier = stringify({
  header: true
});

module.exports = async (stream, response) => {
  stream.on("error", err => {
    console.log("penis (in csv.js)");
    console.log("err.message", err.message);
    throw new Error("You fucked up");
  });
  try {
    stream
      .pipe(
        stringify({
          header: true
        })
      )
      .pipe(response);
  } catch (e) {
    // TODO: more granular error handling
    console.error(e);
    throw e;
  }
};
