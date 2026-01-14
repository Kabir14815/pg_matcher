import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
    {
        id: 1,
        rating: 5,
        text: "Found a 1-day PG for my interview in Delhi instantly! The process was so smooth. Highly recommend for anyone who needs quick accommodation.",
        author: "Arun Kumar",
        role: "Software Engineer",
        initial: "A"
    },
    {
        id: 2,
        rating: 5,
        text: "The roommate matching feature is amazing. Found someone with similar lifestyle and budget within a day. We've been sharing for 6 months now!",
        author: "Priya Sharma",
        role: "Marketing Executive",
        initial: "P"
    },
    {
        id: 3,
        rating: 5,
        text: "Zero brokerage saved me ₹15,000! Direct contact with owners and verified listings made the entire process trustworthy and transparent.",
        author: "Rahul Verma",
        role: "MBA Student",
        initial: "R"
    },
    {
        id: 4,
        rating: 5,
        text: "Used it for my UPSC exam stay. The 1-day PG option is a game-changer. Clean room, safe neighborhood, and very affordable. Perfect!",
        author: "Sneha Patel",
        role: "UPSC Aspirant",
        initial: "S"
    }
];

const Testimonials = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [cardsPerView, setCardsPerView] = useState(window.innerWidth > 768 ? 2 : 1);

    useEffect(() => {
        const handleResize = () => {
            setCardsPerView(window.innerWidth > 768 ? 2 : 1);
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const totalSlides = Math.ceil(testimonials.length / cardsPerView);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % totalSlides);
        }, 5000);
        return () => clearInterval(interval);
    }, [totalSlides]);

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % totalSlides);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
    };

    return (
        <section className="testimonials" id="testimonials">
            <div className="container">
                <div className="section-header">
                    <span className="section-tag">What Users Say</span>
                    <h2 className="section-title">Trusted by Thousands</h2>
                    <p className="section-subtitle">Real stories from real users who found their perfect stay with us.</p>
                </div>
                <div className="testimonials-slider">
                    <div 
                        className="testimonial-track" 
                        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                    >
                        {/* We need to group logic differently ideally, but for simplicity let's map */}
                         {/* 
                           To properly replicate the original sliding behavior (2 cards per view sliding by group or 1 by 1), 
                           React approach is slightly different. Given the CSS structure, let's keep it simple.
                           The original CSS calculates offset based on card width. 
                           Here simpler is: render all cards, but track translates.
                        */}
                        {testimonials.map((testimonial) => (
                            <div className="testimonial-card" key={testimonial.id}>
                                <div className="testimonial-rating">⭐⭐⭐⭐⭐</div>
                                <p className="testimonial-text">"{testimonial.text}"</p>
                                <div className="testimonial-author">
                                    <div className="author-avatar">{testimonial.initial}</div>
                                    <div className="author-info">
                                        <span className="author-name">{testimonial.author}</span>
                                        <span className="author-role">{testimonial.role}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="testimonial-controls">
                        <button className="testimonial-btn prev" aria-label="Previous testimonial" onClick={prevSlide}>
                            <ChevronLeft />
                        </button>
                        <div className="testimonial-dots">
                            {Array.from({ length: totalSlides }).map((_, idx) => (
                                <span 
                                    key={idx} 
                                    className={`dot ${idx === currentIndex ? 'active' : ''}`}
                                    onClick={() => setCurrentIndex(idx)}
                                ></span>
                            ))}
                        </div>
                        <button className="testimonial-btn next" aria-label="Next testimonial" onClick={nextSlide}>
                            <ChevronRight />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
