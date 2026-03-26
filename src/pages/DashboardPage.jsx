import { useNavigate } from "react-router-dom";

const categories = [
  { name: "Burger", image: "public/burger.png", active: true },
  { name: "Snacks", image: "public/dosa.png" },
  { name: "Pizza", image: "public/pizza.png" },
  { name: "Chinese", image: "public/chinese.png" },

  { name: "Shup", image: "public/shup-removebg.png" },
  { name: "Pasta", image: "public/pasta-removebg.png" },
  { name: "korean", image: "public/korean-removebg.png" },
  { name: "noodles", image: "public/noodles-removebg.png" },
  // { name: "Pizza", image: "public/pizza.png" },
  { name: "icecream", image: "public/icecream-removebg.png" },
  { name: "indian sweet", image: "public/indiansweet-removebg.png" },
  { name: "kaju", image: "public/kaju-removebg.png" },
  { name: "gulab jamun", image: "public/gulabjamun-removebg.png" },

  { name: "choclate", image: "public/choclate-removebg.png" },
  { name: "Pizza", image: "public/pizza.png" },
  { name: "Chinese", image: "public/chinese.png" },

  { name: "Snacks", image: "public/dosa.png" },
  { name: "Pizza", image: "public/pizza.png" },
  { name: "Chinese", image: "public/chinese.png" },
];

const promos = [
  { title: "50% OFF", subtitle: "Free Delivery", className: "c1", image: "public/pizzza-removebg.png", },
  { title: "ITEMS @79", subtitle: "Free Delivery", className: "c2", image: "public/helthy-removebg.png" },
  { title: "B1G1 FREE", subtitle: "Free Delivery", className: "c3", image: "public/free_delivery-removebg.png" },
  { title: "HEALTHY", subtitle: "Free Delivery", className: "c4", image: "public/group-removebg.png" },
];

const restaurants = [
  {
    image: "/food-image-1.jpg",
    name: "Royal Villa",
    rating: "4.5 | 1.2k",
    cuisine: "Indian food, Fast food",
    time: "25 mins",
    location: "2.5 km",
    icon: "fas fa-utensils"
  },
  {
    image: "public/food-image2.png",
    name: "Sagarsavli",
    rating: "4.5 | 1.2k",
    cuisine: "Fast food",
    time: "25 mins",
    location: "2.5 km",
    // info: "25 mins • 2.5 km",
    icon: "fas fa-utensils",
  },
  {
    image: "public/food-image3.jpeg",
    name: "Prasadam",
    rating: "4.5 | 1.2k",
    cuisine: "Indian food",
    time: "25 mins",
    location: "2.5 km",
    // info: "25 mins • 2.5 km",
    icon: "fas fa-utensils",
  },
  {
    image: "public/food-image4.png",
    name: "Royal Bar",
    rating: "4.5 | 1.2k",
    cuisine: "Indian food",
    time: "25 mins",
    location: "2.5 km",
    icon: "fas fa-utensils",
  },
  {
    image: "public/food-images.jpeg",
    name: "Saqui Bar",
    rating: "4.5 | 1.2k",
    cuisine: "Indian food",
    time: "25 mins",
    location: "2.5 km",
    icon: "fas fa-utensils",
  },
  {
    image: "public/food-mage.png",
    name: "PanJabi Dhaba",
    rating: "4.5 | 1.2k",
    cuisine: "Indian food",
    time: "25 mins",
    location: "2.5 km",
    icon: "fas fa-utensils",
  },
  {
    image: "public/images-food7.jpeg",
    name: "Laxmi Dadar",
    rating: "4.5 | 1.2k",
    cuisine: "Indian food",
    time: "25 mins",
    location: "2.5 km",
    icon: "fas fa-utensils",
  },
  {
    image: "public/images-food8.jpeg",
    name: "Deshi Dhaba",
    rating: "4.5 | 1.2k",
    cuisine: "Indian food",
    time: "25 mins",
    location: "2.5 km",
    icon: "fas fa-utensils",
  },
  {
    image: "public/images-food9.jpeg",
    name: "Prasadam",
    rating: "4.5 | 1.2k",
    cuisine: "Indian food",
    time: "25 mins",
    location: "2.5 km",
    icon: "fas fa-utensils",
  },
  {
    image: "public/images-food10.jpeg",
    name: "Royal Wok",
    rating: "4.5 | 1.2k",
    cuisine: "Indian food",
    time: "25 mins",
    location: "2.5 km",
    icon: "fas fa-utensils",
  },
  {
    image: "public/images-food11.jpeg",
    name: "Only Indian",
    rating: "4.5 | 1.2k",
    cuisine: "Indian food",
    time: "25 mins",
    location: "2.5 km",
    icon: "fas fa-utensils",
  },
  {
    image: "public/images-food13.jpeg",
    name: "Wasai East Dhaba",
    rating: "4.5 | 1.2k",
    cuisine: "Indian food",
    time: "25 mins",
    location: "2.5 km",
    icon: "fas fa-utensils",
  },
  {
    image: "public/images-food12.jpeg",
    name: "Pure Veg",
    rating: "4.5 | 1.2k ",
    cuisine: "Indian food",
    time: "25 mins",
    location: "2.5 km",
    icon: "fas fa-utensils",
  },
  {
    image: "public/images-food14.jpeg",
    name: "Nagpur Dhaba",
    rating: "4.5 | 1.2k",
    cuisine: "Indian food",
    time: "25 mins",
    location: "2.5 km",
    icon: "fas fa-utensils",
  },
  {
    image: "public/images-food15.jpeg",
    name: "Pure Veg",
    rating: "4.5 | 1.2k",
    cuisine: "Indian food",
    time: "25 mins",
    location: "2.5 km",
    icon: "fas fa-utensils",
  },
  {
    image: "public/images-food18.jpeg",
    name: "Prasadam",
    rating: "4.5 | 1.2k",
    cuisine: "Indian food",
    time: "25 mins",
    location: "2.5 km",
    icon: "fas fa-utensils",
  },
  {
    image: "public/images-food16.jpeg",
    name: "Raghuwel Hotel",
    rating: "4.5 | 1.2k",
    cuisine: "Indian food",
    time: "25 mins",
    location: "2.5 km",
    icon: "fas fa-utensils",
  },
  {
    image: "public/images-food20.jpeg",
    name: "Pure Veg",
    rating: "4.5 | 1.2k",
    cuisine: "Indian food",
    time: "25 mins",
    location: "2.5 km",
    icon: "fas fa-utensils",
  },
  {
    image: "public/images-food19.jpeg",
    name: "Prasadam",
    rating: "4.5 | 1.2k",
    cuisine: "Indian food",
    time: "25 mins",
    location: "2.5 km",
    icon: "fas fa-utensils",
  },
  {
    image: "public/images-food17.jpeg",
    name: "West Indian Dhaba",
    rating: "4.5 | 1.2k",
    cuisine: "Indian food",
    time: "25 mins",
    location: "2.5 km",
    icon: "fas fa-utensils",
  },
];

export default function DashboardPage() {
  const navigate = useNavigate();

  return (
    <div className="food-bg">
      <div className="back-button-yellow">
        <i className="fas fa-arrow-left" onClick={() => navigate("/login")}></i>
      </div>
      <div className="dashboard-wrap">
        <div className="dashboard-card">
          <header className="top-nav">
            <div className="logo-area">
              <div className="b-logo"><img src="public/logo.png" alt="Logo" /></div>
              <div className="logo-text">
                BillTrace<span>Delivery App</span>
              </div>
            </div>
            <div className="user-nav">
              <img src="public/profile.png" alt="Profile" className="nav-icon" />
              <img src="public/cart.png" alt="Cart" className="nav-icon" />
            </div>
          </header>

          <div className="loc-pill">
            <img src="public/map-icon.png" alt="Location" className="loc-icon" />
            <div className="loc-text">
              <div>Deliver to</div>
              <div className="loc-city"><strong>Mumbai, India</strong></div>
            </div>
            <i className="fas fa-chevron-right"></i>
          </div>
          <div className="dash-body">
            <div className="search-box">
              <i className="fas fa-search"></i>
              <input type="text" placeholder="Search for restaurants or dishes" />
            </div>

            <div className="cat-bar">
              {categories.map((category) => (
                <div
                  key={category.name}
                  className={`cat-pill ${category.active ? "active" : ""}`}
                >
                  <div className="icon-c">
                    <img src={category.image} alt={category.name} />
                  </div>
                  {category.name}
                </div>
              ))}
            </div>

            <div className="promo-row">
              {promos.map((promo) => (
                <div key={promo.title} className={`promo ${promo.className}`}>
                  <img src={promo.image} alt={promo.title} className="promo-image" />
                  <h3>{promo.title}</h3>
                  <p>{promo.subtitle}</p>
                  <button>Order Now</button>
                </div>
              ))}
            </div>

            <div className="res-header">
              <h2>Our Popular Restaurants</h2>
              <span>SEE ALL</span>
            </div>

            <div className="res-grid">
              {restaurants.map((restaurant) => (
                <div key={restaurant.name} className="res-item">

                  <div className="r-img">
                    <img src={restaurant.image} alt={restaurant.name} />
                  </div>

                  <div className="r-detail">
                    <h4 className="res-title">
                      <i className={restaurant.icon}></i>
                      {restaurant.name}
                    </h4>

                    <p className="rating">
                      <i className="fas fa-star"></i>
                      {restaurant.rating}
                    </p>

                    <p className="tag">
                      {restaurant.cuisine}
                    </p>
                    <p className="tag">{restaurant.info}</p>

                    {/* 🔥 New Section (Time + Location) */}
                    <div className="extra-info">
                      <p>
                        <i className="fas fa-clock"></i>
                        {restaurant.time}
                      </p>
                      <p>
                        <i className="fas fa-map-marker-alt"></i>
                        {restaurant.location}
                      </p>
                    </div>

                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
