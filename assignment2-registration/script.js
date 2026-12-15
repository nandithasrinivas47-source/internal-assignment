$(function () {
  $('#regForm').on('submit', function (e) {
    $('.err').text('');
    var ok = true;
    function bad(id, msg) { $('#e_' + id).text(msg); ok = false; }
    if (!/^[A-Za-z ]{3,}$/.test($('#name').val().trim())) bad('name', 'Enter a valid name (letters only, min 3).');
    if (!/^\S+@\S+\.\S+$/.test($('#email').val().trim())) bad('email', 'Enter a valid email.');
    if (!/^[6-9]\d{9}$/.test($('#phone').val().trim())) bad('phone', 'Enter a valid 10-digit mobile number.');
    if (!$('#dob').val()) bad('dob', 'Select your date of birth.');
    if (!$('input[name=gender]:checked').length) bad('gender', 'Select gender.');
    if (!$('#course').val()) bad('course', 'Select a course.');
    if ($('#address').val().trim().length < 5) bad('address', 'Enter your address.');
    if (!ok) e.preventDefault();
  });
});
