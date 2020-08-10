const parse = require("csv-parse");
const bent = require("bent");

module.exports = async (stream, response) => {
  stream.on("error", err => {
    console.log("penis (in json.js)");
    console.log("err.message", err.message);
    throw new Error("You fucked up");
  });
  try {
    let count = 0;
    for await (const record of stream) {
      if (count === 0) {
        response.write("[");
        console.log("first record:", record);
      } else response.write(",");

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
