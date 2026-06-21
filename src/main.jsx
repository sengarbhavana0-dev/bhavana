import { StrictMode, useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';
import App from './App.jsx';
import HeroCarousel from './components/HeroCarousel';
import CategoriesSection from './components/CategoriesSection';
import Services from './components/Services';
import CitiesAndSearches from './components/CitiesAndSearches';
import PartyPlan from './components/PartyPlan';
import Wishlist from './components/Wishlist';
import RecipeBook from './components/RecipeBook';
import ContactUs from './components/ContactUs';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsConditions from './components/TermsConditions';
import FishCategory from './categories/FishCategory';
import ChickenCategory from './categories/ChickenCategory';
import EggsCategory from './categories/EggsCategory';
import MarinadesCategory from './categories/MarinadesCategory';
import MuttonCategory from './categories/MuttonCategory';
import ReadyToEatCategory from './categories/ReadyToEatCategory';
import Profile from './components/Profile';
import AddressBook from './components/AddressBook';
import Checkout from './components/Checkout';
import FishProductDetail from './productsDetails/FishProductDetail.jsx';
import Subscription from './components/Subscription.jsx';
import MyHistory from './components/MyHistory.jsx';
import BulkEnquiry from './components/BulkEnquiry.jsx';
import BulkEnquiryHistory from './components/BulkEnquiryHistory.jsx';
import ThankYouPage from './components/ThankYouPage.jsx';
import Loader from './components/Loader.jsx';
import BiryaniRecipe from './components/Recipe.jsx'; 
import OrderDetailsPage from './components/MyHistory.jsx';   
import InvoicePage from './components/InvoicePage.jsx';
import BulkOrderDetail from './components/BulkOrderDetail.jsx';
import WriteReviewPage from './components/WriteReviewPage.jsx';  

// Main App component with loader
const MainApp = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const handleLoaderComplete = () => {
    setLoading(false);
  };

  return (
    <>
      {loading && <Loader onComplete={handleLoaderComplete} minDisplayTime={1500} />}
      {!loading && (
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<App />}>
              <Route index element={
                <>
                  <HeroCarousel />
                  <CategoriesSection />
                  <Services />
                  <CitiesAndSearches />
                </>
              } />
              <Route path="main" element={
                <>
                  <HeroCarousel />
                  <CategoriesSection />
                  <Services />
                  <CitiesAndSearches />
                </>
              } />
              <Route path="main.html" element={
                <>
                  <HeroCarousel />
                  <CategoriesSection />
                  <Services />
                  <CitiesAndSearches />
                </>
              } />
              <Route path="party-plan" element={<PartyPlan />} />
              <Route path="party-plan.html" element={<PartyPlan />} />
              <Route path="wishlist" element={<Wishlist />} />
              <Route path="wishlist.html" element={<Wishlist />} />
              <Route path="recipe" element={<RecipeBook />} />
              <Route path="recipe.html" element={<RecipeBook />} />
              <Route path="contact" element={<ContactUs />} />
              <Route path="contact.html" element={<ContactUs />} />
              <Route path="privacy-policy" element={<PrivacyPolicy />} />
              <Route path="privacy-policy.html" element={<PrivacyPolicy />} />
              <Route path="terms" element={<TermsConditions />} />
              <Route path="terms.html" element={<TermsConditions />} />
              
              {/* Recipe Routes */}
              <Route path="recipe/biryani" element={<BiryaniRecipe />} />
              <Route path="recipe/biryani.html" element={<BiryaniRecipe />} />
              <Route path="recipe/:id" element={<BiryaniRecipe />} />
              
              {/* Bulk Enquiry Routes */}
              <Route path="bulk-enquiry" element={<BulkEnquiry />} />
              <Route path="bulk-enquiry.html" element={<BulkEnquiry />} />
              <Route path="bulk-enquiry-history" element={<BulkEnquiryHistory />} />
              <Route path="bulk-enquiry-history.html" element={<BulkEnquiryHistory />} />
              
              {/* Bulk Order Routes */}
              <Route path="bulk-order" element={<BulkOrderDetail />} />
              <Route path="bulk-order.html" element={<BulkOrderDetail />} />
              <Route path="bulk-order/:id" element={<BulkOrderDetail />} />
              <Route path="bulk-order/:id.html" element={<BulkOrderDetail />} />
              
              <Route path="categories/fish" element={<FishCategory />} />
              <Route path="categories/fish.html" element={<FishCategory />} />
              <Route path="categories/chicken" element={<ChickenCategory />} />
              <Route path="categories/chicken.html" element={<ChickenCategory />} />
              <Route path="categories/eggs" element={<EggsCategory />} />
              <Route path="categories/eggs.html" element={<EggsCategory />} />
              <Route path="categories/marinades" element={<MarinadesCategory />} />
              <Route path="categories/marinades.html" element={<MarinadesCategory />} />
              <Route path="categories/mutton" element={<MuttonCategory />} />
              <Route path="categories/mutton.html" element={<MuttonCategory />} />
              <Route path="categories/ready-to-eat" element={<ReadyToEatCategory />} />
              <Route path="categories/ready-to-eat.html" element={<ReadyToEatCategory />} />
              <Route path="profile" element={<Profile />} />
              <Route path="profile.html" element={<Profile />} />
              <Route path="address-book" element={<AddressBook />} />
              <Route path="address-book.html" element={<AddressBook />} />
              <Route path="checkout" element={<Checkout />} />
              <Route path="checkout.html" element={<Checkout />} />
              
              {/* Thank You Page Route */}
              <Route path="thank-you" element={<ThankYouPage />} />
              <Route path="thank-you.html" element={<ThankYouPage />} />
              
              {/* Subscription Routes */}
              <Route path="subscription" element={<Subscription />} />
              <Route path="subscription.html" element={<Subscription />} />
              
              {/* My History Route - Order History Page */}
              <Route path="my-history" element={<MyHistory />} />
              <Route path="my-history.html" element={<MyHistory />} />
              
              {/* Orders Route - Main orders page with LeftSidebar */}
              <Route path="orders" element={<OrderDetailsPage />} />
              <Route path="orders.html" element={<OrderDetailsPage />} />
              
              {/* Order Details Route - Individual Order Details Page (keep for backward compatibility) */}
              <Route path="order-details/:orderId" element={<OrderDetailsPage />} />
              <Route path="order-details/:orderId.html" element={<OrderDetailsPage />} />
              <Route path="order-details" element={<OrderDetailsPage />} />
              <Route path="order-details.html" element={<OrderDetailsPage />} />
              
              {/* Invoice Page Route - Full page invoice view */}
              <Route path="invoice" element={<InvoicePage />} />
              <Route path="invoice.html" element={<InvoicePage />} />
              
              {/* Fish Product Detail Routes */}
              <Route path="product/fish/:id" element={<FishProductDetail />} />
              <Route path="product/fish/:id.html" element={<FishProductDetail />} />
              <Route path="product/rohu-cut" element={<FishProductDetail />} />
              
              {/* Write Review Page Route - Separate page for writing reviews */}
              <Route path="write-review" element={<WriteReviewPage />} />
              <Route path="write-review.html" element={<WriteReviewPage />} />
              <Route path="write-review/:orderId" element={<WriteReviewPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      )}
    </>
  );
};

// Render the app
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MainApp />
  </StrictMode>,
);