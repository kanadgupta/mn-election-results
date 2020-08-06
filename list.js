const bent = require("bent");
const cheerio = require("cheerio");

async function get() {
  const html = await bent("string")(
    // "https://electionresults.sos.state.mn.us/Select/MediaFiles/Index?ersElectionId=69" // 2010 Nov. election
    "https://electionresults.sos.state.mn.us/Select/MediaFiles/Index?ersElectionId=132" // 2020 prez primary
  );
  const $ = cheerio.load(html);
  const title = $(
    "body > div.container > div.row.header-bg-color.font-white.boldFont > .col-xs-6:nth-child(1)"
  ).text();
  console.log(title);
  console.log();
  console.log("now onto the mapping!");
  const mapping = $("a[href*='/Results/MediaFileLayout/Index?erselectionId']"); // this should work across the board
  console.log(mapping.attr("href"));
  console.log();
  console.log("now onto the links!");
  const links = $(
    "body > div.container > div.container-fluid > div > div > a:not([href*='/Results/MediaFileLayout/Index?erselectionId'])"
  ); // old, using selector generated via Chrome
  const hrefs = [];
  Object.keys(links).forEach(link => {
    if (links[link].attribs && links[link].attribs.href) {
      console.log(links[link].children[0].data.trim()); // title
      console.log(links[link].attribs.href); // URL
      hrefs.push(links[link].attribs.href);
    }
  });

  console.log(hrefs.length);
}

get();
