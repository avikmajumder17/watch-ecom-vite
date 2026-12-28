import { index, route } from "@react-router/dev/routes";



export default [
    index("./pages/Home/Home.jsx"),
    route("watches", "./pages/Shop/Shop.jsx"),
    route("watches/:id", "./pages/ProductDetails/ProductDetail.jsx"),
    route("wishlist", "./pages/Wishlist/Wishlist.jsx"),
    route("cart", "./pages/Cart/Cart.jsx"),
    route("checkout", "./pages/Checkout/Checkout.jsx"),
    route("contact-us", "./pages/ContactUs/ContactUs.jsx"),
    route("about-us", "./pages/AboutUs/AboutUs.jsx"),
    route("Blog", "./pages/Blog/Blog.jsx"),
    route("blog/:blog_title", "./pages/Blog/BlogDetails.jsx"),
    route("blog/category/:blog_category", "./pages/Blog/Blog.jsx", { id: "blog_category" }),
    route("register", "./pages/Register/Register.jsx"),
    route("login", "./pages/Login/Login.jsx"),
];