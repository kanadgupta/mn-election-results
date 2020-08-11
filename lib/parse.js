const bent = require("bent");
const parse = require("csv-parse");

module.exports = async (url, response) => {
  let stream;
  let out;

  try {
    stream = await bent(url)();
    
    stream.setEncoding('latin1'); // so our app isn't racist
    
    // Reject any documents that aren't plain text
    if (stream.headers["content-type"] !== "text/plain")
      throw new Error("Contents of URL must be a plain-text file. Check the FAQ for more info!");
  } catch (e) {
    // TODO: more helpful error messages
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
      // bom: true,
      columns,
      delimiter: ";",
      relax: true,
      relax_column_count: false
    })
  );

  return out;
};
