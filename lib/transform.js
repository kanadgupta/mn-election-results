const csv = require("csv");

module.exports = async (stream, req) => {
  const counties = await req.app.get("counties");
  const precincts = await req.app.get("precincts");

  return stream.pipe(
    csv.transform(record => {
      // If county is available, look up county name and add attr
      if (record["County ID"]) {
        const county = counties[record["County ID"]];
        record["County Name"] = county["County Name"];
        // If precinct is available, look up precinct name and add attr
        if (record["Precinct Number (when applicable)"]) {
          const key = `${record["County ID"]}&${
            record["Precinct Number (when applicable)"]
          }`;
          const precinct = precincts[key];
          record["Precinct Name"] = precinct["Precinct Name"];
        }
      }
      return record;
    })
  );
};
