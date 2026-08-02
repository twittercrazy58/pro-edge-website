import React from 'react';
import { motion } from 'framer-motion';
import { Ghost, ArrowLeft } from 'lucide-react'; // Using Lucide for a themed icon

/**
 * 404 Not Found Page Component
 * Provides a clear message, relevant navigation, and consistent styling.
 */
export default function NotFoundPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 text-center px-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="max-w-md w-full p-8 bg-white rounded-xl shadow-2xl border border-gray-100"
            >
                <div className="text-blue-600 mb-8">
                    <Ghost className="w-20 h-20 mx-auto animate-bounce-slow" /> {/* Fun, relevant icon */}
                </div>

                <h1 className="text-8xl font-extrabold text-gray-900 mb-4">
                    404
                </h1>

                <h2 className="text-3xl font-semibold text-gray-800 mb-4">
                    Page Not Found
                </h2>

                <p className="text-lg text-gray-600 mb-8">
                    Uh oh! The page you're looking for seems to have vanished. It might be a broken link or the content was moved.
                </p>

                {/* Navigation Options */}
                <div className="flex flex-col space-y-4">
                    {/* Link back to the main landing page */}
                    <a
                        href="/"
                        className="flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition duration-300 shadow-md"
                    >
                        <ArrowLeft className="w-5 h-5" />
                        Go Back Home
                    </a>
                    
                    {/* Link to a helpful area, like the FAQ or Contact */}
                    <a
                        href="/#faq"
                        className="px-6 py-3 text-gray-700 border border-gray-300 rounded-lg font-semibold hover:bg-gray-100 transition duration-300"
                    >
                        Check Our FAQ
                    </a>
                </div>
            </motion.div>
        </div>
    );
}