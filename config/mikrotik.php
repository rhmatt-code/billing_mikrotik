<?php
require_once __DIR__.'/../vendor/autoload.php';

use RouterOS\Client;
use RouterOS\Query;
use RouterOS\Config;

$API = new Client(new Config([
 'host'=>'192.168.4.1',
 'user'=>'admin',
 'pass'=>'',
 'port'=>8728
]));

