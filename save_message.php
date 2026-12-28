
<?php

require_once "db.php";

require_once __DIR__ . "/PHPMailer/src/Exception.php";

require_once __DIR__ . "/PHPMailer/src/PHPMailer.php";

require_once __DIR__ . "/PHPMailer/src/SMTP.php";

use PHPMailer\PHPMailer\PHPMailer;

use PHPMailer\PHPMailer\Exception;

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    exit("Invalid request");
}

$name = trim($_POST["visitor-name"] ?? "");
$email = trim($_POST["visitor-email"] ?? "");
$message = trim($_POST["visitor-message"] ?? "");

if ($name === "" ||
    !filter_var($email, FILTER_VALIDATE_EMAIL) ||
    $message === "") {
    exit("Please enter valid details.");
}

// Save message in database
$sql = "INSERT INTO contact_messages
(visitor_name, visitor_email, visitor_message)
VALUES (?, ?, ?)";

$stmt = $conn->prepare($sql);
$stmt->bind_param("sss", $name, $email, $message);

if (!$stmt->execute()) {
    exit("Database save failed: " . $stmt->error);
}

// Send email
$mail = new PHPMailer(true);

try {
    $mail->isSMTP();
    $mail->Host = "smtp.gmail.com";
    $mail->SMTPAuth = true;

    $mail->Username = "nayana123.py@gmail.com";

    // Enter your NEW Google App Password here
    $mail->Password = " yvmo ameg tcnq pxvh";

    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port = 587;

    $mail->setFrom(
        "nayana123.py@gmail.com",
        "Nayana Resume Website"
    );

    $mail->addAddress("nayana123.py@gmail.com");

    $mail->addReplyTo($email, $name);

    $mail->isHTML(true);
    $mail->Subject = "New Contact Message";

    $mail->Body = "
        <h2>New Contact Message</h2>
        <p><b>Name:</b> " . htmlspecialchars($name) . "</p>
        <p><b>Email:</b> " . htmlspecialchars($email) . "</p>
        <p><b>Message:</b> " .
        nl2br(htmlspecialchars($message)) . "</p>
    ";

    $mail->send();

    echo "<h2>Thank You, " . htmlspecialchars($name) . "!</h2>";
    echo "<p>Your message was submitted successfully.</p>";
    echo "<p>Email sent successfully!</p>";
    echo '<a href="contact.html">Back to Contact Page</a>';

} catch (Exception $e) {
    echo "<h2>Message saved successfully!</h2>";
    echo "<p>Email could not be sent.</p>";
    echo "<p>Error: " . htmlspecialchars($mail->ErrorInfo) . "</p>";
}

$stmt->close();
$conn->close();

?>
