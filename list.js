const bent = require("bent");
const cheerio = require("cheerio");

async function get() {
  const html = await bent("string")(
    "https://electionresults.sos.state.mn.us/Select/MediaFiles/Index?ersElectionId=69"
  );
  const $ = cheerio.load(html);
  const title = $(
    "body > div.container > div.row.header-bg-color.font-white.boldFont > .col-xs-6:nth-child(1)"
  ).text();
  console.log(title);
  const links = $(
    "body > div.container > div.container-fluid > div > div > a"
  ).css("color", "blue").text();
  console.log(links);
}

get();
