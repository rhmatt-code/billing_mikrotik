<?php
error_reporting(E_ALL);
ini_set('display_errors',1);

require_once __DIR__.'/../vendor/autoload.php';
require_once __DIR__.'/../config/db.php';
require_once __DIR__.'/../config/mikrotik.php';

use RouterOS\Client;
use RouterOS\Config;
use RouterOS\Query;

function randomString($length) {
        $characters = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        $shuffled = str_shuffle($characters);
        return substr($shuffled, 0, $length);
    };

// === INPUT ===
$profile = $_POST['profile'];
$jumlah  = (int)$_POST['jumlah'];
$data = [];

// === GENERATE BULK VOUCHER ===
for($i=0;$i<$jumlah;$i++){
    

    $randomString = randomString(5);
    $username = $randomString;

    $query = new Query('/ip/hotspot/user/add');
    $query->equal('name',$username);
    $query->equal('password',$username);
    $query->equal('profile',$profile);

    $client->query($query)->read();

    mysqli_query($conn,"INSERT INTO vouchers(username,password,profile)
        VALUES('$username','$username','$profile')");

    $id = mysqli_insert_id($conn);
    $data[] = ["id"=>$id,"u"=>$username,"p"=>$username];
}

echo json_encode($data);

