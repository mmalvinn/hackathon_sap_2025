<?php
$input = $_POST['input'];

if(!empty($input)){
    $host = "localhost";
    $dbUsername = "root";
    $dbPassword = "";
    $dbname = "hackathon_db";

    $conn = new mysqli($host, $dbUsername,$dbPassword,$dbname);

    if (mysqli_connect_error()){
        die('Connect Error('. mysqli_connect_errno().')'. mysqli_connect_error());
    } 
    else {
        $date = date("Y-m-d H:i:s");
        $INSERT = "INSERT INTO tb_byteme (input, date) VALUES (?, ?)";
        $stmt = $conn->prepare($INSERT);
        $stmt->bind_param("ss", $input, $date);
        $stmt->execute();
        echo "New record inserted successfully";
    }
}
else {
   echo "Please enter an instruction" ;
   die();
}
?>