import React, { useEffect, useState } from 'react';
import { HeroSection } from '../sections/HeroSection';
import { AboutSection } from '../sections/AboutSection';
import { CategoryShowcase } from '../sections/CategoryShowcase';
import { FeatureSection } from '../sections/FeatureSection';
import { StorySection } from '../sections/StorySection';
import { TestimonialSection } from '../sections/TestimonialSection';
import { NewsletterSection } from '../sections/NewsletterSection';
import { ProductCarousel } from '../components/ProductCarousel';
import { productService } from '../services/productService';

export const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [trendingProducts, setTrendingProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        setLoading(true);
        const [featuredReq, trendingReq] = await Promise.all([
          productService.getProducts({ pageSize: 8 }),
          productService.getProducts({ sort: 'rating', pageSize: 8 }),
        ]);

        setFeaturedProducts(featuredReq.products);
        setTrendingProducts(trendingReq.products);
      } catch (error) {
        console.error('Error fetching home data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  return (
    <div>
      <HeroSection />

      <AboutSection />

      <CategoryShowcase />

      <FeatureSection />

      {/* Product Carousels */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-24">
          <ProductCarousel
            title="Featured Collection"
            products={featuredProducts}
            loading={loading}
          />
          <ProductCarousel
            title="Trending Now"
            products={trendingProducts}
            loading={loading}
          />
        </div>
      </section>

      <StorySection />

      <TestimonialSection />

      <NewsletterSection />
    </div>
  );
};
