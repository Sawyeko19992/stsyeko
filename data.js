// Swe Htoo Su (STS) - Default Data Model and Storage Manager

const STORAGE_KEY = "STS_ERP_DATA_V1";

const defaultData = {
  company: {
    nameMy: "ဆွေထူးဆု လယ်ယာသုံးစက်ပစ္စည်းထုတ်လုပ်ခြင်းလုပ်ငန်း",
    nameEn: "Swe Htoo Su Agricultural Machinery Manufacturing Enterprise",
    regNo: "STS-MFG-2018/8892",
    tagline: "တောင်သူဦးကြီးများ အားကိုးရသော အရည်အသွေးမြင့် မြန်မာ့လယ်ယာသုံးစက်ပစ္စည်းများ",
    address: "အမှတ် (၄၅)၊ စက်မှုဇုန် (၂)၊ မန္တလေး-ရန်ကုန်လမ်းမကြီး၊ ပဲခူးမြို့နယ်၊ ပဲခူးတိုင်းဒေသကြီး။",
    phone: "09-450012345, 09-790067890",
    email: "contact@swehtoosu-machinery.com",
    website: "www.swehtoosu-machinery.com",
    currency: "ကျပ် (MMK)",
    taxRate: 0
  },

  bankAccounts: [
    { id: "ACC-01", name: "ငွေသားလက်ကျန် (Cash in Hand)", type: "Cash", balance: 18500000, accNo: "CASH-VAULT-01" },
    { id: "ACC-02", name: "KBZ Bank (Current A/C)", type: "Bank", balance: 64200000, accNo: "034-101-098273" },
    { id: "ACC-03", name: "KBZPay (Business Wallet)", type: "Mobile Wallet", balance: 8900000, accNo: "09450012345" },
    { id: "ACC-04", name: "AYA Bank (Saving A/C)", type: "Bank", balance: 35000000, accNo: "200-887-112903" },
    { id: "ACC-05", name: "CB Bank (Business A/C)", type: "Bank", balance: 22400000, accNo: "001-554-332110" }
  ],

  rawMaterials: [
    { id: "RM-101", code: "STL-PLT-01", name: "သံပြား (Mild Steel Plate 4mm)", unit: "ချပ် (Sheets)", currentStock: 45, unitCost: 185000, reorderLevel: 15, category: "Steel" },
    { id: "RM-102", code: "STL-ANG-02", name: "ထောင့်သံ (Angle Bar 50x50x5mm)", unit: "ချောင်း (Bars)", currentStock: 120, unitCost: 48000, reorderLevel: 30, category: "Steel" },
    { id: "RM-103", code: "ENG-16HP-03", name: "ဒီဇယ်အင်ဂျင် 16HP (Diesel Engine)", unit: "လုံး (Units)", currentStock: 14, unitCost: 1450000, reorderLevel: 8, category: "Engine" },
    { id: "RM-104", code: "ENG-22HP-04", name: "ဒီဇယ်အင်ဂျင် 22HP (Diesel Engine)", unit: "လုံး (Units)", currentStock: 6, unitCost: 2350000, reorderLevel: 5, category: "Engine" },
    { id: "RM-105", code: "GBX-HD-05", name: "ဂီယာဘောက်စ် အကြီး (Heavy Duty Gearbox)", unit: "စုံ (Sets)", currentStock: 18, unitCost: 850000, reorderLevel: 10, category: "Transmission" },
    { id: "RM-106", code: "BLD-HRV-06", name: "ရိတ်သိမ်းစက် ဓားသွားတန်း (Cutter Blade Set)", unit: "စုံ (Sets)", currentStock: 25, unitCost: 320000, reorderLevel: 12, category: "Spare Parts" },
    { id: "RM-107", code: "BRG-6205-07", name: "ဘောဗားစုံ (High-Load Bearing Set)", unit: "စုံ (Sets)", currentStock: 80, unitCost: 65000, reorderLevel: 25, category: "Hardware" },
    { id: "RM-108", code: "PNT-IND-08", name: "စက်မှုသုံး အရည်အသွေးမြင့် ဆေးသုတ်ပစ္စည်း", unit: "ပုံး (Gallons)", currentStock: 35, unitCost: 95000, reorderLevel: 10, category: "Finishing" },
    { id: "RM-109", code: "TRK-RUB-09", name: "ရိတ်သိမ်းစက် ဘီးရာဘာကြိုး (Rubber Tracks)", unit: "စုံ (Pairs)", currentStock: 4, unitCost: 1250000, reorderLevel: 6, category: "Transmission" }
  ],

  machineModels: [
    {
      id: "MOD-01",
      code: "STS-950",
      name: "STS-950 လက်တွန်းထွန်စက် (Power Tiller 16HP)",
      category: "Tillage Equipment",
      suggestedPrice: 4200000,
      stockCount: 8,
      desc: "၁၆ မြင်းကောင်ရေ ဒီဇယ်အင်ဂျင်တပ်ဆင်ထားပြီး လယ်ယာမြေထွန်ယက်ပြုပြင်ရန် အထူးသင့်လျော်သော စက်။",
      defaultBom: [
        { rawMaterialId: "RM-101", qty: 2 },
        { rawMaterialId: "RM-102", qty: 4 },
        { rawMaterialId: "RM-103", qty: 1 },
        { rawMaterialId: "RM-105", qty: 1 },
        { rawMaterialId: "RM-107", qty: 2 },
        { rawMaterialId: "RM-108", qty: 1 }
      ],
      laborCostPerUnit: 350000,
      overheadCostPerUnit: 150000
    },
    {
      id: "MOD-02",
      code: "STS-720",
      name: "STS-720 စပါးရိတ်သိမ်းခြွေလှေ့စက် (Mini Combine Harvester)",
      category: "Harvesting Equipment",
      suggestedPrice: 18500000,
      stockCount: 3,
      desc: "စပါးရိတ်၊ ခြွေ၊ သန့်စင် တစ်ပါတည်းပြုလုပ်နိုင်သော အဆင့်မြင့် ရိတ်သိမ်းခြွေလှေ့စက်ကြီး။",
      defaultBom: [
        { rawMaterialId: "RM-101", qty: 6 },
        { rawMaterialId: "RM-102", qty: 10 },
        { rawMaterialId: "RM-104", qty: 1 },
        { rawMaterialId: "RM-105", qty: 2 },
        { rawMaterialId: "RM-106", qty: 1 },
        { rawMaterialId: "RM-107", qty: 6 },
        { rawMaterialId: "RM-108", qty: 4 },
        { rawMaterialId: "RM-109", qty: 1 }
      ],
      laborCostPerUnit: 1400000,
      overheadCostPerUnit: 600000
    },
    {
      id: "MOD-03",
      code: "STS-480",
      name: "STS-480 အစေ့ချစက် (Precision Seeder 4-Row)",
      category: "Planting Equipment",
      suggestedPrice: 2800000,
      stockCount: 5,
      desc: "စပါး၊ ပြောင်း၊ ပဲ မျိုးစေ့များကို တန်းစီစနစ်တကျ အစေ့ချနိုင်သော ၄ တန်းစိုက် စက်ကိရိယာ။",
      defaultBom: [
        { rawMaterialId: "RM-101", qty: 1 },
        { rawMaterialId: "RM-102", qty: 3 },
        { rawMaterialId: "RM-107", qty: 2 },
        { rawMaterialId: "RM-108", qty: 1 }
      ],
      laborCostPerUnit: 250000,
      overheadCostPerUnit: 100000
    },
    {
      id: "MOD-04",
      code: "STS-350",
      name: "STS-350 သီးနှံခြွေလှေ့စက် (Multi-Crop Thresher)",
      category: "Post-Harvest Equipment",
      suggestedPrice: 3600000,
      stockCount: 6,
      desc: "စပါး၊ ပြောင်း၊ ပဲမျိုးစုံ လျင်မြန်စွာ ခြွေလှေ့သန့်စင်ပေးနိုင်သော သီးနှံခြွေလှေ့စက်။",
      defaultBom: [
        { rawMaterialId: "RM-101", qty: 2 },
        { rawMaterialId: "RM-102", qty: 4 },
        { rawMaterialId: "RM-103", qty: 1 },
        { rawMaterialId: "RM-107", qty: 3 },
        { rawMaterialId: "RM-108", qty: 1 }
      ],
      laborCostPerUnit: 300000,
      overheadCostPerUnit: 120000
    }
  ],

  productionBatches: [
    {
      id: "BAT-2026-01",
      modelId: "MOD-01",
      modelName: "STS-950 လက်တွန်းထွန်စက် (Power Tiller 16HP)",
      quantity: 5,
      startDate: "2026-08-01",
      endDate: "2026-08-15",
      status: "Completed",
      materialCost: 15335000, // 3,067,000 * 5
      laborCost: 1750000,     // 350,000 * 5
      overheadCost: 750000,   // 150,000 * 5
      totalCost: 17835000,
      unitCost: 3567000,
      suggestedUnitPrice: 4200000,
      notes: "မိုးရာသီ စိုက်ပျိုးရေးအတွက် ပထမအသုတ် ၅ စီး ထုတ်လုပ်ပြီးစီး။ စစ်ဆေးမှုအောင်မြင်။"
    },
    {
      id: "BAT-2026-02",
      modelId: "MOD-02",
      modelName: "STS-720 စပါးရိတ်သိမ်းခြွေလှေ့စက် (Mini Combine Harvester)",
      quantity: 2,
      startDate: "2026-08-10",
      endDate: "2026-08-28",
      status: "In Progress",
      materialCost: 24880000,
      laborCost: 2800000,
      overheadCost: 1200000,
      totalCost: 28880000,
      unitCost: 14440000,
      suggestedUnitPrice: 18500000,
      notes: "ပဲခူးနှင့် ဧရာဝတီတောင်သူများ အကြိုမှာယူထားသော ရိတ်သိမ်းစက် ၂ စီး တပ်ဆင်ဆဲအဆင့်။"
    },
    {
      id: "BAT-2026-03",
      modelId: "MOD-03",
      modelName: "STS-480 အစေ့ချစက် (Precision Seeder 4-Row)",
      quantity: 4,
      startDate: "2026-08-16",
      endDate: "2026-08-25",
      status: "In Progress",
      materialCost: 2236000,
      laborCost: 1000000,
      overheadCost: 400000,
      totalCost: 3636000,
      unitCost: 909000,
      suggestedUnitPrice: 2800000,
      notes: "စက်မှုလယ်ယာစိုက်ပျိုးရေး သရုပ်ပြပွဲအတွက် အထူးဒီဇိုင်း ၄ စီး ထုတ်လုပ်နေဆဲ။"
    }
  ],

  customers: [
    {
      id: "CUST-01",
      name: "ဦးကျော်ဝင်း (ရွှေလယ်ယာ စိုက်ပျိုးရေး)",
      phone: "09-420011223",
      address: "သပြေကုန်းကျေးရွာ၊ သာယာဝတီမြို့နယ်၊ ပဲခူးတိုင်းဒေသကြီး",
      totalPurchases: 22700000,
      totalPaid: 16700000,
      outstandingDebt: 6000000,
      status: "Active"
    },
    {
      id: "CUST-02",
      name: "ဒေါ်ခင်မာလာ (အောင်သပြေ စက်ပစ္စည်းအရောင်းဆိုင်)",
      phone: "09-250088776",
      address: "ဘိုကလေးလမ်းမကြီး၊ ဖျာပုံမြို့၊ ဧရာဝတီတိုင်းဒေသကြီး",
      totalPurchases: 37000000,
      totalPaid: 37000000,
      outstandingDebt: 0,
      status: "Active"
    },
    {
      id: "CUST-03",
      name: "ဦးဘိုစိန် (တောင်သူကြီးများ သမဝါယမအသင်း)",
      phone: "09-778899112",
      address: "ကျောက်ဆည်မြို့နယ်၊ မန္တလေးတိုင်းဒေသကြီး",
      totalPurchases: 18500000,
      totalPaid: 12500000,
      outstandingDebt: 6000000,
      status: "Active"
    },
    {
      id: "CUST-04",
      name: "ကိုအောင်ကျော်သူ (မြန်မာ့လယ်ယာ စက်မှု)",
      phone: "09-970033445",
      address: "ပျဉ်းမနား၊ နေပြည်တော်",
      totalPurchases: 8400000,
      totalPaid: 8400000,
      outstandingDebt: 0,
      status: "Active"
    }
  ],

  salesInvoices: [
    {
      id: "INV-2026-081",
      invoiceNo: "STS-INV-081",
      date: "2026-08-05",
      customerId: "CUST-01",
      customerName: "ဦးကျော်ဝင်း (ရွှေလယ်ယာ စိုက်ပျိုးရေး)",
      customerPhone: "09-420011223",
      customerAddress: "သာယာဝတီမြို့နယ်၊ ပဲခူးတိုင်း",
      items: [
        { modelId: "MOD-01", modelName: "STS-950 လက်တွန်းထွန်စက် (Power Tiller 16HP)", qty: 1, unitPrice: 4200000, total: 4200000 },
        { modelId: "MOD-02", modelName: "STS-720 စပါးရိတ်သိမ်းခြွေလှေ့စက်", qty: 1, unitPrice: 18500000, total: 18500000 }
      ],
      subtotal: 22700000,
      discount: 0,
      grandTotal: 22700000,
      paidAmount: 16700000,
      dueAmount: 6000000,
      paymentType: "Installment",
      paymentAccountId: "ACC-02",
      accountName: "KBZ Bank (Current A/C)",
      dueDate: "2026-09-30",
      status: "Partial",
      notes: "စပါးရိတ်သိမ်းချိန် စက်တင်ဘာလကုန်တွင် အကြွေး ၆၀ သိန်း အကျေပေးသွင်းမည်။"
    },
    {
      id: "INV-2026-082",
      invoiceNo: "STS-INV-082",
      date: "2026-08-12",
      customerId: "CUST-02",
      customerName: "ဒေါ်ခင်မာလာ (အောင်သပြေ စက်ပစ္စည်းအရောင်းဆိုင်)",
      customerPhone: "09-250088776",
      customerAddress: "ဖျာပုံမြို့၊ ဧရာဝတီတိုင်း",
      items: [
        { modelId: "MOD-02", modelName: "STS-720 စပါးရိတ်သိမ်းခြွေလှေ့စက်", qty: 2, unitPrice: 18500000, total: 37000000 }
      ],
      subtotal: 37000000,
      discount: 0,
      grandTotal: 37000000,
      paidAmount: 37000000,
      dueAmount: 0,
      paymentType: "Cash",
      paymentAccountId: "ACC-02",
      accountName: "KBZ Bank (Current A/C)",
      dueDate: "2026-08-12",
      status: "Paid",
      notes: "အရောင်းကိုယ်စားလှယ်အတွက် လက်ငင်းငွေလွှဲပေးချေပြီး စက်ပို့ဆောင်ပြီးစီး။"
    },
    {
      id: "INV-2026-083",
      invoiceNo: "STS-INV-083",
      date: "2026-08-15",
      customerId: "CUST-04",
      customerName: "ကိုအောင်ကျော်သူ (မြန်မာ့လယ်ယာ စက်မှု)",
      customerPhone: "09-970033445",
      customerAddress: "ပျဉ်းမနား၊ နေပြည်တော်",
      items: [
        { modelId: "MOD-01", modelName: "STS-950 လက်တွန်းထွန်စက် (Power Tiller 16HP)", qty: 2, unitPrice: 4200000, total: 8400000 }
      ],
      subtotal: 8400000,
      discount: 0,
      grandTotal: 8400000,
      paidAmount: 8400000,
      dueAmount: 0,
      paymentType: "Cash",
      paymentAccountId: "ACC-03",
      accountName: "KBZPay (Business Wallet)",
      dueDate: "2026-08-15",
      status: "Paid",
      notes: "KPay ဖြင့် အပြည့်အဝပေးချေပြီး ဘောက်ချာဖွင့်ပေးခဲ့သည်။"
    }
  ],

  transactions: [
    {
      id: "TX-1001",
      date: "2026-08-01",
      type: "Expense",
      category: "Raw Material Purchase",
      categoryMy: "ကုန်ကြမ်း သံထည်ဝယ်ယူမှု",
      description: "သံပြား ၄ မမ (အချပ် ၃၀) နှင့် ထောင့်သံ ဝယ်ယူစရိတ်",
      accountId: "ACC-02",
      accountName: "KBZ Bank (Current A/C)",
      amount: 6990000,
      reference: "PO-RAW-0801"
    },
    {
      id: "TX-1002",
      date: "2026-08-03",
      type: "Expense",
      category: "Engine & Machinery Parts",
      categoryMy: "ဒီဇယ်အင်ဂျင် ဝယ်ယူမှုစရိတ်",
      description: "16HP ဒီဇယ်အင်ဂျင် (၅ လုံး) ဝယ်ယူစရိတ်",
      accountId: "ACC-02",
      accountName: "KBZ Bank (Current A/C)",
      amount: 7250000,
      reference: "PO-ENG-0803"
    },
    {
      id: "TX-1003",
      date: "2026-08-05",
      type: "Income",
      category: "Machinery Sales",
      categoryMy: "စက်ပစ္စည်း ရောင်းရငွေ",
      description: "STS-INV-081 ဘောက်ချာ ဦးကျော်ဝင်း ထံမှ ပထမအရစ် ပေးသွင်းငွေ",
      accountId: "ACC-02",
      accountName: "KBZ Bank (Current A/C)",
      amount: 16700000,
      reference: "STS-INV-081"
    },
    {
      id: "TX-1004",
      date: "2026-08-07",
      type: "Expense",
      category: "Factory Utilities",
      categoryMy: "စက်ရုံ လျှပ်စစ်နှင့် လောင်စာဆီစရိတ်",
      description: "သြဂုတ်လ စက်ရုံသုံး လျှပ်စစ်မီတာခနှင့် ဒီဇယ်ဆီဖိုး",
      accountId: "ACC-01",
      accountName: "ငွေသားလက်ကျန် (Cash in Hand)",
      amount: 1850000,
      reference: "BILL-ELEC-08"
    },
    {
      id: "TX-1005",
      date: "2026-08-10",
      type: "Expense",
      category: "Factory Labor & Wages",
      categoryMy: "စက်ရုံ ဝရိန်နှင့် ပန်းပဲလုပ်သားများ အပတ်စဉ်လုပ်ခ",
      description: "အသုတ်အမှတ် BAT-2026-01 ထုတ်လုပ်မှုအတွက် ဝရိန်ဆရာများ လုပ်ခ",
      accountId: "ACC-01",
      accountName: "ငွေသားလက်ကျန် (Cash in Hand)",
      amount: 1750000,
      reference: "WAGE-BAT-01"
    },
    {
      id: "TX-1006",
      date: "2026-08-12",
      type: "Income",
      category: "Machinery Sales",
      categoryMy: "စက်ပစ္စည်း ရောင်းရငွေ",
      description: "STS-INV-082 ဘောက်ချာ ဒေါ်ခင်မာလာ (ဖျာပုံ) ရိတ်သိမ်းစက် ၂ စီး လက်ငင်းငွေချေ",
      accountId: "ACC-02",
      accountName: "KBZ Bank (Current A/C)",
      amount: 37000000,
      reference: "STS-INV-082"
    },
    {
      id: "TX-1007",
      date: "2026-08-15",
      type: "Income",
      category: "Machinery Sales",
      categoryMy: "စက်ပစ္စည်း ရောင်းရငွေ",
      description: "STS-INV-083 ဘောက်ချာ ကိုအောင်ကျော်သူ လက်တွန်းထွန်စက် ၂ စီး KPay ရငွေ",
      accountId: "ACC-03",
      accountName: "KBZPay (Business Wallet)",
      amount: 8400000,
      reference: "STS-INV-083"
    },
    {
      id: "TX-1008",
      date: "2026-08-16",
      type: "Expense",
      category: "Factory Maintenance",
      categoryMy: "စက်ရုံသုံး စက်ယန္တရားများ ပြုပြင်ထိန်းသိမ်းစရိတ်",
      description: "CNC ဖြတ်စက်နှင့် လေဖိစက် ဆီလဲခြင်း၊ ဝန်ဆောင်မှုပေးခြင်း",
      accountId: "ACC-01",
      accountName: "ငွေသားလက်ကျန် (Cash in Hand)",
      amount: 680000,
      reference: "MAINT-0816"
    }
  ],

  employees: [
    { id: "EMP-01", name: "ဦးစောရဲကိုဦး", role: "စက်ရုံမှူး (Factory Manager)", phone: "09-451122334", baseSalary: 1200000, allowances: 200000, deductions: 0, status: "Active" },
    { id: "EMP-02", name: "စောမျိုးချစ်အောင်", role: "အကြီးတန်း ဝရိန်နှင့် သံထည်ပညာရှင် (Chief Welder)", phone: "09-781199223", baseSalary: 850000, allowances: 150000, deductions: 0, status: "Active" },
    { id: "EMP-03", name: "ကိုကျော်စွာ", role: "စက်ဆင်နှင့် အင်ဂျင်ကျွမ်းကျင် (Mechanical Assembler)", phone: "09-261177889", baseSalary: 800000, allowances: 100000, deductions: 0, status: "Active" },
    { id: "EMP-04", name: "ဒေါ်နန်းမြင့်မိုရ်ဝင်း", role: "ဘဏ္ဍာရေးနှင့် စာရင်းကိုင် (Finance Officer)", phone: "09-961133445", baseSalary: 750000, allowances: 80000, deductions: 0, status: "Active" },
    { id: "EMP-05", name: "ဦးစောဝင်းလှိုင်", role: "ဆေးသုတ်နှင့် အရည်အသွေးစစ် (Finishing & QC)", phone: "09-441155667", baseSalary: 650000, allowances: 80000, deductions: 0, status: "Active" }
  ],

  users: [
    {
      id: "USR-01",
      username: "admin",
      password: "admin123", // In a client-side ERP demo, hashed/stored in LocalStorage
      fullName: "ဦးစောရဲကိုဦး",
      role: "admin",
      roleTitle: "စက်ရုံမှူး / Factory Admin",
      phone: "09-451122334",
      avatar: "fa-user-shield",
      createdAt: "2026-01-01"
    },
    {
      id: "USR-02",
      username: "accountant",
      password: "sts123",
      fullName: "ဒေါ်နန်းမြင့်မိုရ်ဝင်း",
      role: "accountant",
      roleTitle: "ဘဏ္ဍာရေးနှင့် စာရင်းကိုင်",
      phone: "09-961133445",
      avatar: "fa-calculator",
      createdAt: "2026-01-05"
    },
    {
      id: "USR-03",
      username: "supervisor",
      password: "sts123",
      fullName: "စောမျိုးချစ်အောင်",
      role: "supervisor",
      roleTitle: "စက်ရုံကြီးကြပ်ရေးမှူး",
      phone: "09-781199223",
      avatar: "fa-helmet-safety",
      createdAt: "2026-01-10"
    },
    {
      id: "USR-04",
      username: "sales",
      password: "sts123",
      fullName: "ဦးစောဝင်းလှိုင်",
      role: "sales",
      roleTitle: "အရောင်းကိုယ်စားလှယ်",
      phone: "09-441155667",
      avatar: "fa-cart-shopping",
      createdAt: "2026-02-01"
    }
  ]
};

const AUTH_STORAGE_KEY = "STS_ERP_AUTH_USER_V1";

// Auth Manager Class
class AuthManager {
  static getCurrentUser() {
    try {
      const stored = localStorage.getItem(AUTH_STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.warn("Could not read auth user", e);
    }
    return null;
  }

  static setCurrentUser(user) {
    if (user) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    }
  }

  static login(username, password) {
    const data = STSStorage.get();
    if (!data.users) data.users = defaultData.users;

    const user = data.users.find(
      u => (u.username.toLowerCase() === username.trim().toLowerCase() || (u.phone && u.phone === username.trim())) &&
        u.password === password
    );

    if (user) {
      const sessionUser = {
        id: user.id,
        username: user.username,
        fullName: user.fullName,
        role: user.role,
        roleTitle: user.roleTitle,
        phone: user.phone,
        avatar: user.avatar || "fa-user"
      };
      this.setCurrentUser(sessionUser);
      return { success: true, user: sessionUser };
    }
    return { success: false, message: "invalidCredentials" };
  }

  static register(userData) {
    const data = STSStorage.get();
    if (!data.users) data.users = JSON.parse(JSON.stringify(defaultData.users));

    const usernameClean = userData.username.trim().toLowerCase();
    const existing = data.users.find(u => u.username.toLowerCase() === usernameClean);
    if (existing) {
      return { success: false, message: "userAlreadyExists" };
    }

    const roleTitles = {
      admin: "စက်ရုံမှူး / Factory Admin",
      accountant: "စာရင်းကိုင် / ဘဏ္ဍာရေး",
      supervisor: "စက်ရုံကြီးကြပ်ရေးမှူး",
      sales: "အရောင်းကိုယ်စားလှယ်"
    };

    const newUser = {
      id: "USR-" + (data.users.length + 1).toString().padStart(2, '0'),
      username: usernameClean,
      password: userData.password,
      fullName: userData.fullName.trim(),
      role: userData.role || "accountant",
      roleTitle: roleTitles[userData.role] || "ဝန်ထမ်း",
      phone: userData.phone || "",
      avatar: userData.role === 'admin' ? 'fa-user-shield' : (userData.role === 'accountant' ? 'fa-calculator' : 'fa-user'),
      createdAt: new Date().toISOString().slice(0, 10)
    };

    data.users.push(newUser);
    STSStorage.save(data);

    // Auto login
    const sessionUser = {
      id: newUser.id,
      username: newUser.username,
      fullName: newUser.fullName,
      role: newUser.role,
      roleTitle: newUser.roleTitle,
      phone: newUser.phone,
      avatar: newUser.avatar
    };
    this.setCurrentUser(sessionUser);
    return { success: true, user: sessionUser };
  }

  static logout() {
    this.setCurrentUser(null);
  }
}

// Data Storage Class
class STSStorage {
  static get() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (!parsed.users) parsed.users = defaultData.users;
        return parsed;
      }
    } catch (e) {
      console.warn("Could not read localStorage, using default data", e);
    }
    // save default
    this.save(defaultData);
    return JSON.parse(JSON.stringify(defaultData));
  }

  static save(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      return true;
    } catch (e) {
      console.error("Error saving data to localStorage", e);
      return false;
    }
  }

  static reset() {
    localStorage.removeItem(STORAGE_KEY);
    return this.get();
  }

  static exportJSON() {
    const data = this.get();
    const jsonStr = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `STS_SweHtooSu_ERP_Backup_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  static importJSON(jsonStr) {
    try {
      const parsed = JSON.parse(jsonStr);
      if (parsed.company && parsed.transactions && parsed.machineModels) {
        if (!parsed.users) parsed.users = defaultData.users;
        this.save(parsed);
        return true;
      }
      throw new Error("Invalid STS ERP data structure");
    } catch (e) {
      alert("Error importing data: " + e.message);
      return false;
    }
  }
}

