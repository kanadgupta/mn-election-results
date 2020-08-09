const parser = require("csv-parser");
const parse = require("csv-parse");
const bent = require("bent");

async function get() {
  const geojson = await bent(
    "https://www.sos.state.mn.us/media/2786/mn-cd5-precincts.json",
    "json"
  )();
  
  console.log(geojson);
}

get();
