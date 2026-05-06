import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const Reviews = () => {
  const [showFallback, setShowFallback] = useState(false);

  const reviews = [
    {
      id: 1,
      author: "Rajesh Kumar",
      rating: 5,
      text:
        "The structural integrity and acoustic performance are genuinely unmatched. A masterpiece of engineering for our home.",
      role: "Homeowner",
    },
    {
      id: 2,
      author: "Priya Sharma",
      rating: 5,
      text:
        "Architecturally stunning. The slim profiles allowed us to maximize views without compromising efficiency.",
      role: "Architect",
    },
    {
      id: 3,
      author: "Amit Patel",
      rating: 5,
      text:
        "From consultation to final installation, everything was smooth and professional.",
      role: "Developer",
    },
  ];

  useEffect(() => {
    let loaded = false;

    const widgetId =
      "JFWebsiteWidget-019dfbdf580d727ab82f6b583b8e259c9d17";
    const scriptId = "jf-widget-script";

    const existingScript = document.querySelector(`#${scriptId}`);

    if (existingScript) {
      loaded = true;
      setShowFallback(false);
      return;
    }

    const script = document.createElement("script");
    script.id = scriptId;
    script.src =
      "https://www.jotform.com/website-widgets/embed/019dfbdf580d727ab82f6b583b8e259c9d17";
    script.async = true;

    script.onload = () => {
      loaded = true;
      setShowFallback(false);
    };

    script.onerror = () => {
      setShowFallback(true);
    };

    document.body.appendChild(script);

    const timer = setTimeout(() => {
      const widgetContainer = document.getElementById(widgetId);

      if (!loaded || !widgetContainer || widgetContainer.children.length === 0) {
        setShowFallback(true);
      }
    }, 6000);

    return () => {
      clearTimeout(timer);
    };
  }, []);

  return (
    <section className="py-16 sm:py-20 lg:py-32 bg-white dark:bg-[#050505] relative overflow-hidden transition-colors duration-300">
      
      {/* Background Shape */}
      <div className="absolute top-0 right-0 w-[50vw] h-full bg-gray-50 dark:bg-white/[0.02] rounded-l-[100px] z-0 hidden md:block"></div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-12 lg:gap-16 items-center">

          {/* LEFT CONTENT */}
          <div className="lg:col-span-4 text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-4 mb-4">
              <div className="w-12 h-[1px] bg-primary"></div>
              <span className="text-primary font-bold tracking-[0.2em] uppercase text-xs sm:text-sm">
                Testimonials
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-secondary dark:text-white leading-tight mb-6">
              Client <br />
              <span className="text-gray-400 dark:text-gray-600 italic">
                Perspectives.
              </span>
            </h2>

            {/* Rating Box */}
            <div className="flex items-center justify-center lg:justify-start gap-3 mt-6 sm:mt-8 p-4 sm:p-6 bg-white dark:bg-[#0a0a0a] shadow-xl rounded-2xl border border-gray-100 dark:border-white/5 inline-flex">
              <span className="text-3xl sm:text-4xl font-extrabold text-secondary dark:text-white">
                4.9
              </span>
              <div>
                <div className="flex text-primary mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-gray-500 text-[10px] sm:text-xs font-bold uppercase tracking-wider">
                  Google Reviews
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="lg:col-span-8">

            {/* Jotform Widget */}
            {!showFallback && (
              <div
                id="JFWebsiteWidget-019dfbdf580d727ab82f6b583b8e259c9d17"
                className="w-full min-h-[400px] sm:min-h-[500px]"
              ></div>
            )}

            {/* FALLBACK REVIEWS */}
            {showFallback && (
              <div className="flex overflow-x-auto hide-scrollbar gap-6 sm:gap-8 pb-8 snap-x snap-mandatory scroll-smooth">
                {reviews.map((review, index) => (
                  <motion.div
                    key={review.id}
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    className="min-w-[260px] sm:min-w-[300px] md:min-w-[400px] bg-white dark:bg-[#0a0a0a] p-6 sm:p-8 lg:p-10 rounded-3xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] border border-gray-100 dark:border-white/5 snap-center relative group"
                  >

                    {/* Quote Icon */}
                    <Quote className="absolute top-6 sm:top-8 right-6 sm:right-8 w-10 sm:w-12 h-10 sm:h-12 text-gray-100 dark:text-white/[0.02] group-hover:text-primary/10 transition-colors duration-500" />

                    {/* Stars */}
                    <div className="flex text-primary mb-6 sm:mb-8">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>

                    {/* Review Text */}
                    <p className="text-gray-600 dark:text-gray-400 text-base sm:text-lg leading-relaxed mb-8 sm:mb-10 font-light relative z-10">
                      "{review.text}"
                    </p>

                    {/* Author */}
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-secondary dark:bg-white dark:text-secondary text-white rounded-full flex items-center justify-center font-bold text-base sm:text-lg">
                        {review.author.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-bold text-secondary dark:text-white text-sm sm:text-base">
                          {review.author}
                        </h4>
                        <span className="text-[10px] sm:text-xs text-gray-500 uppercase tracking-widest">
                          {review.role}
                        </span>
                      </div>
                    </div>

                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
