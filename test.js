const csv = require("csv-parser");
const bent = require("bent");
const fs = require("fs");
const http = require("http");

async function get() {
  const getStream = await bent(
    "https://electionresults.sos.state.mn.us/Results/MediaFile_Archive/Index?erselectionId=5&mediafileid=20"
  )();

  getStream
    .pipe(
      csv({ // https://www.npmjs.com/package/csv-parser#options
        headers: false,
        separator: ";"
      })
    )
    .on("data", row => { // https://stackabuse.com/reading-and-writing-csv-files-with-node-js/
      console.log(row);
    });
}

get();
