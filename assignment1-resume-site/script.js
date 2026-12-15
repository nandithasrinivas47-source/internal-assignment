$(function () {
  // Dark mode (remembered)
  if (localStorage.getItem('theme') === 'dark') $('body').addClass('dark');
  $('#themeBtn').on('click', function () {
    $('body').toggleClass('dark');
    localStorage.setItem('theme', $('body').hasClass('dark') ? 'dark' : 'light');
  });
  // Fade-in cards
  $('.card').hide().each(function (i) { $(this).delay(120 * i).fadeIn(500); });
  // Animated skill bars
  $('.bar div').each(function () {
    $(this).animate({ width: $(this).data('level') + '%' }, 1200);
  });
  // Typing effect on home page
  var words = ['Web Developer', 'Problem Solver', 'Quick Learner'], w = 0, c = 0;
  (function type() {
    var el = $('#typed'); if (!el.length) return;
    el.text(words[w].slice(0, ++c));
    if (c === words[w].length) { c = 0; w = (w + 1) % words.length; setTimeout(type, 1200); }
    else setTimeout(type, 100);
  })();
  // Contact form validation
  $('#contactForm').on('submit', function (e) {
    e.preventDefault();
    var ok = $('#cname').val().trim() && /^\S+@\S+\.\S+$/.test($('#cemail').val()) && $('#cmsg').val().trim();
    $('#cresult').text(ok ? 'Thanks! Your message has been noted.' : 'Please fill all fields with a valid email.')
      .css('color', ok ? 'green' : 'red');
    if (ok) this.reset();
  });
});
