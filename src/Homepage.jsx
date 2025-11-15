import React, { useEffect, useState } from 'react';
// 1. Import tools for fetching data (getting documents)
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebaseConfig';

function Homepage() {
    const [listings, setListings] = useState([]);
    const [loading, setLoading] = useState(true);

    // Use useEffect to run the data fetching only once when the page loads
    useEffect(() => {
        const fetchListings = async () => {
            try {
                // FIREBASE ACTION: Query the 'listings' collection
                const querySnapshot = await getDocs(collection(db, "listings"));
                
                // Map the results into a clean array of objects
                const items = querySnapshot.docs.map(doc => ({ 
                    id: doc.id, // Store the document ID (important for transactions later)
                    ...doc.data() 
                }));
                
                setListings(items);

            } catch (error) {
                console.error("Error fetching listings:", error);
                alert("Could not load listings.");
            } finally {
                setLoading(false);
            }
        };

        fetchListings();
    }, []); // Empty array means this runs only on component mount

    if (loading) {
        return <p style={{ padding: '20px' }}>Loading marketplace items...</p>;
    }

    return (
        <div style={{ padding: '20px' }}>
            <h2>Available Parts and Equipment ({listings.length})</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
                {listings.length > 0 ? (
                    listings.map(item => (
                        // Display each listing in a card format
                        <div key={item.id} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px' }}>
                            <h3 style={{ marginBottom: '5px' }}>{item.name}</h3>
                            <p><strong>{item.type}</strong> | Status: **{item.status}**</p>
                            <p style={{ fontWeight: 'bold', fontSize: '1.2em' }}>${item.price} {item.type === 'Rental' ? '/ day' : ''}</p>
                            {/* In a real app, this link would go to ListingDetail.jsx */}
                            <a href={`/listing/${item.id}`} style={{ display: 'inline-block', marginTop: '10px' }}>View Details</a>
                        </div>
                    ))
                ) : (
                    <p>No items found in the marketplace.</p>
                )}
            </div>
        </div>
    );
}

export default Homepage;