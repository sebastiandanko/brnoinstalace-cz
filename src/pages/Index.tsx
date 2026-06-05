import { lazy, Suspense } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";

const ReviewsCarousel = lazy(() => import("@/components/ReviewsCarousel"));
const Features = lazy(() => import("@/components/Features"));
const FAQ = lazy(() => import("@/components/FAQ"));
const Contact = lazy(() => import("@/components/Contact"));
const Footer = lazy(() => import("@/components/Footer"));

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Suspense fallback={<div className="h-96" />}>
        <ReviewsCarousel />
        <Features />
        <FAQ />
        <Contact />
        <Footer />
      </Suspense>
    </div>
  );
};

export default Index;