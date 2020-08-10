# mn-election-results

(to be filled in later!)

## TODO:

- [ ] Figure out parsing issues with special characters (e.g. á)
- [ ] Make the "view" and "download" links into buttons
- [ ] Add support for "Accept" request headers
- [ ] More helpful error messages
- [ ] Add some detail to the FAQ on the pivot table
- [ ] Add some detail to the FAQ on how to use the API
- [ ] Maybe create interactive API documentation?


## Proposed Workflow

- Input field that is a link to the downloadable text file
- Server-side download of file, converted CSV in API response
- PivotTable.js will display the returned data in a variety of ways