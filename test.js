const csv = require("csv-parser");
const bent = require("bent");
const fs = require("fs");
const http = require("http");

// https://stackoverflow.com/questions/14552638/read-remote-file-with-node-js-http-get/14552721#14552721
// http.get(
//   "https://electionresults.sos.state.mn.us/Results/MediaFile_Archive/Index?erselectionId=5&mediafileid=20",
//   res => {
//     fs.createReadStream()
//       .pipe(csv())
//       .on("data", row => {
//         console.log(row);
//       })
//       .on("end", () => {
//         console.log("CSV file successfully processed");
//       });
//   }
// );

async function fuck() {
  const getStream = bent("https://electionresults.sos.state.mn.us/Results/MediaFile_Archive/Index?erselectionId=5&mediafileid=20");

  let stream = await getStream();
  // status code
  stream.status; // 200
  stream.statusCode; // 200
  // optionally decode
  // const obj = await stream.json();
  // or
  const str = await stream.text();
  console.log(str);
}

fuck();
