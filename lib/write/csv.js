const parse = require("csv-parse");
const bent = require("bent");
const stringify = require("csv-stringify");

const stringifier = stringify({});

module.exports = async (stream, response) => {
  try {
    for await (const record of stream) {
      stringifier.write(record);
    }

    let data;
    stringifier.on("readable", function() {
      while ((data = stringifier.read())) {
        response.write(data);
      }
    });

    stringifier.on("finish", function() {
      response.end();
    });
  } catch (e) {
    // TODO: more granular error handling
    console.error(e);
    throw e;
  }
};
