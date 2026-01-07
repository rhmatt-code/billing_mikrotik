<?php
require_once '../config/db.php';

$ids = $_GET['ids'];
$q = mysqli_query($conn,"SELECT * FROM vouchers WHERE id IN($ids)");
?>

<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>Print Voucher</title>
<style>
body {color: #000000; background-color: #FFFFFF; font-size: 14px; font-family:  'Helvetica', arial, sans-serif; margin: 0px;}table.voucher { display: inline-block; border: 2px solid black; margin: 2px;}@page{ size: auto; margin-left: 7mm; margin-right: 3mm; margin-top: 9mm; margin-bottom: 3mm;}@media print{ table { page-break-after:auto } tr { page-break-inside:avoid; page-break-after:auto } td { page-break-inside:avoid; page-break-after:auto } thead { display:table-header-group } tfoot { display:table-footer-group }}#num { float:right; display:inline-block;}.qrc { width:30px; height:30px; margin-top:1px;}
</style>
</head>

<body onload="window.print()">
  
<?php while($v=mysqli_fetch_assoc($q)){ ?>
  <table class="voucher" style=" width: 157px;"><tbody><tr><td style="text-align: center; font-size: 14px; font-weight:bold; border-bottom: 1px black solid;"><img src="img/logo.png" alt="logo" style="height:40px;border:0;"></td></tr><tr><td><table style=" text-align: center; width: 150px; font-size: 12px;"><tbody><tr></tr><tr><td colspan="2" style="font-weight:bold; font-size:14px"><u><?= $v['profile']?><u></u></u></td></tr><tr><td></td><td><table style="width:100%;"><tbody><tr><td font-size:="" 12px;="">Kode Voucher</td></tr><tr><td style="width:100%; border: 1px solid black; font-weight:bold; font-size:16px;"><?= $v['username']?></td></tr><tr></tr><tr><td colspan="2" style="border-top: 1px solid black;font-weight:bold; font-size:16px">   </td></tr><tr><td colspan="2" style="font-weight:bold; font-size:12px">Login: http://jnr.spot</td></tr></tbody></table></td></tr></tbody></table></td></tr></tbody></table><?php } ?>
</body>
</html>
