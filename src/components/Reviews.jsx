import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const Reviews = () => {
  const [widgetLoaded, setWidgetLoaded] = useState(false);
  const [showFallback, setShowFallback] = useState(false);

  const reviews = [
    {
      id: 1,
      author: "Rajesh Kumar",
      rating: 5,
      text: "The structural integrity and acoustic performance are genuinely unmatched. A masterpiece of engineering for our home.",
      role: "Homeowner",
    },
    {
      id: 2,
      author: "Priya Sharma",
      rating: 5,
      text: "Architecturally stunning. The slim profiles allowed us to maximize views without compromising efficiency.",
      role: "Architect",
    },
    {
      id: 3,
      author: "Amit Patel",
      rating: 5,
      text: "From consultation to final installation, everything was smooth and professional.",
      role: "Developer",
    },
  ];

  useEffect(() => {
    let timer;

    const widgetId = "019dfbdf580d727ab82f6b583b8e259c9d17";
    const scriptId = "jf-widget-script";
    const widgetContainerId = `JFWebsiteWidget-${widgetId}`;

    const checkWidgetLoaded = () => {
      const iframe = document.querySelector(
        `#${widgetContainerId} iframe, iframe[src*="jotform"]`
      );

      if (iframe) {
        setWidgetLoaded(true);
        setShowFallback(false);
        return true;
      }

      return false;
    };

    const loadScript = () => {
      const existingScript = document.querySelector(`#${scriptId}`);

      if (existingScript) {
        setTimeout(() => {
          if (!checkWidgetLoaded()) {
            setShowFallback(true);
          }
        }, 3000);
        return;
      }

      const script = document.createElement("script");
      script.id = scriptId;
      script.src =
        "https://www.jotform.com/website-widgets/embed/019dfbdf580d727ab82f6b583b8e259c9d17";
      script.async = true;

      script.onload = () => {
        setWidgetLoaded(true);
        setShowFallback(false);

        timer = setTimeout(() => {
          if (!checkWidgetLoaded()) {
            setShowFallback(true);
          }
        }, 5000);
      };

      script.onerror = () => {
        setWidgetLoaded(false);
        setShowFallback(true);
      };

      document.body.appendChild(script);
    };

    loadScript();

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, []);

  return (
    <section className="py-32 bg-white dark:bg-[#050505] relative overflow-hidden transition-colors duration-300">
      <div className="absolute top-0 right-0 w-[50vw] h-full bg-gray-50 dark:bg-white/[0.02] rounded-l-[100px] z-0 hidden lg:block"></div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-[1px] bg-primary"></div>
              <span className="text-primary font-bold tracking-[0.2em] uppercase text-sm">
                Testimonials
              </span>
            </div>

            <h2 className="text-5xl font-extrabold text-secondary dark:text-white leading-tight mb-6">
              Client <br />
              <span className="text-gray-400 dark:text-gray-600 italic">
                Perspectives.
              </span>
            </h2>

            <div className="flex items-center gap-3 mt-8 p-6 bg-white dark:bg-[#0a0a0a] shadow-xl rounded-2xl border border-gray-100 dark:border-white/5 inline-flex">
              <span className="text-4xl font-extrabold text-secondary dark:text-white">
                4.9
              </span>
              <div>
                <div className="flex text-primary mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-gray-500 text-xs font-bold uppercase tracking-wider">
                  Google Reviews
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            {!showFallback && (
              <div
                id="JFWebsiteWidget-019dfbdf580d727ab82f6b583b8e259c9d17"
                className="w-full min-h-[500px]"
              ></div>
            )}

            {showFallback && (
              <div className="flex overflow-x-auto hide-scrollbar gap-8 pb-8 snap-x">
                {reviews.map((review, index) => (
                  <motion.div
                    key={review.id}
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    className="min-w-[300px] md:min-w-[400px] bg-white dark:bg-[#0a0a0a] p-10 rounded-3xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] border border-gray-100 dark:border-white/5 snap-center relative group"
                  >
                    <Quote className="absolute top-10 right-10 w-12 h-12 text-gray-100 dark:text-white/[0.02] group-hover:text-primary/10 transition-colors duration-500" />

                    <div className="flex text-primary mb-8">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>

                    <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed mb-10 font-light relative z-10">
                      "{review.text}"
                    </p>

                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-secondary dark:bg-white dark:text-secondary text-white rounded-full flex items-center justify-center font-bold text-lg">
                        {review.author.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-bold text-secondary dark:text-white">
                          {review.author}
                        </h4>
                        <span className="text-xs text-gray-500 uppercase tracking-widest">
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
