# Minnesota Election Results Utility

*(to be filled in later!)*

## TODO:

- [x] Figure out parsing issues with special characters (e.g. á)
- [x] Make the "view" and "download" links into buttons
- [x] Add support for "Accept" request headers
- [x] Add support for query params that populate landing page
- [x] Simplify pivot table by pre-populating certain fields
- [x] Add a copy-to-clipboard for the Google Sheets formula
- [x] Add some detail to the FAQ on the pivot table
- [x] Add some detail to the FAQ on how to use the API
- [x] Add an option for electoral labels rather than raw IDs
  - Just added these as additional attributes so as not to be breaking
- [ ] Add a refresh button that re-fetches data while maintaining pivot table configuration (maybe via localstorage?)
- [ ] Add some suggested pivot table configurations based on data
- [ ] Implement a more browser compatible copy-to-clipboard function
- [ ] Better handling for unhandled promise rejections with incorrect column counts ([example link](https://electionresultsfiles.sos.state.mn.us/20201103/PrctTbl.txt))... this happens inconsistently
- [ ] More helpful error messages
- [ ] Add an option to override column headers?
- [ ] Maybe create interactive API documentation?


## Potential Future Ideas

- [ ] Ability to optionally include precinct metadata
- [ ] Ability to aggregate precinct level results to combine it with GeoJSON data (and ability to export as KML)

## Proposed Workflow

- Input field that is a link to the downloadable text file
- Server-side download of file, converted CSV in API response
- PivotTable.js will display the returned data in a variety of ways