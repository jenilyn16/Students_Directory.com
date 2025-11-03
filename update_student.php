<?php
header('Content-Type: application/json');
ini_set('display_errors', 0);
error_reporting(0);

set_error_handler(function($errno, $errstr, $errfile, $errline) {
    echo json_encode(['success' => false, 'message' => "PHP error: $errstr in $errfile on line $errline"]);
    exit;
});

$host = 'localhost';
$user = 'root';
$pass = '';
$db   = 'student_db';
$conn = new mysqli($host, $user, $pass, $db);
if ($conn->connect_error) {
    echo json_encode(['success' => false, 'message' => 'DB connection failed: ' . $conn->connect_error]);
    exit;
}

$raw = file_get_contents("php://input");
$input = json_decode($raw, true);
if (!$input) {
    echo json_encode(['success' => false, 'message' => 'No data received']);
    exit;
}

$student_number = $input['student_number'] ?? '';
$name = $input['name'] ?? '';
$age = (int)($input['age'] ?? 0);
$year = $input['year'] ?? '';
$course = $input['course'] ?? '';
$dob = $input['dob'] ?? '';
$gender = $input['gender'] ?? '';
$contact = $input['contact'] ?? '';
$email = $input['email'] ?? '';
$address = $input['address'] ?? '';
$skills = $input['skills'] ?? '';
$hobbies = $input['hobbies'] ?? '';
$achievements = $input['achievements'] ?? '';
$motto = $input['motto'] ?? '';
$img = $input['img'] ?? '';
$reason = $input['reason'] ?? '';
$career_json = json_encode($input['careerInterests'] ?? []);

$education = $input['education'] ?? [];
$elem = $education['elementary'] ?? '';
$junior = $education['junior'] ?? '';
$senior = $education['senior'] ?? '';
$college = $education['college'] ?? '';

$sql = "UPDATE students SET 
    name=?, 
    age=?, 
    year=?, 
    course=?, 
    dob=?, 
    gender=?, 
    contact=?, 
    email=?, 
    address=?, 
    skills=?, 
    hobbies=?, 
    achievements=?, 
    motto=?, 
    img=?, 
    education_elementary=?, 
    education_junior=?, 
    education_senior=?, 
    education_college=?, 
    reason=?, 
    career_interests=?
    WHERE student_number=?";

$stmt = $conn->prepare($sql);
if (!$stmt) {
    echo json_encode(['success' => false, 'message' => 'Prepare failed: ' . $conn->error]);
    exit;
}

$stmt->bind_param(
    "sisssssssssssssssssss",
    $name,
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
    $career_json,
    $student_number
);

if ($stmt->execute()) {
    if ($stmt->affected_rows > 0) {
        echo json_encode(['success' => true, 'message' => '✅ Student updated successfully!']);
    } else {
        echo json_encode(['success' => false, 'message' => 'No changes made or student not found.']);
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Execution failed: ' . $stmt->error]);
}

$stmt->close();
$conn->close();
?>

