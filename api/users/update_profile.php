<?php
header("Access-Control-Allow-Origin: http://localhost:3000");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { exit; }

require_once '../config/db.php';
$database = new Connection();
$conn = $database->connect();

// Get the data
$data = json_decode(file_get_contents("php://input"), true);
$userId = $data['user_id'] ?? null;

if (!$userId) {
    echo json_encode(["success" => false, "message" => "User ID missing from request"]);
    exit;
}

try {
    // 1. Using named placeholders (:dob) for safety and clarity
    $sql = "UPDATE users SET 
            first_name = :fname, 
            last_name = :lname, 
            gender = :gender, 
            address = :address, 
            phone = :phone, 
            email = :email, 
            dob = :dob 
            WHERE id = :id";

    $stmt = $conn->prepare($sql);
    
    // 2. Map data
    $params = [
        ':fname'   => $data['firstName'] ?? '',
        ':lname'   => $data['lastName'] ?? '',
        ':gender'  => $data['gender'] ?? '',
        ':address' => $data['address'] ?? '',
        ':phone'   => $data['phone'] ?? '',
        ':email'   => $data['email'] ?? '',
        ':dob'     => $data['dob'] ?? null,
        ':id'      => $userId
    ];

    $stmt->execute($params);

    // 3. The Row Count Check: This is the source of truth
    $count = $stmt->rowCount();

    if ($count > 0) {
        // Success: Data actually changed
        echo json_encode(["success" => true, "message" => "Profile updated successfully!"]);
    } else {
        // Warning: Query worked, but no rows matched the ID (The Ghost Bug)
        echo json_encode([
            "success" => false, 
            "message" => "Query executed, but 0 rows were updated. Check if User ID ($userId) exists in your database.",
            "debug" => [
                "rows_affected" => $count,
                "user_id_received" => $userId
            ]
        ]);
    }

} catch (PDOException $e) {
    echo json_encode(["success" => false, "message" => "Error: " . $e->getMessage()]);
}
?>