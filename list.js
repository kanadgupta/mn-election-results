const bent = require("bent");
const cheerio = require("cheerio");

async function get() {
  const html = await bent('string')('https://electionresults.sos.state.mn.us/Select/MediaFiles/Index?ersElectionId=69')
  const $ = cheerio.load(html);
  
}

get();