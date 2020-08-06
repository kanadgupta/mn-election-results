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
  console.log("now onto the links!");
  const links = $("a[href*='electionresults']"); // this will only work with newer links
  // const links = $("a[href*='/Results/MediaFile_Archive/Index?erselectionId']"); // this will only work with older links (but need to confirm)
  const mapping = $("a[href*='/Results/MediaFileLayout/Index?erselectionId']"); // this should work across the board
  // const links = $("body > div.container > div.container-fluid > div > div > a"); // old, using selector generated via Chrome
  const hrefs = [];
  Object.keys(links).forEach(link => {
    if (links[link].attribs && links[link].attribs.href) {
      console.log(links[link].attribs.href);
      hrefs.push(links[link].attribs.href);
    }
  });
  const linkText = links.text();
  // .split("\r\n") // only done on older files, annoyingly enough. this is a jquery quirk where i just need a fucking iterable list of the 'a' tag text
  // .map(l => l.trim())
  // .filter(l => l.length > 0);

  console.log(linkText);
  // console.log(linkText.length);
  console.log(hrefs.length);
}

get();
