const en = {
  // Common
  common: {
    loading: "Loading...",
    save: "Save",
    cancel: "Cancel",
    delete: "Delete",
    edit: "Edit",
    add: "Add",
    search: "Search",
    all: "All",
    free: "Free",
    items: "items",
    update: "Update",
    back: "Back",
    confirm: "Confirm",
    error: "An error occurred",
  },

  // Navbar
  nav: {
    products: "Products",
    searchPlaceholder: "Search products...",
    searchButton: "Search",
    myOrders: "My Orders",
    manageStore: "Manage Store",
    logout: "Logout",
    login: "Login",
  },

  // Footer
  footer: {
    tagline: "Thailand's online store for quality products at great prices, delivered fast.",
    links: "Links",
    allProducts: "All Products",
    cart: "Shopping Cart",
    orders: "Orders",
    contact: "Contact Us",
    email: "Email: support@nexis.com",
    phone: "Phone: 02-123-4567",
    line: "Line: @nexis",
    rights: "All rights reserved",
  },

  // Home page
  home: {
    welcome: "Welcome to",
    tagline: "Thailand's online store for quality products at great prices, delivered fast.",
    shopNow: "Shop Now",
    popularProducts: "Popular Products",
    viewAll: "View All",
  },

  // Products
  products: {
    allProducts: "All Products",
    searchResults: 'Search results for: "{query}"',
    noProducts: "No products found",
    outOfStock: "Out of Stock",
    inStock: "{stock} left in stock",
    addToCart: "Add to Cart",
    addedToCart: "Added to Cart ✓",
    searchPlaceholder: "Search products...",
    filterAll: "All",
    sortNewest: "Newest",
    sortPriceAsc: "Price: Low to High",
    sortPriceDesc: "Price: High to Low",
    sortRating: "Highest Rated",
  },

  // Cart
  cart: {
    title: "Shopping Cart",
    empty: "Your cart is empty",
    emptyDesc: "Add some products you like to get started.",
    browseProduts: "Browse Products",
    subtotal: "Subtotal",
    shipping: "Shipping",
    total: "Total",
    freeShippingHint: "Order ฿500 or more for free shipping",
    checkout: "Proceed to Checkout",
  },

  // Checkout
  checkout: {
    title: "Checkout",
    emptyCart: "Your cart is empty",
    browseProduts: "Browse Products",
    orderSummary: "Order Summary",
    shippingAddress: "Shipping Address",
    address: "Address",
    addressPlaceholder: "123 Street... District... City... Province... Postal Code",
    phone: "Phone Number",
    phonePlaceholder: "08X-XXX-XXXX",
    note: "Note (optional)",
    notePlaceholder: "e.g. Please leave at the lobby",
    confirmOrder: "Confirm Order",
    subtotal: "Subtotal",
    shipping: "Shipping",
    total: "Total",
  },

  // Orders
  orders: {
    title: "My Orders",
    empty: "No orders yet",
    startShopping: "Start Shopping",
    order: "Order",
    backToOrders: "← Back to Orders",
    shippingDetails: "Shipping Details",
    addressLabel: "Address:",
    phoneLabel: "Phone:",
    noteLabel: "Note:",
    subtotal: "Subtotal",
    shipping: "Shipping",
    total: "Total",
    items: "items",
  },

  // Auth
  auth: {
    loginTitle: "Login",
    loginSubtitle: "Welcome back to Nexis",
    registerTitle: "Create Account",
    registerSubtitle: "Sign up to start shopping",
    email: "Email",
    password: "Password",
    passwordPlaceholder: "At least 6 characters",
    fullName: "Full Name",
    fullNamePlaceholder: "John Doe",
    phone: "Phone Number",
    address: "Address",
    addressPlaceholder: "123 Street... District... Bangkok",
    loginButton: "Login",
    registerButton: "Create Account",
    noAccount: "Don't have an account?",
    signUp: "Sign Up",
    hasAccount: "Already have an account?",
    signIn: "Sign In",
    testAccounts: "Test Accounts:",
    testUser: "User",
    testAdmin: "Admin",
  },

  // Order statuses
  status: {
    PENDING: "Pending",
    PAID: "Paid",
    SHIPPED: "Shipped",
    DELIVERED: "Delivered",
    CANCELLED: "Cancelled",
  },

  // Admin
  admin: {
    dashboard: "Dashboard",
    products: "Products",
    categories: "Categories",
    orders: "Orders",
    backToShop: "← Storefront",
    totalProducts: "Products",
    totalOrders: "Orders",
    totalUsers: "Users",
    totalRevenue: "Total Revenue",
    recentOrders: "Recent Orders",
    noOrders: "No orders yet",

    // Products management
    manageProducts: "Manage Products",
    addProduct: "Add Product",
    productName: "Product Name",
    category: "Category",
    price: "Price",
    stock: "Stock",
    rating: "Rating",
    manage: "Actions",

    // Product form
    description: "Description",
    priceLabel: "Price (THB)",
    stockLabel: "Stock Quantity",
    ratingLabel: "Rating",
    imagesLabel: "Images (JSON array)",
    selectCategory: "Select a category",
    saveChanges: "Save Changes",
    addNewProduct: "Add Product",
    editProduct: "Edit Product",
    newProduct: "New Product",

    // Categories management
    manageCategories: "Manage Categories",
    addCategory: "Add New Category",
    categoryName: "Name",
    slug: "Slug",
    productsCount: "Products",
    image: "Image",
    addCategoryButton: "Add Category",

    // Orders management
    manageOrders: "Manage Orders",
    orderId: "Order",
    customer: "Customer",
    orderTotal: "Total",
    status: "Status",
    date: "Date",
    updateStatus: "Update Status",
  },

  // Categories
  categories: {
    electronics: "Electronics",
    fashion: "Fashion",
    "home-kitchen": "Home & Kitchen",
    beauty: "Beauty",
    sports: "Sports",
  },
} as const;

export type TranslationKeys = typeof en;
export default en;
