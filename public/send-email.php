<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Get form data
    $input = json_decode(file_get_contents('php://input'), true);
    
    $name = isset($input['name']) ? $input['name'] : '';
    $email = isset($input['email']) ? $input['email'] : '';
    $phone = isset($input['phone']) ? $input['phone'] : 'Not provided';
    $subject = isset($input['subject']) ? $input['subject'] : 'Contact Form Submission';
    $message = isset($input['message']) ? $input['message'] : '';
    $service = isset($input['service']) ? $input['service'] : 'General Inquiry';
    
    // Ahmad's email
    $to = "Ahmad.Geomappingsurveying@gmail.com";
    
    // Email subject
    $email_subject = "New Contact from " . $name . " - " . $subject;
    
    // Email body
    $email_body = "
New message from your surveying website!

Contact Details:
Name: $name
Email: $email
Phone: $phone
Service Type: $service
Subject: $subject

Message:
$message

---
This message was sent from your website contact form on " . date('Y-m-d H:i:s') . "

Please reply directly to this email to respond to the customer.
";
    
    // Email headers
    $headers = "From: noreply@yourwebsite.com\r\n";
    $headers .= "Reply-To: $email\r\n";
    $headers .= "X-Mailer: PHP/" . phpversion();
    
    // Send email
    if (mail($to, $email_subject, $email_body, $headers)) {
        echo json_encode([
            "success" => true,
            "message" => "Email sent successfully!"
        ]);
    } else {
        echo json_encode([
            "success" => false,
            "message" => "Failed to send email. Please try again."
        ]);
    }
} else {
    echo json_encode([
        "success" => false,
        "message" => "Only POST method is allowed."
    ]);
}
?>
