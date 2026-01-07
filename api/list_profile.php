<?php
require_once __DIR__.'/../vendor/autoload.php';

use RouterOS\Client;
use RouterOS\Config;
use RouterOS\Query;

$client = new Client(new Config([
  'host'=>'192.168.4.1',
  'user'=>'admin',
  'pass'=>'',
  'port'=>8728,
  'timeout'=>3
]));

$q = new Query('/ip/hotspot/user/profile/print');
$profiles = $client->query($q)->read();

echo json_encode($profiles);
