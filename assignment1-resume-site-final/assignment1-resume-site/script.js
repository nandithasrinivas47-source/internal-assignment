$(function () {
  // Apply the saved theme, if one exists.
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    $("body").addClass("dark");
  }

  // Toggle and save the selected theme.
  $("#themeBtn").on("click", function () {
    $("body").toggleClass("dark");
    const currentTheme = $("body").hasClass("dark") ? "dark" : "light";
    localStorage.setItem("theme", currentTheme);
  });

  // Fade in content cards without hiding nested cards repeatedly.
  $(".container > .card, .container > section.card").hide().each(function (index) {
    $(this).delay(index * 100).fadeIn(350);
  });

  // Typing effect is used only when the #typed element exists.
  const typedElement = $("#typed");
  if (typedElement.length) {
    const words = ["Web Developer", "Problem Solver", "Quick Learner"];
    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeText() {
      const currentWord = words[wordIndex];
      typedElement.text(currentWord.substring(0, charIndex));

      if (!deleting && charIndex < currentWord.length) {
        charIndex++;
        setTimeout(typeText, 100);
      } else if (!deleting) {
        deleting = true;
        setTimeout(typeText, 1000);
      } else if (charIndex > 0) {
        charIndex--;
        setTimeout(typeText, 55);
      } else {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(typeText, 250);
      }
    }

    typeText();
  }

  // Contact form validation. This demo does not send data to a server.
  $("#contactForm").on("submit", function (event) {
    event.preventDefault();

    const name = $("#cname").val().trim();
    const email = $("#cemail").val().trim();
    const message = $("#cmsg").val().trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !email || !message || !validEmail) {
      $("#cresult")
        .text("Please enter your name, a valid email address, and a message.")
        .removeClass("success")
        .addClass("error");
      return;
    }

    $("#cresult")
      .text("Thank you! The form is valid, but no message has been sent.")
      .removeClass("error")
      .addClass("success");

    this.reset();
  });
});
