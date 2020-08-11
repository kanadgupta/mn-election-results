// client-side js, loaded by index.html
// run by the browser each time the page is loaded

// define variables that reference elements on our page
const dreamsList = document.getElementById("dreams");
const dreamsForm = document.querySelector("form");

const togglepivot = function() {
  const newVisibility =
    $("#pivot-output").css("display") === "block" ? "none" : "block";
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
  window.onload = () => {
    let params = new URL(document.location).searchParams;
    let url = params.get("url");
    if (url) fetchData(url);
  };

  // listen for the form to be submitted and add a new dream when it is
  dreamsForm.addEventListener("submit", event => {
    // stop our form submission from refreshing the page
    event.preventDefault();

    let newDream = dreamsForm.elements.dream.value;

    $("a.json.view").attr(
      "href",
      `/?url=${encodeURIComponent(newDream)}&type=json`
    );
    $("a.json.download").attr(
      "href",
      `/?url=${encodeURIComponent(newDream)}&type=json&download=true`
    );
    $("a.csv.view").attr(
      "href",
      `/?url=${encodeURIComponent(newDream)}&type=csv`
    );
    $("a.csv.download").attr(
      "href",
      `/?url=${encodeURIComponent(newDream)}&type=csv&download=true`
    );

    $(".result").css("display", "none");
    $(".result.loading").css("display", "grid");

    fetchData(newDream);

    // reset form
    dreamsForm.reset();
    dreamsForm.elements.dream.focus();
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
          $(".result").css("display", "none");
          $(".result.error").css("display", "grid");
          throw new Error("Invalid input");
        }
        updateURL(url);
        $(".result").css("display", "none");
        $(".result.success").css("display", "grid");
        return response.json();
      }) // parse the JSON from the server
      .then(response =>
        $("#pivot-output").pivotUI(response, { renderers: renderers }, true)
      );
  }

  $("html")
    .on("dragover", dragging)
    .on("dragend", endDrag)
    .on("dragexit", endDrag)
    .on("dragleave", endDrag);
});
