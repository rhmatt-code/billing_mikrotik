<?php require_once __DIR__."/components/layout.php" ?>

<!-- Begin Page Content -->
                <div class="container-fluid">
                    <!-- Page Heading -->
                    <h1 class="h3 mb-1 text-gray-800">Tambah Akun Hotspot</h1>

                    <!-- Content Row -->
                    <div class="row">

                        <!-- Grow In Utility -->
                        <div class="col-lg-6">

                            <div class="card position-relative">
                                <div class="card-header py-3">
                                    <h6 class="m-0 font-weight-bold text-primary">Tambah Akun</h6>
                                </div>
                                <div class="card-body">
                                <form id="frm">
                
                                    <div class="form-group">
                                        <select class="form-control" name="profile" id="profile"> </select>
                                    </div>
                                    <div class="form-group">
                                        <input type="number" class="form-control" name="jumlah" value="10" min="1"
                                            placeholder="Jumlah Akun yang dibuat">
                                    </div>
                                    <button class="btn btn-primary btn-block">Buat Akun</button>
                                    <hr>
                                </form>
                                </div>
                            </div>

                        </div>

                        <!-- Fade In Utility -->
                        <div class="col-lg-6">

                            <div class="card position-relative">
                                <div class="card-header py-3">
                                    <h6 class="m-0 font-weight-bold text-primary">List Akun</h6>
                                </div>
                                <div class="card-body">
                                    <div id="list"></div>
                                    <button id="printAll" style="display:none">PRINT SEMUA</button>
                                </div>
                            </div>

                        </div>

                    </div>

                </div>
                

            </div>
<script>
async function loadProfile(){
 let r = await fetch("../api/list_profile.php");
 let j = await r.json();

 let opt="";
 j.forEach(p=>{
   opt+=`<option value="${p.name}">${p.name} | ${p['rate-limit'] || '-'}</option>`;
 });
 document.getElementById("profile").innerHTML = opt;
}
loadProfile();

let ids=[];

document.getElementById("frm").onsubmit=async(e)=>{
 e.preventDefault();
 let f=new FormData(e.target);
 let r=await fetch("../api/create_voucher.php",{method:"POST",body:f});
 let j=await r.json();

 ids=[];
 let html="";
 j.forEach(v=>{
   ids.push(v.id);
   html+=`USER:${v.u} PASS:${v.p}<br>`;
 });
 document.getElementById("list").innerHTML=html;

 let btn=document.getElementById("printAll");
 btn.style.display="block";
 btn.onclick=()=>window.open("print_all.php?ids="+ids.join(","),"_blank");
}
</script>
<body>
<html>
