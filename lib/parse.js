const parse = require("csv-parse");
const bent = require("bent");

module.exports = async (url, response) => {
  let stream;
  let out;

  try {
    stream = await bent(url)();
  } catch (e) {
    // TODO: more granular error handling
    console.log("asdfasdf");
    console.error(e);
    throw e;
  }

  // TODO: add an option for users to override this?
  const columns = [
    "State",
    "County ID",
    "Precinct Number (when applicable)",
    "Office ID",
    "Office Name ",
    "District or municipal FIPS code (when applicable) ",
    "Candidate ID",
    "Candidate Name (First/Last/Suffix all in one field)",
    "Suffix (not used)",
    "Incumbent Code (not used)",
    "Party ID ",
    "Precincts reporting",
    "Total number of Precincts in state, county, or voting for the office",
    "Votes for Candidate",
    "Percentage of votes for Candidate by Office",
    "Total number of Votes for Office"
  ];

  out = stream.pipe(
    parse({
      columns,
      delimiter: ";",
      relax: true,
      relax_column_count: false
    })
  ).on("error", () => console.log("another error handler wow"));

  // TODO: figure out error handling for misnumbered columns
  out.on("end", () => {
    console.log("we finished??");
  });

  out.on("error", err => {
    console.log("penis");
    console.log("err.message", err.message);
    throw new Error("You fucked up");
  });

  return out;
};
