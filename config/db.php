<?php 
    $conn = mysqli_connect("localhost", "root", "5432", "billing_mikrotik");
    if(!$conn){
        die("DB Error");
    }

?>