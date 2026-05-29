<?php
require_once __DIR__.'/../config/mikrotik.php';
use RouterOS\Query;

$activeQ = new Query('/ip/hotspot/active/print');
$active = $API->query($activeQ)->read();

$usersQ = new Query('/ip/hotspot/user/print');
$users  = $API->query($usersQ)->read();

$online = [];
foreach($active as $a){
    $online[$a['user']] = $a;
}

$result = [];
foreach($users as $u){
    $username = $u['name'] ?? '-';
    $profile  = $u['profile'] ?? 'default';

    $status = isset($online[$u['name']]) ? 'TERPAKAI' : '';
    $result[] = [
        'user'    => $username,
        'profile' => $profile,
        'status'  => $status,
        'ip'      => $status=='TERPAKAI' ? $online[$u['name']]['address'] : '',
        'uptime'  => $status=='TERPAKAI' ? $online[$u['name']]['uptime'] : ''
    ];
}

echo json_encode($result);
