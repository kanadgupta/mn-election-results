const parse = require("csv-parse");
const bent = require("bent");
const stringify = require("csv-stringify");

const stringifier = stringify({
  header: true
});

module.exports = async (stream, response) => {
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
