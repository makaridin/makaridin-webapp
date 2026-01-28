<?php
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
  header("Location: /");
  exit;
}

if (empty($_POST['policy'])) {
  exit("Требуется согласие на обработку персональных данных");
}

$name = htmlspecialchars(trim($_POST['name']));
$phone = htmlspecialchars(trim($_POST['phone']));
$message = htmlspecialchars(trim($_POST['message']));

$to = "makaridin@my.com";
$subject = "Новая заявка с сайта makaridin.ru";

$body  = "Новая заявка:\n\n";
$body .= "Имя: $name\n";
$body .= "Телефон: $phone\n";
$body .= "Сообщение: $message\n";

$headers = "From: site@" . $_SERVER['HTTP_HOST'];

mail($to, $subject, $body, $headers);

header("Location: /?success=1");
exit;
