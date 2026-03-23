import { StrictMode } from 'react';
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

createRoot(document.getElementById('root')).render(
  <StrictMode>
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
          <Route path="profile" element={<div>Profile Page</div>} />
          <Route path="profile.html" element={<div>Profile Page</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);