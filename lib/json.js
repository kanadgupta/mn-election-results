const parse = require("csv-parse");
const bent = require("bent");

module.exports = async (stream, response) => {
  stream.on("error", err => {
    console.log("penis (in json.js)");
    console.log("err.message", err.message);
    throw new Error("You fucked up");
  });
  try {
    console.log("we're starting the construction of json here but that's bad...")
    response.write("[");

    let count = 0;
    for await (const record of stream) {
      if (count > 0) response.write(",");
      response.write(JSON.stringify(record));
      count += 1;
    }
    response.write("]");
    return response.end();
  } catch (e) {
    // TODO: more granular error handling
    console.error(e);
    throw e;
  }
};
