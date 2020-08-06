# hello-express

A server that serves a webpage, its resources, and some data


## Your Project

On the front-end,

- Edit `views/index.html` to change the content of the webpage
- `public/client.js` is the javacript that runs when you load the webpage
- `public/style.css` is the styles for `views/index.html`
- Drag in `assets`, like images or music, to add them to your project

On the back-end,

- your app starts at `server.js`
- add frameworks and packages in `package.json`
- safely store app secrets in `.env` (nobody can see this but you and people you invite)

Click `Show` in the header to see your app live. Updates to your code will instantly deploy.


## Made by [Glitch](https://glitch.com/)

**Glitch** is the friendly community where you'll build the app of your dreams. Glitch lets you instantly create, remix, edit, and host an app, bot or site, and you can invite collaborators or helpers to simultaneously edit code with you.

Find out more [about Glitch](https://glitch.com/about).

( ᵔ ᴥ ᵔ )

## Proposed Workflow

- Come up with a standardized way to scrape [these "Downloadable Text Results" pages](https://electionresults.sos.state.mn.us/Select/MediaFiles/Index?ersElectionId=69) (in-progress in list.js)
  - Scrape the title, and the links to the different txt files (and their respective text)
  - Extract the file called "layout of the text pages" [(example)](https://electionresults.sos.state.mn.us/Results/MediaFileLayout/Index?erselectionId=69) and return the parsed header output along with the list of text files for the user to select
  - Once user selects the file, use the "layout of the text.." to extrapolate headers, and transform their selection into a CSV for download