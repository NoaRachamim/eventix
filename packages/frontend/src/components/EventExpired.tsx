import React from 'react';

const EventExpired = () => {
    return (
        <main className="flex justify-center items-center min-h-[calc(100vh-80px)] px-4 py-8">
            <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full text-center border border-gray-200">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">❌שגיאה</h2>
                <p className="text-gray-600 text-lg mb-4">😕האירוע הזה בוטל או שכבר עבר.</p>
                <p className="text-gray-500 text-sm">
                    מצטערים על אי הנוחות.
                </p>
            </div>
        </main>
    );
};

export default EventExpired;