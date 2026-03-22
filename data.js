// ===================================================
//  INSURANCE DATA — แก้ไขข้อมูลประกันและ Affiliate Links ที่นี่
// ===================================================

const INSURANCE_DATA = {

  // ---- ประเภทประกัน ----
  categories: [
    { id: "auto",   label: "ประกันรถยนต์",  icon: "🚗", color: "#1a73e8" },
    { id: "health", label: "ประกันสุขภาพ",  icon: "🏥", color: "#e53935" },
    { id: "life",   label: "ประกันชีวิต",   icon: "🛡️", color: "#2e7d32" },
    { id: "travel", label: "ประกันการเดินทาง", icon: "✈️", color: "#f57c00" },
    { id: "home",   label: "ประกันบ้าน",   icon: "🏠", color: "#7b1fa2" },
    { id: "accident", label: "ประกันอุบัติเหตุ", icon: "⚡", color: "#00838f" }
  ],

  // ---- ข้อมูลประกันแต่ละแผน ----
  // แก้ไข affiliateLink เพื่อเปลี่ยน URL Affiliate ของคุณ
  plans: [

    // =================== ประกันรถยนต์ ===================
    {
      id: "auto-001",
      category: "auto",
      company: "เมืองไทยประกันภัย",
      companyLogo: "MTI",
      plan: "ชั้น 1",
      badge: "แนะนำ",
      badgeColor: "#1a73e8",
      pricePerYear: 15900,
      priceLabel: "เริ่มต้น 15,900 บาท/ปี",
      coverage: [
        { label: "ความเสียหายต่อรถ",     value: "คุ้มครองทุกกรณี" },
        { label: "ความรับผิดต่อบุคคลภายนอก", value: "ไม่จำกัด" },
        { label: "ค่ารักษาพยาบาล",       value: "500,000 บาท/ครั้ง" },
        { label: "รถยืมระหว่างซ่อม",     value: "มีบริการ" },
        { label: "ประกันตัวผู้ขับขี่",   value: "30,000 บาท" }
      ],
      highlights: ["ซ่อมอู่ในเครือ 5,000+ แห่ง", "เคลมได้ 24 ชม.", "ไม่ต้องมีใบขับขี่ก็เคลมได้"],
      rating: 4.5,
      reviews: 2341,
      affiliateLink: "https://your-affiliate-link.com/mti-auto-class1"
    },
    {
      id: "auto-002",
      category: "auto",
      company: "อลิอันซ์ อยุธยา",
      companyLogo: "AYD",
      plan: "ชั้น 1 พลัส",
      badge: "ยอดนิยม",
      badgeColor: "#e53935",
      pricePerYear: 18500,
      priceLabel: "เริ่มต้น 18,500 บาท/ปี",
      coverage: [
        { label: "ความเสียหายต่อรถ",     value: "คุ้มครองทุกกรณี" },
        { label: "ความรับผิดต่อบุคคลภายนอก", value: "ไม่จำกัด" },
        { label: "ค่ารักษาพยาบาล",       value: "1,000,000 บาท/ครั้ง" },
        { label: "รถยืมระหว่างซ่อม",     value: "มีบริการ" },
        { label: "ประกันตัวผู้ขับขี่",   value: "50,000 บาท" }
      ],
      highlights: ["คุ้มครองรถหาย", "บริการช่วยเหลือฉุกเฉิน 24 ชม.", "ซ่อมศูนย์ได้ทันที"],
      rating: 4.7,
      reviews: 1892,
      affiliateLink: "https://your-affiliate-link.com/allianz-auto-plus"
    },
    {
      id: "auto-003",
      category: "auto",
      company: "วิริยะประกันภัย",
      companyLogo: "VIR",
      plan: "ชั้น 2+",
      badge: "ประหยัด",
      badgeColor: "#2e7d32",
      pricePerYear: 7200,
      priceLabel: "เริ่มต้น 7,200 บาท/ปี",
      coverage: [
        { label: "ความเสียหายต่อรถ",     value: "เฉพาะชนกับยวดยาน" },
        { label: "ความรับผิดต่อบุคคลภายนอก", value: "10,000,000 บาท" },
        { label: "ค่ารักษาพยาบาล",       value: "300,000 บาท/ครั้ง" },
        { label: "รถยืมระหว่างซ่อม",     value: "ไม่มี" },
        { label: "ประกันตัวผู้ขับขี่",   value: "20,000 บาท" }
      ],
      highlights: ["ราคาประหยัด", "คุ้มครองคู่กรณี", "เบี้ยถูกที่สุด"],
      rating: 4.2,
      reviews: 3102,
      affiliateLink: "https://your-affiliate-link.com/viriya-auto-2plus"
    },

    // =================== ประกันสุขภาพ ===================
    {
      id: "health-001",
      category: "health",
      company: "อาคเนย์ประกันภัย",
      companyLogo: "SE",
      plan: "เฮลธ์ มาย แคร์ ซิลเวอร์",
      badge: "แนะนำ",
      badgeColor: "#1a73e8",
      pricePerYear: 8400,
      priceLabel: "เริ่มต้น 8,400 บาท/ปี",
      coverage: [
        { label: "ค่าห้อง/ค่าอาหาร",     value: "3,000 บาท/วัน" },
        { label: "ค่ารักษาพยาบาลรวม",    value: "2,000,000 บาท/ปี" },
        { label: "ค่าผ่าตัด",           value: "ตามจริง" },
        { label: "โรคก่อนทำประกัน",     value: "คุ้มครองหลัง 2 ปี" },
        { label: "เบิกตรง",             value: "โรงพยาบาลในเครือ" }
      ],
      highlights: ["ไม่ต้องตรวจสุขภาพ อายุ ≤ 40 ปี", "คุ้มครองทั่วโลก", "เบิกตรงได้ทันที"],
      rating: 4.6,
      reviews: 1547,
      affiliateLink: "https://your-affiliate-link.com/se-health-silver"
    },
    {
      id: "health-002",
      category: "health",
      company: "AXA ประกันภัย",
      companyLogo: "AXA",
      plan: "SmartCare Excellent",
      badge: "ครอบคลุมสูง",
      badgeColor: "#7b1fa2",
      pricePerYear: 19800,
      priceLabel: "เริ่มต้น 19,800 บาท/ปี",
      coverage: [
        { label: "ค่าห้อง/ค่าอาหาร",     value: "6,000 บาท/วัน" },
        { label: "ค่ารักษาพยาบาลรวม",    value: "ไม่จำกัด" },
        { label: "ค่าผ่าตัด",           value: "ตามจริง ไม่จำกัด" },
        { label: "โรคก่อนทำประกัน",     value: "คุ้มครองหลัง 1 ปี" },
        { label: "เบิกตรง",             value: "โรงพยาบาลทั่วโลก" }
      ],
      highlights: ["วงเงินไม่จำกัด", "ใช้ได้ทั่วโลก", "คุ้มครองโรคร้ายแรง"],
      rating: 4.8,
      reviews: 987,
      affiliateLink: "https://your-affiliate-link.com/axa-smartcare-excellent"
    },
    {
      id: "health-003",
      category: "health",
      company: "กรุงเทพประกันภัย",
      companyLogo: "BKI",
      plan: "เฮลธ์ เซฟวิ่ง",
      badge: "ประหยัด",
      badgeColor: "#2e7d32",
      pricePerYear: 4500,
      priceLabel: "เริ่มต้น 4,500 บาท/ปี",
      coverage: [
        { label: "ค่าห้อง/ค่าอาหาร",     value: "1,500 บาท/วัน" },
        { label: "ค่ารักษาพยาบาลรวม",    value: "500,000 บาท/ปี" },
        { label: "ค่าผ่าตัด",           value: "150,000 บาท/ครั้ง" },
        { label: "โรคก่อนทำประกัน",     value: "คุ้มครองหลัง 3 ปี" },
        { label: "เบิกตรง",             value: "โรงพยาบาลในเครือ" }
      ],
      highlights: ["เบี้ยถูก", "เหมาะกับงบจำกัด", "ครอบคลุมโรคทั่วไป"],
      rating: 4.1,
      reviews: 2215,
      affiliateLink: "https://your-affiliate-link.com/bki-health-saving"
    },

    // =================== ประกันชีวิต ===================
    {
      id: "life-001",
      category: "life",
      company: "เมืองไทยประกันชีวิต",
      companyLogo: "MTL",
      plan: "เมืองไทย 15/5",
      badge: "แนะนำ",
      badgeColor: "#1a73e8",
      pricePerYear: 24000,
      priceLabel: "เบี้ย ~2,000 บาท/เดือน",
      coverage: [
        { label: "ทุนประกัน",           value: "1,000,000 บาท" },
        { label: "ระยะเวลาชำระเบี้ย",   value: "5 ปี" },
        { label: "ระยะเวลาคุ้มครอง",    value: "15 ปี" },
        { label: "เงินครบสัญญา",        value: "100% ของทุน" },
        { label: "ผลตอบแทน",           value: "~3% ต่อปี" }
      ],
      highlights: ["ลดหย่อนภาษีได้", "รับเงินคืนครบสัญญา", "คุ้มครองอุบัติเหตุพิเศษ"],
      rating: 4.5,
      reviews: 3421,
      affiliateLink: "https://your-affiliate-link.com/mtl-life-15-5"
    },
    {
      id: "life-002",
      category: "life",
      company: "AIA ประเทศไทย",
      companyLogo: "AIA",
      plan: "AIA Smart Life",
      badge: "ยอดนิยม",
      badgeColor: "#e53935",
      pricePerYear: 36000,
      priceLabel: "เบี้ย ~3,000 บาท/เดือน",
      coverage: [
        { label: "ทุนประกัน",           value: "2,000,000 บาท" },
        { label: "ระยะเวลาชำระเบี้ย",   value: "10 ปี" },
        { label: "ระยะเวลาคุ้มครอง",    value: "20 ปี" },
        { label: "เงินครบสัญญา",        value: "130% ของทุน" },
        { label: "ผลตอบแทน",           value: "~4.5% ต่อปี" }
      ],
      highlights: ["ทุนคุ้มครองสูง", "เงินครบสัญญา 130%", "เพิ่มสัญญาสุขภาพได้"],
      rating: 4.7,
      reviews: 5012,
      affiliateLink: "https://your-affiliate-link.com/aia-smart-life"
    },

    // =================== ประกันการเดินทาง ===================
    {
      id: "travel-001",
      category: "travel",
      company: "เทเวศประกันภัย",
      companyLogo: "TVS",
      plan: "Travel Gold",
      badge: "แนะนำ",
      badgeColor: "#1a73e8",
      pricePerYear: 850,
      priceLabel: "850 บาท/ทริป (7 วัน)",
      coverage: [
        { label: "ค่ารักษาพยาบาลต่างประเทศ", value: "3,000,000 บาท" },
        { label: "กระเป๋าสูญหาย",       value: "30,000 บาท" },
        { label: "เที่ยวบินล่าช้า",     value: "ทุก 3 ชม. / 1,500 บาท" },
        { label: "ยกเลิกทริป",         value: "100,000 บาท" },
        { label: "พื้นที่คุ้มครอง",     value: "ทั่วโลก" }
      ],
      highlights: ["คุ้มครองทั่วโลก", "เบี้ยถูก", "ซื้อออนไลน์ได้ทันที"],
      rating: 4.4,
      reviews: 6231,
      affiliateLink: "https://your-affiliate-link.com/tvs-travel-gold"
    },
    {
      id: "travel-002",
      category: "travel",
      company: "MSIG ประกันภัย",
      companyLogo: "MSIG",
      plan: "TravelEasy Elite",
      badge: "Premium",
      badgeColor: "#7b1fa2",
      pricePerYear: 1200,
      priceLabel: "1,200 บาท/ทริป (7 วัน)",
      coverage: [
        { label: "ค่ารักษาพยาบาลต่างประเทศ", value: "5,000,000 บาท" },
        { label: "กระเป๋าสูญหาย",       value: "50,000 บาท" },
        { label: "เที่ยวบินล่าช้า",     value: "ทุก 2 ชม. / 2,000 บาท" },
        { label: "ยกเลิกทริป",         value: "200,000 บาท" },
        { label: "พื้นที่คุ้มครอง",     value: "ทั่วโลก รวม COVID-19" }
      ],
      highlights: ["คุ้มครอง COVID-19", "วงเงินสูงสุด", "ไม่ต้องสำรองจ่าย"],
      rating: 4.8,
      reviews: 2891,
      affiliateLink: "https://your-affiliate-link.com/msig-travel-elite"
    },

    // =================== ประกันบ้าน ===================
    {
      id: "home-001",
      category: "home",
      company: "ไทยพาณิชย์ประกันภัย",
      companyLogo: "SCBG",
      plan: "Home Sure",
      badge: "แนะนำ",
      badgeColor: "#1a73e8",
      pricePerYear: 2900,
      priceLabel: "เริ่มต้น 2,900 บาท/ปี",
      coverage: [
        { label: "ตัวอาคาร",           value: "สูงสุด 3,000,000 บาท" },
        { label: "ทรัพย์สินภายใน",     value: "สูงสุด 500,000 บาท" },
        { label: "ไฟไหม้/น้ำท่วม",    value: "คุ้มครอง" },
        { label: "โจรกรรม",           value: "คุ้มครอง" },
        { label: "ความรับผิดต่อบุคคลภายนอก", value: "1,000,000 บาท" }
      ],
      highlights: ["คุ้มครองน้ำท่วม", "โจรกรรมครอบคลุม", "เบี้ยคุ้มค่า"],
      rating: 4.3,
      reviews: 1234,
      affiliateLink: "https://your-affiliate-link.com/scbg-home-sure"
    },

    // =================== ประกันอุบัติเหตุ ===================
    {
      id: "accident-001",
      category: "accident",
      company: "กรุงเทพประกันภัย",
      companyLogo: "BKI",
      plan: "PA ซุปเปอร์แคร์",
      badge: "ยอดนิยม",
      badgeColor: "#e53935",
      pricePerYear: 1200,
      priceLabel: "เริ่มต้น 1,200 บาท/ปี",
      coverage: [
        { label: "เสียชีวิต/ทุพพลภาพ",  value: "500,000 บาท" },
        { label: "รักษาพยาบาล",        value: "50,000 บาท/ครั้ง" },
        { label: "อุบัติเหตุในบ้าน",   value: "คุ้มครอง" },
        { label: "อุบัติเหตุในงาน",    value: "คุ้มครอง" },
        { label: "คุ้มครอง 24 ชม.",    value: "ทั่วโลก" }
      ],
      highlights: ["เบี้ยถูก คุ้มครองสูง", "ทั่วโลก 24 ชม.", "สมัครง่าย"],
      rating: 4.5,
      reviews: 4102,
      affiliateLink: "https://your-affiliate-link.com/bki-pa-supercare"
    }
  ]
};
