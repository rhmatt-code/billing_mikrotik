import { Injectable } from '@angular/core';
import { Hotspot } from '../mikrotik-service';

@Injectable({
  providedIn: 'root'
})



export class DemoDataService {

  private hotspotProfiles: any[] = [
  {
    name: '1Mbps',
    rate_limit: '1M/1M',
    shared_users: '1'
  },
  {
    name: '2Mbps',
    rate_limit: '2M/2M',
    shared_users: '2'
  }
];

private pppoeProfiles: any[] = [
  {
    name: '10Mbps',
    rate: '10M/10M'
  },
  {
    name: '20Mbps',
    rate: '20M/20M'
  }
];

private hotspotUsers: any[] = [
  {
    name: 'VC-DEMO1',
    password: '12345',
    profile: '1Mbps',
    status: 'active'
  }
];

  getResource() {
    return {
      success: true,
      data: {
        uptime: "5d 12:44:10",
        model: "RB750Gr3 (DEMO)",
        version: "6.49.10",
        cpu: "18",
        ram: "45",
        disk: "40"
      }
    };
  }

  getIdentity() {
    return {
      success: true,
      data: {
        identity: "MikroTik-DEMO"
      }
    };
  }

  getLogs() {
    return {
      success: true,
      logs: [
        {
          time: "2026-04-23 10:10:00",
          message: "system started (demo mode)",
          topics: "system"
        },
        {
          time: "2026-04-23 10:12:10",
          message: "demo user connected",
          topics: "hotspot"
        }
      ]
    };
  }

 getHotspotUsers() {
  return {
    success: true,
    data: [
      {
        name: "VC-DEMO1",
        password: "VC-DEMO1",
        profile: "1Mbps",
        status: "active"
      },
      {
        name: "VC-DEMO2",
        password: "VC-DEMO2",
        profile: "2Mbps",
        status: "offline"
      }
    ] as Hotspot[]
  };
}


getPppoeProfile() {
  return {
    success: true,
    data: [
      {
        name: "10Mbps",
        profile: "10Mbps",
        service: "pppoe",
        comment: "Demo profile 10M",
        status: "active" as const,
        password: "-"
      },
      {
        name: "5Mbps",
        profile: "5Mbps",
        service: "pppoe",
        comment: "Demo profile 5M",
        status: "active" as const,
        password: "-"
      }
    ]
  };
}
getPppoeSecrets() {
  return {
    success: true,
    data: [
      {
        name: "user01",
        password: "user01",
        profile: "10Mbps",
        status: "active" as const
      },
      {
        name: "user02",
        password: "user02",
        profile: "5Mbps",
        status: "offline" as const
      },
      {
        name: "user03",
        password: "user03",
        profile: "2Mbps",
        status: "active" as const
      }
    ]
  };
}

getHotspotProfiles() {
  return {
    success: true,
    data: [
      {
        name: '1Mbps',
        rate_limit: '1M/1M',
        shared_users: '1'
      },
      {
        name: '2Mbps',
        rate_limit: '2M/2M',
        shared_users: '2'
      }
    ]
  };
}

addPppoeProfile(data: { name: string; rate: number }) {

  this.pppoeProfiles.push({
    name: data.name,
    rate: `${data.rate}M/${data.rate}M`
  });

  return {
    success: true,
    message: 'PPPoE Profile berhasil ditambahkan'
  };
}

addHotspotProfile(data: {
  name: string;
  duration: string;
  rate: string;
}) {

  this.hotspotProfiles.push({
    name: data.name,
    rate_limit: data.rate,
    duration: data.duration,
    shared_users: '1'
  });

  return {
    success: true,
    message: 'Hotspot Profile berhasil dibuat'
  };
}

generateHotspotVouchers(data: {
  total: number;
  profile: string;
}) {

  const vouchers = [];

  for (let i = 0; i < data.total; i++) {

    const code =
      'VC-' +
      Math.random().toString(36).substring(2, 7).toUpperCase();

    const voucher = {
      name: code,
      password: code,
      profile: data.profile,
      status: 'offline'
    };

    this.hotspotUsers.push(voucher);

    vouchers.push(voucher);
  }

  return {
    success: true,
    data: vouchers
  };
}

addPppoeSecret(data: {
  username: string;
  password: string;
  profile: string;
}) {

  return {
    success: true,
    data: {
      name: data.username,
      password: data.password,
      profile: data.profile,
      status: 'offline'
    }
  };
}

}