const bent = require("bent");
const parse = require("csv-parse/lib/sync");

module.exports = async () => {
  // TODO: add an option for users to override this?
  const columns = ["County ID", "County Name", "Number of precincts"];

  const output = {};

  try {
    const stream = await bent(
      // TODO: add an option for users to override this?
      "https://electionresultsfiles.sos.state.mn.us/20201103/Cntytbl.txt"
    )();

    // Reject any documents that aren't plain text
    if (stream.headers["content-type"] !== "text/plain")
      throw new Error(
        "Contents of URL must be a plain-text file. Check the FAQ for more info!"
      );

    const text = await stream.text();

    parse(text, {
      columns,
      delimiter: ";",
      relax: true,
      relax_column_count: false
    }).map(record => {
      output[record["County ID"]] = record;
      return record;
    });
  } catch (e) {
    // TODO: more helpful error messages
    throw e;
  }

  return output;
};
