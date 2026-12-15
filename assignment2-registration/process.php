<?php
if ($_SERVER["REQUEST_METHOD"] !== "POST") { header("Location: index.html"); exit; }
function clean($v) { return htmlspecialchars(trim($v), ENT_QUOTES, 'UTF-8'); }

$name    = clean($_POST['name'] ?? '');
$email   = clean($_POST['email'] ?? '');
$phone   = clean($_POST['phone'] ?? '');
$dob     = clean($_POST['dob'] ?? '');
$gender  = clean($_POST['gender'] ?? '');
$course  = clean($_POST['course'] ?? '');
$address = nl2br(clean($_POST['address'] ?? ''));
$skills  = isset($_POST['skills']) ? implode(', ', array_map('clean', $_POST['skills'])) : 'None';

// Server-side validation
if (!$name || !filter_var($email, FILTER_VALIDATE_EMAIL) || !preg_match('/^[6-9][0-9]{9}$/', $phone) || !$course) {
  die("Invalid input. <a href='index.html'>Go back</a>");
}
$regId = "REG" . date("Ymd") . rand(100, 999);
?>
<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Registration Successful</title><link rel="stylesheet" href="style.css"></head><body>
<div class="box"><h1>Registration Successful</h1>
<div class="success">Thank you, <?= $name ?>! Your registration ID is <b><?= $regId ?></b></div>
<table>
<tr><th>Name</th><td><?= $name ?></td></tr>
<tr><th>Email</th><td><?= $email ?></td></tr>
<tr><th>Phone</th><td><?= $phone ?></td></tr>
<tr><th>Date of Birth</th><td><?= $dob ?></td></tr>
<tr><th>Gender</th><td><?= $gender ?></td></tr>
<tr><th>Course</th><td><?= $course ?></td></tr>
<tr><th>Skills</th><td><?= $skills ?></td></tr>
<tr><th>Address</th><td><?= $address ?></td></tr>
</table>
<a class="btn" href="index.html">New Registration</a> <button onclick="window.print()">Print</button></div>
</body></html>
