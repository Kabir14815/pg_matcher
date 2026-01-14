import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import ListingForm from '../components/Listings/ListingForm';
import ListingGrid from '../components/Listings/ListingGrid';

const Listings = () => {
    const [listings, setListings] = useState([]);
    const [filteredListings, setFilteredListings] = useState([]);
    const { search } = useLocation();

    useEffect(() => {
        // Load listings from local storage on mount
        const savedListings = localStorage.getItem('pgListings');
        let parsedListings = [];
        if (savedListings) {
            parsedListings = JSON.parse(savedListings);
            setListings(parsedListings);
        }
        window.scrollTo(0, 0);
    }, []);

    // Filter effect
    useEffect(() => {
        const params = new URLSearchParams(search);
        const locationQuery = params.get('location');

        if (locationQuery && listings.length > 0) {
            const filtered = listings.filter(item => 
                item.location.toLowerCase().includes(locationQuery.toLowerCase()) ||
                item.pgName.toLowerCase().includes(locationQuery.toLowerCase())
            );
            setFilteredListings(filtered);
        } else {
            setFilteredListings(listings);
        }
    }, [search, listings]);

    const addListing = (newListingData) => {
        const listing = {
            id: Date.now(),
            date: new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'short' }),
            ...newListingData
        };

        const updatedListings = [listing, ...listings];
        setListings(updatedListings);
        // Also update filtered just in case (though effect handles it)
        setFilteredListings(updatedListings);
        localStorage.setItem('pgListings', JSON.stringify(updatedListings));
    };

    return (
        <main style={{ paddingTop: '80px' }}>
            {/* Show filter message if searching */}
            {new URLSearchParams(search).get('location') && (
                <div className="container" style={{ marginTop: '1rem' }}>
                    <p>Results for "<strong>{new URLSearchParams(search).get('location')}</strong>"</p>
                </div>
            )}
            <ListingForm onAddListing={addListing} />
            <ListingGrid listings={filteredListings} />
        </main>
    );
};

export default Listings;
