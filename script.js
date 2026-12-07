// script.js: the "Show more" buttons on the projects page (jQuery)
$(function () {
  $(".more-btn").click(function () {
    // the hidden details are the element just after this button
    $(this).next(".more").slideToggle(200);

    // change the button's words to match
    if ($(this).text() === "Show more") {
      $(this).text("Show less");
    } else {
      $(this).text("Show more");
    }
  });
});