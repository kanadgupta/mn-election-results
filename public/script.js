// client-side js, loaded by index.html
// run by the browser each time the page is loaded

// define variables that reference elements on our page
const dreamsList = document.getElementById("dreams");
const dreamsForm = document.querySelector("form");

$(function() {
  // listen for the form to be submitted and add a new dream when it is
  dreamsForm.addEventListener("submit", event => {
    // stop our form submission from refreshing the page
    event.preventDefault();

    let newDream = dreamsForm.elements.dream.value;
    
    $(".result.loading").css("display", "grid");

    fetch(`/csv?url=${encodeURIComponent(newDream)}`, {
      headers: {
        Accept: "application/json"
      }
    })
      .then(response => {
        if (!response.ok) {
          $(".result").css("display", "none");
          $(".result.error").css("display", "grid");
          throw new Error("Invalid input");
        }
        $(".result").css("display", "none");
        $(".result.success").css("display", "grid");
        return response.json();
      }) // parse the JSON from the server
      .then(response =>
        $("#pivot-output").pivotUI(response, { renderers: renderers }, true)
      );

    // reset form
    dreamsForm.reset();
    dreamsForm.elements.dream.focus();
  });

  var renderers = $.extend(
    $.pivotUtilities.renderers,
    $.pivotUtilities.plotly_renderers,
    $.pivotUtilities.d3_renderers,
    $.pivotUtilities.export_renderers
  );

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

  $("html")
    .on("dragover", dragging)
    .on("dragend", endDrag)
    .on("dragexit", endDrag)
    .on("dragleave", endDrag);
});
