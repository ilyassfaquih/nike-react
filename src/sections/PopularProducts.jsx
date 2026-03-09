import React from 'react';

const PopularProducts = () => {
    return (
        <section id="products" className="max-container max-sm:mt-12">
            <div className="flex flex-col justify-start gap-5">
                <h2 className="text-4xl font-bold font-palanquin">
                    Our <span className="text-indigo-600">Popular</span> Products
                </h2>
                <p className="lg:max-w-lg mt-2 text-gray-600">
                    Experience top-notch quality and style with our sought-after selections. Discover a world of comfort, design, and value.
                </p>
            </div>

            <div className="mt-16 grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 sm:gap-4 gap-14">
                {/* Mital dyal Product Card */}
                <div className="flex flex-1 flex-col w-full max-sm:w-full border border-gray-200 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all">
                    <div className="w-full h-[200px] bg-gray-100 rounded-xl mb-4 flex justify-center items-center">
                        <span className="text-gray-400">Image</span>
                    </div>
                    <h3 className="mt-2 text-xl font-semibold leading-normal">Awesome Product</h3>
                    <p className="mt-2 font-semibold text-indigo-600 text-lg leading-normal">$20.00</p>
                </div>
            </div>
        </section>
    );
}

export default PopularProducts;