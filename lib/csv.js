const stringify = require("csv-stringify");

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
    // TODO: more helpful error messages
    console.error(e);
    throw e;
  }
};
