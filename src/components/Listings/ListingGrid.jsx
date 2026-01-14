import React from 'react';
import { MapPin, Phone } from 'lucide-react';

const ListingGrid = ({ listings }) => {
    return (
        <section className="user-listings" id="user-listings">
            <div className="container">
                <div className="section-header">
                    <span className="section-tag">Fresh Listings</span>
                    <h2 className="section-title">Direct from Owners</h2>
                    <p className="section-subtitle">Browse PGs and rooms listed directly by owners. No middlemen.</p>
                </div>

                {listings.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-icon">📝</div>
                        <h3>No listings yet</h3>
                        <p>Be the first one to list your property!</p>
                    </div>
                ) : (
                    <div className="listings-grid">
                        {listings.map(listing => (
                            <div className="listing-card" key={listing.id}>
                                <div className="listing-header">
                                    <span className={`listing-badge ${listing.type}`}>{listing.type} PG</span>
                                    <span className="listing-date">{listing.date}</span>
                                </div>
                                <h3 className="listing-title">{listing.pgName}</h3>
                                <div className="listing-location">
                                    <MapPin size={16} />
                                    {listing.location}
                                </div>
                                <div className="listing-price-box">
                                    <div className="price-item">
                                        <span className="price-label">Room Only</span>
                                        <span className="price-value">₹{listing.priceNoFood}<small>/mo</small></span>
                                    </div>
                                    {listing.priceFood && (
                                        <div className="price-item highlight">
                                            <span className="price-label">With Food</span>
                                            <span className="price-value">₹{listing.priceFood}<small>/mo</small></span>
                                        </div>
                                    )}
                                </div>
                                <p className="listing-desc">{listing.description}</p>
                                <a href={`tel:${listing.contact}`} className="btn btn-outline width-full">
                                    <Phone size={16} />
                                    Call Owner
                                </a>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};

export default ListingGrid;
