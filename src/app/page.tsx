"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FeatureCardTwentyFour from '@/components/sections/feature/FeatureCardTwentyFour';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroBillboardTestimonial from '@/components/sections/hero/HeroBillboardTestimonial';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import PricingCardThree from '@/components/sections/pricing/PricingCardThree';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import TextAbout from '@/components/sections/about/TextAbout';
import { MapPin, Scissors, Sparkles, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="smallMedium"
        sizing="largeSmallSizeLargeTitles"
        background="blurBottom"
        cardStyle="glass-depth"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Services",
          id: "#services",
        },
        {
          name: "Gallery",
          id: "#gallery",
        },
        {
          name: "Reviews",
          id: "#reviews",
        },
        {
          name: "Book Now",
          id: "#contact",
        },
      ]}
      logoSrc="http://img.b2bpic.net/free-photo/composition-fathers-day_23-2148101903.jpg"
      logoAlt="AMG Barbershop Logo"
      brandName="AMG Barbershop"
      button={{
        text: "Book Now",
        href: "#contact",
      }}
    />
  </div>

  <div id="home" data-section="home">
      <HeroBillboardTestimonial
      useInvertedBackground={false}
      background={{
        variant: "rotated-rays-animated",
      }}
      title="The Art of Grooming in West Village NYC"
      description="Experience unparalleled precision and style at AMG Barbershop, where classic techniques meet modern trends. Located on Greenwich Ave, we're West Village's premier destination for discerning gentlemen."
      testimonials={[
        {
          name: "Ethan M.",
          handle: "@ethan_nyc",
          testimonial: "AMG Barbershop is a game-changer. The attention to detail is unmatched, and the atmosphere is pure West Village luxury.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/stylish-bearded-male-with-tattooed-arms-dressed-shirt-posing-grey-background_613910-15701.jpg",
        },
        {
          name: "Marcus L.",
          handle: "@marcus_reads",
          testimonial: "Best fade I've ever had. Consistently excellent service and a truly professional team. Highly recommend!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/barber-giving-high-five-client_23-2147737095.jpg",
        },
        {
          name: "David S.",
          handle: "@david_gentleman",
          testimonial: "The hot towel shave is an absolute must-try. Pure relaxation and a flawless finish every time. My go-to spot.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/hairstylist-looking-client-mirror_23-2148242870.jpg",
        },
        {
          name: "Ryan K.",
          handle: "@ryank_media",
          testimonial: "From the moment you walk in, you feel the premium vibe. My haircut is always on point. Worth every penny.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/bearded-barber-holding-scissors-hair-salon_23-2148181950.jpg",
        },
        {
          name: "Chris B.",
          handle: "@chris_b_vlog",
          testimonial: "Consistently a great experience. They truly understand men's grooming. Always leave feeling sharp and confident.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-sexy-handsome-fashion-businessman-model-dressed-elegant-blue-suit-posing-street-background-metrosexual_158538-10444.jpg",
        },
      ]}
      tag="AMG Barbershop"
      buttons={[
        {
          text: "Book Your Appointment",
          href: "#contact",
        },
        {
          text: "Explore Services",
          href: "#services",
        },
      ]}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-man-correcting-grammar-mistakes_23-2150171372.jpg",
          alt: "Client 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/man-white-blouse-posing_23-2148422267.jpg",
          alt: "Client 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/picture-attractive-caucasian-man-with-money-pocket_176420-7260.jpg",
          alt: "Client 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/handsome-man-smiling-with-copy-space_23-2148435784.jpg",
          alt: "Client 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-handsome-man-with-beard-looking-thoughtful-upper-left-corner-imaging-smiling_1258-26774.jpg",
          alt: "Satisfied client portrait",
        },
      ]}
      avatarText="Trusted by 795+ gentlemen"
      imageSrc="http://img.b2bpic.net/free-photo/flat-lay-composition-shaving-objects_23-2148121960.jpg"
      imageAlt="Luxurious barbershop interior with empty barber chair"
      mediaAnimation="opacity"
      marqueeItems={[
        {
          type: "text",
          text: "Premium Cuts",
        },
        {
          type: "text-icon",
          text: "West Village's Finest",
          icon: MapPin,
        },
        {
          type: "text",
          text: "Luxury Grooming",
        },
        {
          type: "text-icon",
          text: "Expert Barbers",
          icon: Scissors,
        },
        {
          type: "text",
          text: "Unforgettable Experience",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={false}
      tag="Our Legacy"
      title="Craftsmanship & Community in the Heart of Greenwich Village"
      description="Nestled on the iconic Greenwich Ave, AMG Barbershop is more than just a place for a haircut – it's a sanctuary for modern gentlemen seeking impeccable style and a touch of classic sophistication. With roots deeply embedded in the vibrant West Village culture, we pride ourselves on a tradition of precision, artistry, and a personalized experience for every client. Our barbers are masters of their craft, blending time-honored techniques with contemporary trends to ensure you always leave looking and feeling your best."
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardTwentyFour
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "s1",
          title: "Precision Haircuts",
          author: "Master Barbers",
          description: "Our signature haircuts are tailored to your unique style and head shape, ensuring a sharp, confident look.",
          tags: [
            "Classic",
            "Modern",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/woman-wiping-head-customer-salon_23-2147737057.jpg",
          imageAlt: "Precision haircut in progress",
        },
        {
          id: "s2",
          title: "Expert Beard Trims",
          author: "Grooming Specialists",
          description: "From a simple tidy-up to a full restyle, our beard services define and enhance your facial hair.",
          tags: [
            "Beard Care",
            "Shaping",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/young-man-getting-his-beard-styled-barber_23-2148985718.jpg",
          imageAlt: "Expert beard trim",
        },
        {
          id: "s3",
          title: "Flawless Fades",
          author: "Fade Artists",
          description: "Achieve a seamless transition and a clean, contemporary edge with our perfectly executed fade techniques.",
          tags: [
            "Skin Fade",
            "Taper",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-orange-trimmer-black-gloves_23-2148257058.jpg",
          imageAlt: "Flawless fade haircut",
        },
        {
          id: "s4",
          title: "Luxurious Hot Towel Shaves",
          author: "Traditional Shave Experts",
          description: "Indulge in the ultimate relaxation with a classic hot towel shave, leaving your skin incredibly smooth.",
          tags: [
            "Relaxation",
            "Smooth Skin",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/foam-wooden-bowl-white-folded-towel-with-shaving-brush-razor-against-blue-background_23-2148088327.jpg",
          imageAlt: "Luxurious hot towel shave",
        },
        {
          id: "s5",
          title: "Crisp Shape Ups",
          author: "Detail Oriented Barbers",
          description: "Refine your existing cut with a meticulous shape up, ensuring sharp lines and a polished finish.",
          tags: [
            "Edges",
            "Clean Lines",
          ],
          imageSrc: "http://img.b2bpic.net/free-vector/flat-man-wearing-adjustable-medical-mask-strap_23-2148805988.jpg",
          imageAlt: "Crisp shape up",
        },
        {
          id: "s6",
          title: "Stylish Buzz Cuts",
          author: "Efficient Stylists",
          description: "For a clean, low-maintenance look, our buzz cuts offer precision and consistency.",
          tags: [
            "Minimalist",
            "Uniform",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/horizontal-shot-tired-male-barber-with-tattoo-arm-fuzzy-ginger-beard-closing-eyes-feeling-sleepy-exhausted-after-hard-work-day-posing-isolated-against-blank-wall_343059-1680.jpg",
          imageAlt: "Stylish buzz cut",
        },
      ]}
      title="Masterful Services, Tailored for You"
      description="From sharp fades to relaxing hot towel shaves, our expert barbers deliver perfection with every cut, ensuring a premium experience unique to West Village."
      tag="Our Expertise"
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "plan-haircut",
          name: "The Signature Cut",
          price: "$60",
          features: [
            "Precision Haircut",
            "Consultation",
            "Styling Finish",
            "Neckline Shave",
          ],
          buttons: [
            {
              text: "Book Haircut",
              href: "#contact",
            },
          ],
        },
        {
          id: "plan-beardtrim",
          name: "Beard & Groom",
          price: "$40",
          features: [
            "Expert Beard Trim",
            "Shaping & Line-Up",
            "Beard Oil Application",
            "Hot Towel Finish",
          ],
          buttons: [
            {
              text: "Book Beard Trim",
              href: "#contact",
            },
          ],
        },
        {
          id: "plan-shave",
          name: "Luxury Shave",
          price: "$75",
          features: [
            "Traditional Hot Towel Shave",
            "Pre-Shave Prep",
            "Aftershave Treatment",
            "Facial Massage",
          ],
          buttons: [
            {
              text: "Book Shave",
              href: "#contact",
            },
          ],
          badge: "Signature",
          badgeIcon: Sparkles,
        },
        {
          id: "plan-fade",
          name: "The Flawless Fade",
          price: "$70",
          features: [
            "Custom Fade Style",
            "Precision Blending",
            "Edge-Up & Taper",
            "Styling Advice",
          ],
          buttons: [
            {
              text: "Book Fade",
              href: "#contact",
            },
          ],
        },
        {
          id: "plan-combo",
          name: "Cut & Beard Combo",
          price: "$90",
          features: [
            "Precision Haircut",
            "Expert Beard Trim",
            "Hot Towel Finish",
            "Complete Styling",
          ],
          buttons: [
            {
              text: "Book Combo",
              href: "#contact",
            },
          ],
          badge: "Best Value",
          badgeIcon: Star,
        },
        {
          id: "plan-buzz",
          name: "The Clean Buzz",
          price: "$45",
          features: [
            "Uniform Buzz Cut",
            "Precision Edges",
            "Neckline Trim",
            "Quick & Fresh",
          ],
          buttons: [
            {
              text: "Book Buzz Cut",
              href: "#contact",
            },
          ],
        },
      ]}
      title="Our Services & Pricing"
      description="Discover our comprehensive range of premium grooming services. Excellence comes with a clear, transparent price."
      tag="Transparency"
    />
  </div>

  <div id="gallery" data-section="gallery">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Classic Fade",
          price: "Starting at $60",
          imageSrc: "http://img.b2bpic.net/free-photo/passion_1385-781.jpg",
          imageAlt: "Classic fade haircut",
        },
        {
          id: "p2",
          name: "Textured Crop",
          price: "Starting at $60",
          imageSrc: "http://img.b2bpic.net/free-photo/fashion-pretty-woman-walking-through-streets-old-city_158595-2783.jpg",
          imageAlt: "Textured crop haircut",
        },
        {
          id: "p3",
          name: "Pompadour Perfected",
          price: "Starting at $60",
          imageSrc: "http://img.b2bpic.net/free-photo/hipster-handsome-blonde-man-guy-stylish-summer-clothes-street_158595-2643.jpg",
          imageAlt: "Perfected pompadour hairstyle",
        },
        {
          id: "p4",
          name: "Sharp Beard Line-Up",
          price: "Starting at $40",
          imageSrc: "http://img.b2bpic.net/free-photo/developer-worried-by-conscious-artificial-intelligence-dooming-humanity-closeup_482257-93603.jpg",
          imageAlt: "Sharp beard line-up",
        },
        {
          id: "p5",
          name: "Modern Slick Back",
          price: "Starting at $60",
          imageSrc: "http://img.b2bpic.net/free-photo/barber-styling-hair-customer-with-mousse_23-2147778801.jpg",
          imageAlt: "Modern slick back hairstyle",
        },
        {
          id: "p6",
          name: "Hot Towel Shave Finish",
          price: "Starting at $75",
          imageSrc: "http://img.b2bpic.net/free-photo/hair-salon-chair-with-towel-armchair_23-2148242777.jpg",
          imageAlt: "Smooth finish after a hot towel shave",
        },
      ]}
      title="Signature Styles & Cuts"
      description="A glimpse into the precision and artistry that defines an AMG Barbershop experience. Your next look starts here."
      tag="Our Portfolio"
    />
  </div>

  <div id="reviews" data-section="reviews">
      <TestimonialCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Alexander P.",
          role: "Financial Analyst",
          company: "Wall Street",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-blond-bearded-male-dressed-black-leather-jacket_613910-11927.jpg",
          imageAlt: "Client Alexander P.",
        },
        {
          id: "t2",
          name: "Benjamin C.",
          role: "Software Engineer",
          company: "Tech Innovators",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/businessman-using-mobile-phone-communication-technology_53876-16014.jpg",
          imageAlt: "Client Benjamin C.",
        },
        {
          id: "t3",
          name: "Julian T.",
          role: "Art Director",
          company: "Creative Minds",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-man-barbershop_23-2148506244.jpg",
          imageAlt: "Client Julian T.",
        },
        {
          id: "t4",
          name: "Noah R.",
          role: "Architect",
          company: "Urban Designs",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/black-businessman-happy-expression_1194-2596.jpg",
          imageAlt: "Client Noah R.",
        },
        {
          id: "t5",
          name: "William H.",
          role: "Entrepreneur",
          company: "Startup Ventures",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-handsome-fashion-businessman-model-dressed-elegant-checkered-suit-posing-street_158538-14041.jpg",
          imageAlt: "Client William H.",
        },
      ]}
      title="Over 795+ 5-Star Reviews Can't Be Wrong"
      description="Our clients speak for themselves. Discover why AMG Barbershop is the most trusted name in West Village grooming, consistently delivering exceptional service and results."
      tag="Client Feedback"
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Google Reviews",
        "4.9 Star Rating",
        "795+ Satisfied Clients",
        "West Village Favorite",
      ]}
      title="Trusted by the West Village Community"
      description="Our commitment to excellence is reflected in every satisfied client, solidifying our reputation as a top-tier grooming destination."
      tag="Our Reputation"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Book Your Experience"
      title="Visit Us or Book Your Next Cut"
      description="Located in the heart of West Village, AMG Barbershop is ready to welcome you. Schedule your appointment online or find us on the map for an unforgettable grooming experience. Call us at (718) 612-2184."
      imageSrc="http://img.b2bpic.net/free-photo/watercolor-city-illustrated_23-2151768897.jpg"
      imageAlt="Google Maps location of AMG Barbershop"
      mediaAnimation="opacity"
      mediaPosition="right"
      inputPlaceholder="Enter your preferred time & date"
      buttonText="Request Booking"
      termsText="By clicking Request Booking you're confirming that you agree with our Terms and Conditions. You can also reach us via Instagram."
      onSubmit={(email) => console.log(email)}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="AMG Barbershop"
      columns={[
        {
          title: "Services",
          items: [
            {
              label: "Haircuts",
              href: "#services",
            },
            {
              label: "Beard Trims",
              href: "#services",
            },
            {
              label: "Hot Towel Shaves",
              href: "#services",
            },
            {
              label: "Fades",
              href: "#services",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Gallery",
              href: "#gallery",
            },
            {
              label: "Reviews",
              href: "#reviews",
            },
            {
              label: "Book Now",
              href: "#contact",
            },
          ],
        },
        {
          title: "Contact",
          items: [
            {
              label: "117 Greenwich Ave, NYC",
              href: "#contact",
            },
            {
              label: "(718) 612-2184",
              href: "tel:+17186122184",
            },
            {
              label: "Instagram",
              href: "https://www.instagram.com/amgbarbershopnyc",
            },
          ],
        },
      ]}
      copyrightText="© 2024 AMG Barbershop. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
