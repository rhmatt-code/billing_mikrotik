<?php require_once __DIR__."/components/layout.php" ?>
                <!-- Begin Page Content -->
                <div class="container-fluid">

                    <!-- Page Heading -->
                    
                    <div class="card shadow mb-4">
                        <div style="margin-bottom:10px">
                        <select id="filterStatus">
                            <option value="">Semua</option>
                            <option value="TERPAKAI">Terpakai</option>
                            <option value="BELUM TERPAKAI">Belum Terpakai</option>
                        </select>

                        <input type="text" id="searchUser" placeholder="Cari username...">
                        </div>

                        <div class="card-body">
                            <div class="table-responsive">
                                <table class="table table-bordered" id="dataTable" width="100%" cellspacing="0">
                                    <thead>
                                        <tr>
                                            <th>User</th>
                                            <th>Profile</th>
                                            <th>Status</th>
                                            <th>IP</th>
                                            <th>Uptime</th>
                                        </tr>
                                    </thead>
                                    <tbody id="tblHotspot"></tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                </div>
                <!-- /.container-fluid -->

            </div>
            <!-- End of Main Content -->

           

        </div>
        <!-- End of Content Wrapper -->

    </div>
    <!-- End of Page Wrapper -->

    <!-- Scroll to Top Button-->
    <a class="scroll-to-top rounded" href="#page-top">
        <i class="fas fa-angle-up"></i>
    </a>

    
<script>
let hotspotData=[];

async function loadHotspot(){
  hotspotData = await fetch("../api/hotspot_status.php").then(r=>r.json());
  renderTable();
}

function renderTable(){
  let f = document.getElementById('filterStatus').value;
  let s = document.getElementById('searchUser').value.toLowerCase();

  let html="";
  hotspotData.forEach(d=>{
    if(f && d.status!=f) return;
    if(s && !d.user.toLowerCase().includes(s)) return;

    html+=`<tr>
      <td>${d.user}</td>
      <td>${d.profile}</td>
      <td>${d.status=="<span class='bg-gradient-succes'>TERPAKAI</span>"?"":"<span class='text-danger'>Belum Terpakai</span>"} ${d.status}</td>
      <td>${d.ip||'-'}</td>
      <td>${d.uptime||'-'}</td>
    </tr>`;
  });
  document.getElementById("tblHotspot").innerHTML=html;
}

document.getElementById('filterStatus').onchange = renderTable;
document.getElementById('searchUser').onkeyup   = renderTable;

loadHotspot();
setInterval(loadHotspot,5000);
</script>


</body>

</html>