const th = {
  // Common
  common: {
    loading: "กำลังโหลด...",
    save: "บันทึก",
    cancel: "ยกเลิก",
    delete: "ลบ",
    edit: "แก้ไข",
    add: "เพิ่ม",
    search: "ค้นหา",
    all: "ทั้งหมด",
    free: "ฟรี",
    items: "รายการ",
    update: "อัปเดต",
    back: "กลับ",
    confirm: "ยืนยัน",
    error: "เกิดข้อผิดพลาด",
  },

  // Navbar
  nav: {
    products: "สินค้า",
    searchPlaceholder: "ค้นหาสินค้า...",
    searchButton: "ค้นหา",
    myOrders: "คำสั่งซื้อของฉัน",
    manageStore: "จัดการร้านค้า",
    logout: "ออกจากระบบ",
    login: "เข้าสู่ระบบ",
  },

  // Footer
  footer: {
    tagline: "ร้านค้าออนไลน์สำหรับคนไทย สินค้าคุณภาพดี ราคาถูก ส่งเร็ว",
    links: "ลิงก์",
    allProducts: "สินค้าทั้งหมด",
    cart: "ตะกร้าสินค้า",
    orders: "คำสั่งซื้อ",
    contact: "ติดต่อเรา",
    email: "อีเมล: support@nexis.com",
    phone: "โทร: 02-123-4567",
    line: "Line: @nexis",
    rights: "สงวนลิขสิทธิ์",
  },

  // Home page
  home: {
    welcome: "ยินดีต้อนรับสู่",
    tagline: "ร้านค้าออนไลน์สำหรับคนไทย สินค้าคุณภาพดี ราคาถูก ส่งเร็ว",
    shopNow: "ช้อปเลย",
    popularProducts: "สินค้ายอดนิยม",
    viewAll: "ดูทั้งหมด",
  },

  // Products
  products: {
    allProducts: "สินค้าทั้งหมด",
    searchResults: 'ผลการค้นหา: "{query}"',
    noProducts: "ไม่พบสินค้า",
    outOfStock: "สินค้าหมด",
    inStock: "เหลือ {stock} ชิ้น",
    addToCart: "เพิ่มลงตะกร้า",
    addedToCart: "เพิ่มในตะกร้าแล้ว ✓",
    searchPlaceholder: "ค้นหาสินค้า...",
    filterAll: "ทั้งหมด",
    sortNewest: "ล่าสุด",
    sortPriceAsc: "ราคาต่ำ-สูง",
    sortPriceDesc: "ราคาสูง-ต่ำ",
    sortRating: "คะแนนสูงสุด",
  },

  // Cart
  cart: {
    title: "ตะกร้าสินค้า",
    empty: "ตะกร้าสินค้าว่าง",
    emptyDesc: "เลือกสินค้าที่คุณชื่นชอบได้เลย",
    browseProduts: "ไปเลือกสินค้า",
    subtotal: "ยอดรวมสินค้า",
    shipping: "ค่าจัดส่ง",
    total: "ยอดรวมทั้งสิ้น",
    freeShippingHint: "สั่งซื้อขั้นต่ำ ฿500 เพื่อรับสิทธิ์จัดส่งฟรี",
    checkout: "ดำเนินการสั่งซื้อ",
  },

  // Checkout
  checkout: {
    title: "ชำระสินค้า",
    emptyCart: "ไม่มีสินค้าในตะกร้า",
    browseProduts: "ไปเลือกสินค้า",
    orderSummary: "สรุปคำสั่งซื้อ",
    shippingAddress: "ที่อยู่จัดส่ง",
    address: "ที่อยู่",
    addressPlaceholder: "123 ถนน... แขวง... เขต... จังหวัด... รหัสไปรษณีย์",
    phone: "เบอร์โทรศัพท์",
    phonePlaceholder: "08X-XXX-XXXX",
    note: "หมายเหตุ (เพิ่มเติม)",
    notePlaceholder: "เช่น ต้องการรับสินค้าหน้าอาคาร",
    confirmOrder: "ยืนยันคำสั่งซื้อ",
    subtotal: "ยอดรวมสินค้า",
    shipping: "ค่าจัดส่ง",
    total: "ยอดรวม",
  },

  // Orders
  orders: {
    title: "คำสั่งซื้อของฉัน",
    empty: "ยังไม่มีคำสั่งซื้อ",
    startShopping: "เริ่มช้อปปิ้ง",
    order: "คำสั่งซื้อ",
    backToOrders: "← กลับไปรายการคำสั่งซื้อ",
    shippingDetails: "รายละเอียดการจัดส่ง",
    addressLabel: "ที่อยู่:",
    phoneLabel: "เบอร์โทร:",
    noteLabel: "หมายเหตุ:",
    subtotal: "ยอดรวมสินค้า",
    shipping: "ค่าจัดส่ง",
    total: "ยอดรวม",
    items: "รายการ",
  },

  // Auth
  auth: {
    loginTitle: "เข้าสู่ระบบ",
    loginSubtitle: "ยินดีต้อนรับกลับสู่ Nexis",
    registerTitle: "สมัครสมาชิก",
    registerSubtitle: "สร้างบัญชีเพื่อเริ่มต้นช้อปปิ้ง",
    email: "อีเมล",
    password: "รหัสผ่าน",
    passwordPlaceholder: "อย่างน้อย 6 ตัวอักษร",
    fullName: "ชื่อ-นามสกุล",
    fullNamePlaceholder: "สมชาย ใจดี",
    phone: "เบอร์โทรศัพท์",
    address: "ที่อยู่",
    addressPlaceholder: "123 ถนน... แขวง... เขต... กรุงเทพฯ",
    loginButton: "เข้าสู่ระบบ",
    registerButton: "สมัครสมาชิก",
    noAccount: "ยังไม่มีบัญชี?",
    signUp: "สมัครสมาชิก",
    hasAccount: "มีบัญชีอยู่แล้ว?",
    signIn: "เข้าสู่ระบบ",
    testAccounts: "บัญชีทดสอบ:",
    testUser: "ผู้ใช้",
    testAdmin: "แอดมิน",
  },

  // Order statuses
  status: {
    PENDING: "รอดำเนินการ",
    PAID: "ชำระแล้ว",
    SHIPPED: "จัดส่งแล้ว",
    DELIVERED: "ได้รับสินค้าแล้ว",
    CANCELLED: "ยกเลิก",
  },

  // Admin
  admin: {
    dashboard: "ภาพรวม",
    products: "สินค้า",
    categories: "หมวดหมู่",
    orders: "คำสั่งซื้อ",
    backToShop: "← หน้าร้าน",
    totalProducts: "สินค้า",
    totalOrders: "คำสั่งซื้อ",
    totalUsers: "ผู้ใช้",
    totalRevenue: "ยอดขายรวม",
    recentOrders: "คำสั่งซื้อล่าสุด",
    noOrders: "ยังไม่มีคำสั่งซื้อ",

    // Products management
    manageProducts: "จัดการสินค้า",
    addProduct: "เพิ่มสินค้า",
    productName: "ชื่อสินค้า",
    category: "หมวดหมู่",
    price: "ราคา",
    stock: "สต็อก",
    rating: "เรตติ้ง",
    manage: "จัดการ",

    // Product form
    description: "รายละเอียด",
    priceLabel: "ราคา (บาท)",
    stockLabel: "จำนวนสต็อก",
    ratingLabel: "เรตติ้ง",
    imagesLabel: "รูปภาพ (JSON array)",
    selectCategory: "เลือกหมวดหมู่",
    saveChanges: "บันทึกการเปลี่ยนแปลง",
    addNewProduct: "เพิ่มสินค้า",
    editProduct: "แก้ไขสินค้า",
    newProduct: "สินค้าใหม่",

    // Categories management
    manageCategories: "จัดการหมวดหมู่",
    addCategory: "เพิ่มหมวดหมู่ใหม่",
    categoryName: "ชื่อ",
    slug: "Slug",
    productsCount: "สินค้า",
    image: "รูปภาพ",
    addCategoryButton: "เพิ่มหมวดหมู่",

    // Orders management
    manageOrders: "จัดการคำสั่งซื้อ",
    orderId: "คำสั่งซื้อ",
    customer: "ลูกค้า",
    orderTotal: "ยอดรวม",
    status: "สถานะ",
    date: "วันที่",
    updateStatus: "อัปเดตสถานะ",
  },

  // Categories
  categories: {
    electronics: "อิเล็กทรอนิกส์",
    fashion: "แฟชั่น",
    "home-kitchen": "บ้านและครัว",
    beauty: "ความงาม",
    sports: "กีฬา",
  },
} as const;

export type TranslationKeys = typeof th;
export default th;
