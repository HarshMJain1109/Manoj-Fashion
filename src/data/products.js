// Shop configuration
export const SHOP = {
  name: 'Manoj Fashion',
  whatsapp: '917795799503',
  whatsappDisplay: '+91 77957 99503',
  email: 'hjain4358@gmail.com',
  phone: 'tel:+917795799503',
  address: {
    line1: '518/4, Ambika Building',
    line2: 'Avenue Road Cross',
    city: 'Bangalore - 560002'
  },
  hours: 'Mon–Sat, 10AM – 9PM'
}

// Price filter buckets
export const PRICE_BUCKETS = [
  { id: 'All',     label: 'All Prices',    min: 0,    max: Infinity },
  { id: 'u500',    label: 'Under ₹500',    min: 0,    max: 499 },
  { id: '500-1k',  label: '₹500 – ₹999',   min: 500,  max: 999 },
  { id: '1k-2k',   label: '₹1000 – ₹1999', min: 1000, max: 1999 },
  { id: 'above2k', label: 'Above ₹2000',   min: 2000, max: Infinity },
]

// Sort options
export const SORT_OPTIONS = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'price-asc',   label: 'Price: Low to High' },
  { value: 'price-desc',  label: 'Price: High to Low' },
  { value: 'discount',    label: 'Biggest Discount First' },
  { value: 'name-asc',    label: 'Name: A to Z' },
]

// Categories
export const CATEGORIES = ['All', 'Churidar', 'Nighty', 'Combo']

// Product data
export const PRODUCTS = [
  { id: 1, name: "Rosewater Cotton Churidar", cat: "Churidar", price: 1299, original: 1799, tag: "NEW", colors: ["#d63384", "#fff8ec"], desc: "Soft cotton churidar with hand-block print. Comfortable for daily wear, festive enough for occasions." },
  { id: 2, name: "Saffron Embroidered Anarkali", cat: "Churidar", price: 2499, tag: "BESTSELLER", colors: ["#ff7a1a", "#d4a017"], desc: "Floor-length anarkali with intricate gold embroidery. Perfect for weddings and special occasions." },
  { id: 3, name: "Midnight Silk Nighty", cat: "Nighty", price: 999, original: 1399, tag: "SALE", colors: ["#1a0f0a", "#5b1f4d"], desc: "Luxurious silk nighty with delicate lace trim. Indulgent comfort for restful nights." },
  { id: 4, name: "Mint Cotton Maxi Nighty", cat: "Nighty", price: 599, colors: ["#0d6e5c", "#fff8ec"], desc: "Breezy cotton maxi nighty perfect for summer. Loose fit, soft fabric, all-night comfort." },
  { id: 5, name: "Plum Festive Combo", cat: "Combo", price: 2799, original: 3499, tag: "COMBO", colors: ["#5b1f4d", "#d63384"], desc: "Two churidars + one nighty combo. Save ₹700 on this curated festive pack." },
  { id: 6, name: "Indigo Block-Print Churidar", cat: "Churidar", price: 1399, colors: ["#1e3a5f", "#fff8ec"], desc: "Hand-block printed cotton churidar in classic indigo. Timeless and versatile." },
  { id: 7, name: "Cream Lace Nighty", cat: "Nighty", price: 699, colors: ["#f5e6d3", "#d4a017"], desc: "Elegant cream nighty with intricate lace details. A romantic essential." },
  { id: 8, name: "Rose Gold Embroidered Set", cat: "Churidar", price: 1899, tag: "PREMIUM", colors: ["#d63384", "#d4a017"], desc: "Premium churidar with rose gold thread embroidery. Statement piece for celebrations." },
  { id: 9, name: "Twin Pack Nighty", cat: "Combo", price: 999, original: 1399, tag: "VALUE", colors: ["#1a0f0a", "#0d6e5c"], desc: "Two cotton nighties at the price of one. Mix and match colors." },
  { id: 10, name: "Wedding Special Anarkali", cat: "Churidar", price: 3499, tag: "PREMIUM", colors: ["#a8195e", "#d4a017"], desc: "Heavily embroidered designer anarkali. The dress that makes the moment." },
  { id: 11, name: "Floral Print Nighty", cat: "Nighty", price: 549, colors: ["#ff7a1a", "#0d6e5c"], desc: "Cheerful floral print on soft cotton. Wake up smiling." },
  { id: 12, name: "Daily Wear Churidar Pack", cat: "Combo", price: 1899, original: 2499, tag: "COMBO", colors: ["#0d6e5c", "#d4a017"], desc: "Three solid-color cotton churidars. Daily wardrobe essentials." },
  { id: 13, name: "Pastel Pink Daily Nighty", cat: "Nighty", price: 499, colors: ["#f7c8d4", "#fff8ec"], desc: "Soft pastel pink cotton nighty. Light, breathable, gentle on skin." },
]

// Customer reviews
export const REVIEWS = [
  { id: 1, name: "Priya S.", city: "Bangalore", rating: 5, review: "The cotton churidar is so soft and the print is exactly as shown. Got compliments at the family function!" },
  { id: 2, name: "Anjali M.", city: "Mumbai", rating: 5, review: "Wonderful packaging and the COD option made it so easy. The Anarkali fits perfectly and the embroidery is gorgeous." },
  { id: 3, name: "Sneha R.", city: "Hyderabad", rating: 5, review: "Best nighty I've owned in years. Cotton is breathable, length is perfect. Already ordered two more!" },
  { id: 4, name: "Lakshmi K.", city: "Chennai", rating: 5, review: "Manoj Fashion is now my go-to for traditional wear. Quality is top-notch and prices are honest." },
  { id: 5, name: "Divya P.", city: "Pune", rating: 4, review: "Loved the combo pack. Saved good money and got 3 beautiful pieces. Delivery was quick to Pune." },
  { id: 6, name: "Reena T.", city: "Delhi", rating: 5, review: "WhatsApp ordering was a breeze. The owner personally confirmed and the package arrived in 4 days. So happy!" },
]
