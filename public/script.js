// client-side js, loaded by index.html
// run by the browser each time the page is loaded

// define variables that reference elements on our page
const urlForm = document.querySelector("form");

const togglepivot = function() {
  const newVisibility =
    $("#pivot-output").css("display") === "block" ? "none" : "block";
  const newText =
    $("#pivot-output").css("display") === "block" ? "View" : "Hide";
  const newArrow =
    $("#pivot-output").css("display") === "block" ? "down" : "up";
  $("a.result.pivot").text(`${newText} Pivot Table`);
  $("a.result.pivot").css(
    "background-image",
    `url(https://glitch.com/edit/images/emojis/arrow-${newArrow}.png)`
  );
  $("#pivot-output").css("display", newVisibility);
};

function updateURL(url) {
  if (history.pushState) {
    const newurl =
      window.location.protocol +
      "//" +
      window.location.host +
      window.location.pathname +
      `?url=${encodeURIComponent(url)}`;
    window.history.pushState({ path: newurl }, "", newurl);
  }
}

$(function() {
  const sampleUrl =
    "https://electionresultsfiles.sos.state.mn.us/20200303/PNPStatewide.txt";

  $("a.encoded-sample").attr("href", `/?url=${encodeURIComponent(sampleUrl)}`);

  $("a.sample").attr("href", sampleUrl);

  window.onload = () => {
    let params = new URL(document.location).searchParams;
    let url = params.get("url");
    if (url) {
      fetchData(url);
      $('input[name="url"]').val(url);
      urlForm.elements.url.focus();
    }
  };

  // listen for the form to be submitted and act upon the URL when it is
  urlForm.addEventListener("submit", event => {
    // stop our form submission from refreshing the page
    event.preventDefault();

    let newUrl = urlForm.elements.url.value;

    $("div.result").css("display", "none");
    $("div.result.loading").css("display", "grid");

    fetchData(newUrl);

    // reset form
    // urlForm.reset();
    urlForm.elements.url.focus();
  });

  const renderers = $.extend(
    $.pivotUtilities.renderers,
    $.pivotUtilities.plotly_renderers,
    $.pivotUtilities.d3_renderers,
    $.pivotUtilities.export_renderers
  );

  const dragging = function(evt) {
    evt.stopPropagation();
    evt.preventDefault();
    evt.originalEvent.dataTransfer.dropEffect = "copy";
    $("body")
      .removeClass("whiteborder")
      .addClass("greyborder");
  };

  const endDrag = function(evt) {
    evt.stopPropagation();
    evt.preventDefault();
    evt.originalEvent.dataTransfer.dropEffect = "copy";
    $("body")
      .removeClass("greyborder")
      .addClass("whiteborder");
  };

  function fetchData(url) {
    fetch(`/?url=${encodeURIComponent(url)}`, {
      headers: { Accept: "application/json" }
    })
      .then(response => {
        if (!response.ok) {
          $("div.result").css("display", "none");
          $("div.result.error").css("display", "grid");
          throw new Error("Invalid input");
        }
        $("a.result.json.view").attr(
          "href",
          `/?url=${encodeURIComponent(url)}&type=json`
        );
        $("a.result.json.download").attr(
          "href",
          `/?url=${encodeURIComponent(url)}&type=json&download=true`
        );
        $("a.result.csv.view").attr(
          "href",
          `/?url=${encodeURIComponent(url)}&type=csv`
        );
        $("a.result.csv.download").attr(
          "href",
          `/?url=${encodeURIComponent(url)}&type=csv&download=true`
        );

        updateURL(url);
        $("div.result").css("display", "none");
        $("div.result.success").css("display", "grid");
        return response.json();
      }) // parse the JSON from the server
      .then(response =>
        $("#pivot-output").pivotUI(
          response,
          {
            aggregatorName: "Integer Sum",
            hiddenFromDragDrop: ["Suffix (not used)"],
            // renderers,
            rows: ["State", "County ID", "Precinct Number (when applicable)"],
            cols: [
              "Party ID",
              "Candidate Name (First/Last/Suffix all in one field)"
            ],
            vals: ["Votes for Candidate"]
          },
          true
        )
      );
  }

  $("html")
    .on("dragover", dragging)
    .on("dragend", endDrag)
    .on("dragexit", endDrag)
    .on("dragleave", endDrag);
});
