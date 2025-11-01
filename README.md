# Hami MiniMarket - E-Commerce Website

A responsive, modern e-commerce website for Hami MiniMarket, a community shop specializing in fresh fruits and vegetables. Built as part of the HamiSkills Internship Program - Web Development Track (Week 2).

## 🌟 Project Overview

This project features a complete landing page and product catalog for Hami MiniMarket. It introduces the shop to potential customers, showcases fresh produce offerings, and provides an interactive shopping experience with search, filtering, and cart functionality. The design emphasizes freshness, trust, and local community values.

## ✨ Features

### Week 1 Features (Landing Page)
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI/UX**: Clean, professional design with smooth animations and hover effects
- **Interactive Navigation**: Smooth scrolling navigation with mobile-friendly hamburger menu
- **Product Showcase**: Visual grid displaying various fruits and vegetables
- **Contact Form**: Fully validated contact form with real-time error feedback
- **Back to Top Button**: Convenient navigation button that appears on scroll
- **Scroll Animations**: Products and sections animate as they come into view

### Week 2 Features (Product Catalog)
- **Product Catalog Page**: Beautiful grid layout displaying 12 fresh products
- **Real-time Search**: Filter products by name as you type
- **Category Filter**: Filter products by Fruits or Vegetables
- **Price Filter**: Filter products by maximum price ($5, $10, $20, $50)
- **Shopping Cart**: Add products to cart with persistent storage (localStorage)
- **Cart Counter**: Display cart item count in the navbar
- **Cart Sidebar**: Slide-in cart with product details, quantity controls, and total
- **Clear Filters**: Easy reset option for all filters
- **Responsive Filters**: Mobile-friendly filter controls
- **Notifications**: Visual feedback for cart actions

## 🛠️ Technologies Used

- **HTML5**: Semantic markup for better accessibility and SEO
- **CSS3**: 
  - Flexbox and CSS Grid for responsive layouts
  - CSS Variables for consistent theming
  - Animations and transitions for enhanced user experience
  - Sticky headers and fixed elements
- **JavaScript (ES6+)**:
  - Form validation with real-time feedback
  - Smooth scrolling functionality
  - Intersection Observer API for scroll animations
  - Mobile menu toggle functionality
  - DOM manipulation for dynamic filtering
  - LocalStorage API for cart persistence
  - Event delegation and listeners

## 📁 Project Structure

```
hami-minimarket/
│
├── index.html          # Landing page (Week 1)
├── catalog.html        # Product catalog page (Week 2)
├── styles.css          # All styling and responsive design
├── script.js           # Landing page JavaScript
├── catalog.js          # Catalog and cart functionality
└── README.md           # Project documentation
```

## 🚀 How to Run the Project

### Option 1: Local Development (Simple)

1. **Clone or download** this repository to your local machine
2. **Navigate** to the project directory
3. **Open** `index.html` or `catalog.html` in your web browser
   - Simply double-click the file, or
   - Right-click and select "Open with" → your preferred browser
   
   **Note**: For catalog functionality, use a local server (Option 2) to avoid CORS issues with local files.

### Option 2: Using a Local Server (Recommended)

For the best experience and to avoid CORS issues, use a local server:

#### Using Python (if installed):
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```
Then open `http://localhost:8000` in your browser.

#### Using Node.js (if installed):
```bash
# Install http-server globally (one-time)
npm install -g http-server

# Run the server
http-server

# Or with a specific port
http-server -p 8000
```

#### Using VS Code:
Install the "Live Server" extension, then right-click on `index.html` and select "Open with Live Server".

### Option 3: Deploy to GitHub Pages

1. **Create a GitHub repository** and push your code
2. **Go to Settings** → **Pages**
3. **Select** the branch (usually `main` or `master`)
4. **Select** the folder (usually `/root`)
5. **Click Save** - Your site will be available at `https://yourusername.github.io/repository-name`

### Option 4: Deploy to Netlify

1. **Sign up** at [netlify.com](https://www.netlify.com)
2. **Drag and drop** your project folder, or
3. **Connect** your GitHub repository for automatic deployments
4. Your site will be live with a custom URL

## 🎨 Design Features

### Color Scheme
- **Primary Green**: `#4CAF50` - Represents freshness and nature
- **Primary Orange**: `#FF9800` - Adds warmth and energy
- **Secondary Green**: `#66BB6A` - Supporting green tones
- **Dark Green**: `#2E7D32` - For depth and contrast
- **Light Background**: `#F5F5F5` - Clean, modern feel

### Responsive Breakpoints
- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px

## 🔧 JavaScript Features

### Landing Page Features (Week 1)

#### 1. Form Validation
- Real-time validation on input blur
- Email format validation
- Minimum length requirements
- Visual feedback with color-coded borders
- Success message on valid submission

#### 2. Back to Top Button
- Appears after scrolling 300px
- Smooth scroll to top
- Styled with hover effects

#### 3. Mobile Menu
- Hamburger menu toggle
- Smooth slide-in animation
- Auto-closes on link click

#### 4. Scroll Animations
- Products fade in as they enter viewport
- About section animated on scroll
- Uses Intersection Observer API for performance

### Catalog Features (Week 2)

#### 1. Real-time Search
- Filters products as you type
- Case-insensitive search
- Instant results

#### 2. Multi-Filter System
- Category filter (Fruits/Vegetables)
- Price range filter
- Combines multiple filters seamlessly
- Clear filters button

#### 3. Shopping Cart
- Add products to cart
- Persistent storage using localStorage
- Cart counter in navbar
- Slide-in cart sidebar
- Quantity controls (+/-)
- Remove items
- Calculate total dynamically

#### 4. User Experience
- Smooth animations
- Visual notifications
- Empty state messages
- Responsive design

## 📱 Browser Compatibility

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 Code Quality

- **Semantic HTML5** elements for better accessibility
- **Clean CSS** with organized sections and comments
- **Modular JavaScript** with clear function separation
- **Comments** throughout for maintainability
- **Responsive** design using modern CSS techniques

## 📊 Product Data

The catalog includes 12 fresh products:
- **Fruits**: Apples, Bananas, Oranges, Strawberries, Grapes
- **Vegetables**: Tomatoes, Carrots, Lettuce, Potatoes, Onions, Bell Peppers, Broccoli

Each product includes:
- High-quality images from Unsplash
- Category classification
- Competitive pricing
- Clean, modern presentation

## 🎯 Future Enhancements

Potential improvements for future iterations:
- Integration with backend API for orders
- Payment gateway integration
- User authentication and accounts
- Order history
- Product reviews and ratings
- Newsletter subscription
- Wishlist functionality
- Product recommendations
- Multi-language support
- Inventory management

## 🏆 Week 2 Achievements

✅ **Completed Features**:
- ✅ Product catalog with 12+ products
- ✅ Real-time search functionality
- ✅ Category filtering (Fruits/Vegetables)
- ✅ Price range filtering
- ✅ Shopping cart with localStorage persistence
- ✅ Cart counter in navbar
- ✅ Cart sidebar with full functionality
- ✅ Responsive design for all devices
- ✅ Professional UI/UX with animations
- ✅ Clear and organized code structure
- ✅ Updated documentation

## 📸 Key Features Showcase

### Search & Filter
- Type in the search bar to find products instantly
- Use category dropdown to filter Fruits or Vegetables
- Select price range to show only products within budget
- Clear all filters with one click

### Shopping Cart
- Click "Add to Cart" on any product
- See cart counter update in real-time
- Open cart sidebar from navbar icon
- Adjust quantities with +/- buttons
- Remove items with delete button
- View total price
- Checkout with demo message
- Cart persists across page refreshes

## 📄 License

This project is created as part of the HamiSkills Internship Program.

## 👨‍💻 Author

Created as part of the **HamiSkills Internship Program - Web Development Track**.

---

**Live Demo**: https://fadimadirie.github.io/task2hamiskills (after enabling GitHub Pages)

**Repository**: https://github.com/FadimaDirie/task2hamiskills

---

*For more information about HamiSkills, visit [www.hamiskills.dev](https://www.hamiskills.dev)*

