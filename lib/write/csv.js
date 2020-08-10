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

    // stream.on("close", () => {
    //   console.log("connection closed");
    //   response.end();
    // });
    //     for await (const record of stream) {
    //       console.log("write");
    //       stringifier.write(record);
    //     }

    //     stringifier.on("readable", function() {
    //       console.log("read");
    //       let data;
    //       while ((data = stringifier.read())) {
    //         console.log("read in loop");

    //         response.write(data);
    //       }
    //     });

    //     stringifier.on("error", function(err) {
    //       console.error(err.message);
    //     });

    //     stringifier.on("finish", function() {
    //       console.log("finish");

    //       return response.end();
    //     });
  } catch (e) {
    // TODO: more granular error handling
    console.error(e);
    throw e;
  }
};
