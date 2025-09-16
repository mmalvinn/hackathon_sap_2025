
<?php
$host = "localhost";
$dbUsername = "root";
$dbPassword = "";
$dbname1 = "hackathon_db";

$conn1 = new mysqli($host, $dbUsername, $dbPassword, $dbname1);
if ($conn1->connect_error) {
    die('Connect Error('. $conn1->connect_errno .')'. $conn1->connect_error);
}

$sql1 = "SELECT input, `date` FROM tb_byteme ORDER BY date ASC";
$result1 = $conn1->query($sql1);
$inputs = array();
if ($result1->num_rows > 0) {
    while($row = $result1->fetch_assoc()) {
        $inputs[] = $row;
    }
}

$conn1->close();
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Chatroom</title>
  <link rel="stylesheet" href="chatroom.css">
</head>
<body>
  <div id="chatroom">
    <?php
    $used_outputs = array();
    foreach ($inputs as $input) {
        echo '<div class="message input"><span class="msg">' . htmlspecialchars($input['input']) . '</span><span class="date">' . htmlspecialchars($input['date']) . '</span></div>';
        foreach ($outputs as $key => $output) {
            if (!in_array($key, $used_outputs) && strtotime($output['date_output']) > strtotime($input['date'])) {
                echo '<div class="message output"><span class="msg">' . htmlspecialchars($output['text_output']) . '</span><span class="date">' . htmlspecialchars($output['date_output']) . '</span></div>';
                $used_outputs[] = $key;
                break;
            }
        }
    }
    ?>
  </div>
</body>
</html>
