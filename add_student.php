<?php
header('Content-Type: application/json');

$host = 'localhost';
$user = 'root';
$pass = '';
$db   = 'student_db'; 

$conn = new mysqli($host, $user, $pass, $db);

if ($conn->connect_error) {
    echo json_encode(['success' => false, 'message' => 'DB connection failed: ' . $conn->connect_error]);
    exit;
}

$input = json_decode(file_get_contents('php://input'), true);

if (!$input) {
    echo json_encode(['success' => false, 'message' => 'No data received']);
    exit;
}

$name   = $input['name'] ?? '';
$student_number = $input['student_number'] ?? '';
$age    = $input['age'] ?? '';
$year   = $input['year'] ?? '';
$course = $input['course'] ?? '';
$dob    = $input['dob'] ?? '';
$gender = $input['gender'] ?? '';
$contact = $input['contact'] ?? '';
$email  = $input['email'] ?? '';
$address = $input['address'] ?? '';
$skills = $input['skills'] ?? '';
$hobbies = $input['hobbies'] ?? '';
$achievements = $input['achievements'] ?? '';
$motto = $input['motto'] ?? '';
$img = $input['img'] ?? '';
$education = $input['education'] ?? [];
$elem   = isset($education['elementary']) ? $education['elementary'] : '';
$junior = isset($education['junior']) ? $education['junior'] : '';
$senior = isset($education['senior']) ? $education['senior'] : '';
$college= isset($education['college']) ? $education['college'] : '';

$reason = $input['reason'] ?? '';
$career_json = json_encode($input['careerInterests'] ?? []);

$stmt = $conn->prepare("INSERT INTO students 
(name, student_number, age, year, course, dob, gender, contact, email, address, skills, hobbies, achievements, motto, img, education_elementary, education_junior, education_senior, education_college, reason, career_interests)
VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");

if (!$stmt) {
    echo json_encode(['success' => false, 'message' => 'Prepare failed: ' . $conn->error]);
    exit;
}

$stmt->bind_param(
    "ssisssssssssssssssiss",
    $name,
    $student_number,
    $age,
    $year,
    $course,
    $dob,
    $gender,
    $contact,
    $email,
    $address,
    $skills,
    $hobbies,
    $achievements,
    $motto,
    $img,
    $elem,
    $junior,
    $senior,
    $college,
    $reason,
    $career_json
);

if ($stmt->execute()) {
    
    echo json_encode([
        'success' => true,
        'name' => $name,
        'student_number' => $student_number
    ]);
} else {
    echo json_encode([
        'success' => false, 
        'message' => $stmt->error
    ]);
}

?>

