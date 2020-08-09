// client-side js, loaded by index.html
// run by the browser each time the page is loaded

// define variables that reference elements on our page
const dreamsList = document.getElementById("dreams");
const dreamsForm = document.querySelector("form");

// listen for the form to be submitted and add a new dream when it is
dreamsForm.addEventListener("submit", event => {
  // stop our form submission from refreshing the page
  event.preventDefault();

  let newDream = dreamsForm.elements.dream.value;

  fetch(`/csv?url=${newDream}`)
    .then(response => response.json()) // parse the JSON from the server
    .then(response => console.log(response));

  // reset form
  dreamsForm.reset();
  dreamsForm.elements.dream.focus();
});

$(function() {
  var renderers = $.extend(
    $.pivotUtilities.renderers,
    $.pivotUtilities.plotly_renderers,
    $.pivotUtilities.d3_renderers,
    $.pivotUtilities.export_renderers
  );

  var parseAndPivot = function(f) {
    $("#output").html(
      "<p align='center' style='color:grey;'>(processing...)</p>"
    );
    Papa.parse(f, {
      skipEmptyLines: true,
      error: function(e) {
        alert(e);
      },
      complete: function(parsed) {
        $("#output").pivotUI(parsed.data, { renderers: renderers }, true);
      }
    });
  };

  $("#csv").bind("change", function(event) {
    parseAndPivot(event.target.files[0]);
  });

  $("#textarea").bind("input change", function() {
    parseAndPivot($("#textarea").val());
  });

  var dragging = function(evt) {
    evt.stopPropagation();
    evt.preventDefault();
    evt.originalEvent.dataTransfer.dropEffect = "copy";
    $("body")
      .removeClass("whiteborder")
      .addClass("greyborder");
  };

  var endDrag = function(evt) {
    evt.stopPropagation();
    evt.preventDefault();
    evt.originalEvent.dataTransfer.dropEffect = "copy";
    $("body")
      .removeClass("greyborder")
      .addClass("whiteborder");
  };

  var dropped = function(evt) {
    evt.stopPropagation();
    evt.preventDefault();
    $("body")
      .removeClass("greyborder")
      .addClass("whiteborder");
    parseAndPivot(evt.originalEvent.dataTransfer.files[0]);
  };

  $("html")
    .on("dragover", dragging)
    .on("dragend", endDrag)
    .on("dragexit", endDrag)
    .on("dragleave", endDrag)
    .on("drop", dropped);
});
