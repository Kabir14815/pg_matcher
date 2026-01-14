import React, { useState } from 'react';
import { PlusCircle, Search } from 'lucide-react';

const ListingForm = ({ onAddListing }) => {
    const [formData, setFormData] = useState({
        pgName: '',
        location: '',
        priceNoFood: '',
        priceFood: '',
        contact: '',
        type: 'boys',
        description: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Validation could go here
        onAddListing(formData);
        // Reset form
        setFormData({
            pgName: '',
            location: '',
            priceNoFood: '',
            priceFood: '',
            contact: '',
            type: 'boys',
            description: ''
        });
        alert('PG Listed Successfully!');
    };

    return (
        <section className="list-your-pg" id="list-pg">
            <div className="container">
                <div className="section-header">
                    <span className="section-tag">For Owners</span>
                    <h2 className="section-title">List Your PG for Free</h2>
                    <p className="section-subtitle">Reach thousands of students and professionals directly. Zero commission, direct connection.</p>
                </div>

                <form className="pg-form" onSubmit={handleSubmit}>
                    <div className="form-grid">
                        <div className="form-group">
                            <label className="form-label" htmlFor="pgName">PG / Property Name</label>
                            <input 
                                type="text" 
                                id="pgName" 
                                name="pgName" 
                                className="form-input" 
                                placeholder="e.g. Sharma PG House" 
                                required 
                                value={formData.pgName}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="pgLocation">Location / Area</label>
                            <div className="input-with-icon">
                                <Search className="input-icon" size={18} />
                                <input 
                                    type="text" 
                                    id="pgLocation" 
                                    name="location" 
                                    className="form-input" 
                                    placeholder="e.g. Sector 22, Chandigarh" 
                                    required 
                                    value={formData.location}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="priceNoFood">Monthly Rent (Without Food)</label>
                            <input 
                                type="number" 
                                id="priceNoFood" 
                                name="priceNoFood" 
                                className="form-input" 
                                placeholder="e.g. 500" 
                                required 
                                value={formData.priceNoFood}
                                onChange={handleChange}
                            />
                            <small className="form-hint">Mentioning 500 options attracts more views</small>
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="priceFood">Monthly Rent (With Food)</label>
                            <input 
                                type="number" 
                                id="priceFood" 
                                name="priceFood" 
                                className="form-input" 
                                placeholder="e.g. 3500" 
                                value={formData.priceFood}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="contactNumber">Contact Number</label>
                            <input 
                                type="tel" 
                                id="contactNumber" 
                                name="contact" 
                                className="form-input" 
                                placeholder="e.g. 9876543210" 
                                required 
                                value={formData.contact}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="pgType">PG Type</label>
                            <select 
                                id="pgType" 
                                name="type" 
                                className="form-select" 
                                value={formData.type}
                                onChange={handleChange}
                            >
                                <option value="boys">Boys</option>
                                <option value="girls">Girls</option>
                                <option value="coed">Co-ed</option>
                            </select>
                        </div>

                        <div className="form-group full-width">
                            <label className="form-label" htmlFor="pgDescription">Description & Amenities</label>
                            <textarea 
                                id="pgDescription" 
                                name="description" 
                                className="form-textarea" 
                                placeholder="e.g. WiFi, AC, Geyser, Near Bus Stand..." 
                                rows="3"
                                value={formData.description}
                                onChange={handleChange}
                            ></textarea>
                        </div>

                        <div className="form-group full-width">
                            <button type="submit" className="btn btn-primary btn-large width-full">
                                <PlusCircle className="btn-icon" />
                                Post Listing Now
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </section>
    );
};

export default ListingForm;
