<?php
require 'connect.php';

$data = json_decode(file_get_contents('php://input'), true);
$token = $data['credential'] ?? '';

if (!$token) {
    echo json_encode(['success' => false, 'error' => 'No token provided']);
    exit;
}

$google_response = file_get_contents("https://oauth2.googleapis.com/tokeninfo?id_token=" . $token);

if (!$google_response) {
    echo json_encode(['success' => false, 'error' => 'Google verification failed']);
    exit;
}

$user = json_decode($google_response, true);
$client_id = "451623671395-a35496va2knglhgtdli5u6be8e67grv0.apps.googleusercontent.com";

if ($user['aud'] !== $client_id) {
    echo json_encode(['success' => false, 'error' => 'Client ID mismatch']);
    exit;
}

$name = $conn->real_escape_string($user['name']);
$email = $conn->real_escape_string($user['email']);
$picture = $conn->real_escape_string($user['picture']);

$check = $conn->query("SELECT * FROM users WHERE email='$email'");

if ($check->num_rows === 0) {
    $conn->query("INSERT INTO users (name, email, picture) VALUES ('$name', '$email', '$picture')");
}

echo json_encode([
    'success' => true,
    'name' => $name,
    'email' => $email,
    'picture' => $picture
]);
?>