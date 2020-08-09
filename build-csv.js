const parser = require("csv-parser");
const parse = require("csv-parse");
const bent = require("bent");

module.exports = async url => {
  let stream;
  let out;

  try {
    stream = await bent(url)();

    // TODO: add an option for people to override this?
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
        delimiter: ";"
      })
    );
  } catch (e) {
    console.error(e);
    return { error: e.message }
  }

  const output = [];
  for await (const record of out) {
    output.push(record);
  }
  return output;
};
