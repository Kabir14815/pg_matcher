import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Minus, Plus } from 'lucide-react';

const BookingWidget = () => {
    const navigate = useNavigate();
    const [location, setLocation] = useState('');
    const [checkIn, setCheckIn] = useState('');
    const [checkOut, setCheckOut] = useState('');
    const [guests, setGuests] = useState(1);
    const [guestOpen, setGuestOpen] = useState(false);

    const handleSearch = () => {
        if (!location) {
             // If no location, just go to listings (or maybe alert to enter location?)
             // Let's allow empty search to show all
        }
        navigate(`/listings?location=${encodeURIComponent(location)}&guests=${guests}`);
    };

    return (
        <div className="booking-widget">
            <div className="search-bar">
                {/* Location Input */}
                <div className="search-field location-field">
                    <label>Where</label>
                    <input 
                        type="text" 
                        placeholder="Search destinations" 
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                    />
                </div>
                
                <div className="divider"></div>

                {/* Check-In */}
                <div className="search-field date-field">
                    <label>Check in</label>
                    <input 
                        type="date" 
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                    />
                </div>

                <div className="divider"></div>

                {/* Check-Out */}
                <div className="search-field date-field">
                    <label>Check out</label>
                    <input 
                        type="date" 
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                    />
                </div>

                <div className="divider"></div>

                {/* Guests */}
                <div className="search-field guest-field" onClick={() => setGuestOpen(!guestOpen)}>
                    <label>Who</label>
                    <div className="guest-display">
                        {guests === 0 ? 'Add guests' : `${guests} guest${guests > 1 ? 's' : ''}`}
                    </div>
                    
                    {guestOpen && (
                        <div className="guest-popup" onClick={(e) => e.stopPropagation()}>
                            <div className="guest-row">
                                <div className="guest-label">
                                    <span>Guests</span>
                                    <small>Ages 13 or above</small>
                                </div>
                                <div className="guest-controls">
                                    <button 
                                        className="guest-btn" 
                                        disabled={guests <= 1}
                                        onClick={() => setGuests(g => Math.max(1, g - 1))}
                                    >
                                        <Minus size={14} />
                                    </button>
                                    <span>{guests}</span>
                                    <button 
                                        className="guest-btn"
                                        onClick={() => setGuests(g => g + 1)}
                                    >
                                        <Plus size={14} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Search Button */}
                <div className="search-btn-container">
                    <button className="search-btn" onClick={handleSearch}>
                        <Search size={20} />
                        <span className="search-text-mobile">Search</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BookingWidget;
