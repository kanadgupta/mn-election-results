const parser = require("csv-parser");
const parse = require("csv-parse");
const bent = require("bent");

async function get() {
  const getStream = await bent(
    "https://electionresults.sos.state.mn.us/Results/MediaFile_Archive/Index?erselectionId=5&mediafileid=20"
  )();

  // console.log(getStream.headers);

  const results = [];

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

  const out = getStream.pipe(
    parse({
      columns,
      delimiter: ";"
    })
  );

  let count = 0;

  for await (const record of out) {
    console.log(record);
    // // Report current line
    // process.stdout.write(`${count++} ${record.join(",")}\n`);
    // // Fake asynchronous operation
    // await new Promise(resolve => setTimeout(resolve, 100));
  }

  // getStream
  //   .pipe(
  //     parser({
  //       // https://www.npmjs.com/package/csv-parser#options
  //       headers: false,
  //       separator: ";"
  //     })
  //   )
  //   .on("data", data => results.push(data))
  //   .on("end", () => {
  //     console.log(results);
  //   });
}

get();
