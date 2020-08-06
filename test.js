const csv = require("csv-parser");
const bent = require("bent");

async function get() {
  const getStream = await bent(
    "https://electionresults.sos.state.mn.us/Results/MediaFile_Archive/Index?erselectionId=5&mediafileid=20"
  )();

  // console.log(getStream.headers);

  const results = [];

  getStream
    .pipe(
      csv({
        // https://www.npmjs.com/package/csv-parser#options
        headers: false,
        separator: ";"
      })
    )
    // .on("data", row => {
    //   // https://stackabuse.com/reading-and-writing-csv-files-with-node-js/
    //   console.log(row);
    // });
    .on("data", data => results.push(data))
    .on("end", () => {
      console.log(results);
      // [
      //   { NAME: 'Daffy Duck', AGE: '24' },
      //   { NAME: 'Bugs Bunny', AGE: '22' }
      // ]
    });
}

get();
