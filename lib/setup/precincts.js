const bent = require("bent");
const parse = require("csv-parse/lib/sync");

module.exports = async () => {
  // TODO: add an option for users to override this?
  const columns = [
    "County ID",
    "Precinct ID",
    "Precinct Name",
    "Congressional District",
    "Legislative District",
    "County Commissioner District",
    "Judicial District",
    "Soil and Water Conservation District",
    "MCD FIPS code",
    "School District number (not used in statewide elections)"
  ];

  const output = {};

  try {
    const stream = await bent(
      // TODO: add an option for users to override this?
      "https://electionresultsfiles.sos.state.mn.us/20201103/PrctTbl.txt"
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
      const key = `${record["County ID"]}&${record["Precinct ID"]}`;
      output[key] = record;
      return record;
    });
  } catch (e) {
    // TODO: more helpful error messages
    throw e;
  }

  return output;
};
