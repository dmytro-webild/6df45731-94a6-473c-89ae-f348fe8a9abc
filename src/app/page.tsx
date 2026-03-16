"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from "@/components/navbar/NavbarStyleCentered/NavbarStyleCentered";
import HeroBillboard from "@/components/sections/hero/HeroBillboard";
import ProductCardOne from "@/components/sections/product/ProductCardOne";
import FeatureCardTwentyThree from "@/components/sections/feature/FeatureCardTwentyThree";
import MetricCardThree from "@/components/sections/metrics/MetricCardThree";
import TestimonialCardOne from "@/components/sections/testimonial/TestimonialCardOne";
import SocialProofOne from "@/components/sections/socialProof/SocialProofOne";
import ContactFaq from "@/components/sections/contact/ContactFaq";
import FooterBaseCard from "@/components/sections/footer/FooterBaseCard";
import { Zap, Sparkles, Shield, Users, Star, Award, TrendingUp, Heart, Phone } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="expand-hover"
      defaultTextAnimation="background-highlight"
      borderRadius="rounded"
      contentWidth="mediumSmall"
      sizing="largeSizeMediumTitles"
      background="blurBottom"
      cardStyle="outline"
      primaryButtonStyle="shadow"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="extrabold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleCentered
          brandName="Yernvoxy"
          navItems={[
            { name: "Products", id: "products" },
            { name: "Features", id: "features" },
            { name: "About", id: "about" },
            { name: "Testimonials", id: "testimonials" }
          ]}
          button={{ text: "Shop Now", href: "#products" }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboard
          title="Yernvoxy: The Future of Footwear"
          description="Experience next-generation sneaker technology. Bold innovation meets refined aesthetics in every step. Engineered for performance, designed for the future."
          background={{ variant: "sparkles-gradient" }}
          tag="Innovation"
          tagIcon={Zap}
          tagAnimation="slide-up"
          buttons={[
            { text: "Explore Collection", href: "#products" },
            { text: "Learn More", href: "#features" }
          ]}
          buttonAnimation="slide-up"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B0sDSJL1VQfM3azZGmraqKRGQN/a-sleek-futuristic-sneaker-rendered-in-a-1773637282460-004c0676.png"
          imageAlt="Yernvoxy futuristic sneaker hero"
          mediaAnimation="slide-up"
          ariaLabel="Yernvoxy hero section featuring innovative sneaker technology"
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardOne
          title="Premium Sneaker Collection"
          description="Discover our flagship line of innovative footwear designed for the modern athlete and style-conscious individual."
          tag="Latest Release"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          buttons={[{ text: "View All Products", href: "#" }]}
          buttonAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          products={[
            {
              id: "yernvoxy-alpha",              name: "Yernvoxy Alpha",              price: "$249.99",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B0sDSJL1VQfM3azZGmraqKRGQN/modern-futuristic-sneaker-with-green-acc-1773637282247-969b7077.png",              imageAlt: "Yernvoxy Alpha futuristic sneaker",              isFavorited: false
            },
            {
              id: "yernvoxy-nexus",              name: "Yernvoxy Nexus",              price: "$279.99",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B0sDSJL1VQfM3azZGmraqKRGQN/athletic-high-top-sneaker-with-white-and-1773637282986-851dbd4b.png",              imageAlt: "Yernvoxy Nexus high-top sneaker",              isFavorited: false
            },
            {
              id: "yernvoxy-apex",              name: "Yernvoxy Apex",              price: "$299.99",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B0sDSJL1VQfM3azZGmraqKRGQN/sleek-minimalist-sneaker-with-geometric--1773637281623-fc1944e7.png",              imageAlt: "Yernvoxy Apex premium sneaker",              isFavorited: false
            }
          ]}
          ariaLabel="Yernvoxy premium sneaker collection showcase"
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardTwentyThree
          title="Advanced Technology Features"
          description="Every Yernvoxy sneaker integrates cutting-edge materials and innovative design principles for superior performance and comfort."
          tag="Engineering"
          tagIcon={Shield}
          tagAnimation="slide-up"
          buttons={[{ text: "Discover More", href: "#" }]}
          buttonAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          features={[
            {
              id: "tech-1",              title: "AI-Optimized Cushioning",              tags: ["Comfort", "Technology"],
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B0sDSJL1VQfM3azZGmraqKRGQN/close-up-of-advanced-sneaker-technology--1773637282531-f00a0c2f.png",              imageAlt: "Advanced cushioning technology"
            },
            {
              id: "tech-2",              title: "Breathable Mesh System",              tags: ["Breathability", "Innovation"],
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B0sDSJL1VQfM3azZGmraqKRGQN/person-wearing-futuristic-yernvoxy-sneak-1773637282841-7182a47f.png",              imageAlt: "Breathable mesh system in action"
            }
          ]}
          ariaLabel="Yernvoxy advanced technology features section"
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardThree
          title="Yernvoxy by the Numbers"
          description="Leading the sneaker industry with innovation, quality, and customer satisfaction."
          tag="Performance"
          tagIcon={TrendingUp}
          tagAnimation="slide-up"
          buttons={[{ text: "Join Our Community", href: "#" }]}
          buttonAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          metrics={[
            { id: "metric-1", icon: Users, title: "Global Community", value: "500K+" },
            { id: "metric-2", icon: Star, title: "Customer Rating", value: "4.9/5" },
            { id: "metric-3", icon: Award, title: "Design Awards", value: "15+" },
            { id: "metric-4", icon: Zap, title: "Markets Served", value: "50+" }
          ]}
          ariaLabel="Yernvoxy brand metrics and achievements"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          title="What Athletes Say"
          description="Join thousands of satisfied customers who've made Yernvoxy their go-to sneaker brand."
          tag="Community"
          tagIcon={Heart}
          tagAnimation="slide-up"
          buttons={[{ text: "Share Your Story", href: "#" }]}
          buttonAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          testimonials={[
            {
              id: "testimonial-1",              name: "Alex Chen",              role: "Professional Athlete",              company: "Elite Sports",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B0sDSJL1VQfM3azZGmraqKRGQN/professional-headshot-of-an-athletic-per-1773637281910-e4716bb2.png"
            },
            {
              id: "testimonial-2",              name: "Jordan Martinez",              role: "Fitness Trainer",              company: "FitLife Gym",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B0sDSJL1VQfM3azZGmraqKRGQN/young-athlete-in-futuristic-sneakers-in--1773637283925-2247e631.png"
            },
            {
              id: "testimonial-3",              name: "Sam Williams",              role: "Sneaker Enthusiast",              company: "Kicks Collective",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B0sDSJL1VQfM3azZGmraqKRGQN/professional-athlete-or-influencer-weari-1773637282696-c6fe78fb.png"
            },
            {
              id: "testimonial-4",              name: "Taylor Brooks",              role: "Urban Explorer",              company: "City Living",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B0sDSJL1VQfM3azZGmraqKRGQN/stylish-person-in-urban-environment-wear-1773637282751-07be4163.png"
            }
          ]}
          ariaLabel="Customer testimonials and reviews for Yernvoxy sneakers"
        />
      </div>

      <div id="social-proof" data-section="social-proof">
        <SocialProofOne
          names={["Nike", "Adidas", "Puma", "New Balance", "Converse", "Reebok", "Jordan", "Vans"]}
          logos={[
            "http://img.b2bpic.net/free-photo/mans-shoe-used-formal-events_1194-638978.jpg",            "http://img.b2bpic.net/free-vector/hand-drawn-track-field-logo-template_23-2149196484.jpg",            "http://img.b2bpic.net/free-vector/creative-panther-logo-template_23-2149208922.jpg",            "http://img.b2bpic.net/free-vector/shoe-logo_126523-793.jpg",            "http://img.b2bpic.net/free-photo/new-sneakers_93675-130455.jpg",            "http://img.b2bpic.net/free-vector/crossfit-motivational-emblem-flat-style_23-2148218136.jpg",            "http://img.b2bpic.net/free-vector/basketball-logo-template_23-2149588950.jpg",            "http://img.b2bpic.net/free-photo/young-male-doing-different-tricks-with-skateboard-park_181624-27965.jpg"
          ]}
          title="Trusted by Industry Leaders"
          description="Yernvoxy collaborates with the world's most innovative athletic brands."
          textboxLayout="default"
          useInvertedBackground={false}
          speed={40}
          showCard={true}
          ariaLabel="Yernvoxy brand partnerships and collaborations"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactFaq
          ctaTitle="Ready to Experience Yernvoxy?"
          ctaDescription="Join our community of innovators and performance-driven athletes."
          ctaButton={{ text: "Shop Now", href: "#products" }}
          ctaIcon={Zap}
          useInvertedBackground={false}
          animationType="slide-up"
          faqs={[
            {
              id: "faq-1",              title: "What makes Yernvoxy different?",              content: "Yernvoxy combines cutting-edge technology with futuristic design. Every sneaker features AI-optimized cushioning, advanced materials, and sustainable manufacturing processes."
            },
            {
              id: "faq-2",              title: "Are Yernvoxy sneakers suitable for athletic performance?",              content: "Absolutely. Yernvoxy sneakers are engineered for both professional athletes and fitness enthusiasts. Our advanced cushioning system provides superior support and comfort."
            },
            {
              id: "faq-3",              title: "What's your return policy?",              content: "We offer a 30-day satisfaction guarantee on all Yernvoxy sneakers. Free returns with prepaid shipping labels included in every package."
            },
            {
              id: "faq-4",              title: "Do you offer international shipping?",              content: "Yes! Yernvoxy ships to over 50 countries worldwide. Shipping rates and delivery times vary by location. Check our shipping page for details."
            },
            {
              id: "faq-5",              title: "How do I care for my Yernvoxy sneakers?",              content: "We recommend gentle cleaning with a soft brush and mild soap. Air dry completely before wearing. Each purchase includes detailed care instructions."
            },
            {
              id: "faq-6",              title: "Are Yernvoxy sneakers eco-friendly?",              content: "We're committed to sustainability. Our sneakers use recycled materials and eco-conscious manufacturing practices. Learn more about our environmental initiatives."
            }
          ]}
          ariaLabel="Yernvoxy contact and frequently asked questions section"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseCard
          logoText="Yernvoxy"
          columns={[
            {
              title: "Products",              items: [
                { label: "Sneaker Collection", href: "#products" },
                { label: "New Releases", href: "#" },
                { label: "Limited Editions", href: "#" },
                { label: "Sale Items", href: "#" }
              ]
            },
            {
              title: "Company",              items: [
                { label: "About Us", href: "#about" },
                { label: "Careers", href: "#" },
                { label: "Press", href: "#" },
                { label: "Blog", href: "#" }
              ]
            },
            {
              title: "Support",              items: [
                { label: "Contact Us", href: "#contact" },
                { label: "FAQ", href: "#" },
                { label: "Shipping Info", href: "#" },
                { label: "Returns", href: "#" }
              ]
            },
            {
              title: "Legal",              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
                { label: "Cookie Policy", href: "#" },
                { label: "Sustainability", href: "#" }
              ]
            }
          ]}
          copyrightText="© 2025 Yernvoxy. All rights reserved. Innovation in every step."
          ariaLabel="Site footer with navigation and company information"
        />
      </div>
    </ThemeProvider>
  );
}
