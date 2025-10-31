import React from "react";

// ✅ Import Veg Images
import veg1 from "../assets/images/veg/veg1.jpg";
import veg2 from "../assets/images/veg/veg2.jpg";
import veg3 from "../assets/images/veg/veg3.jpg";
import veg4 from "../assets/images/veg/veg4.jpg";
import veg5 from "../assets/images/veg/veg5.jpg";
import veg6 from "../assets/images/veg/veg6.jpg";

// ✅ Import Non-Veg Images
import nonveg1 from "../assets/images/nonveg/nonveg1.jpg";
import nonveg2 from "../assets/images/nonveg/nonveg2.jpg";
import nonveg3 from "../assets/images/nonveg/nonveg3.jpg";
import nonveg4 from "../assets/images/nonveg/nonveg4.jpg";
import nonveg5 from "../assets/images/nonveg/nonveg5.jpg";
import nonveg6 from "../assets/images/nonveg/nonveg6.jpg";

// ✅ Import Price List Images
import price1 from "../assets/images/price/price1.jpg";
import price2 from "../assets/images/price/price2.jpg";
import price3 from "../assets/images/price/price3.jpg";
import price4 from "../assets/images/price/price4.jpg";
import price5 from "../assets/images/price/price5.jpg";

export default function MenuPage() {
  // Create arrays for easy mapping
  const vegUrls = [veg1, veg2, veg3, veg4, veg5, veg6];
  const nonVegUrls = [nonveg1, nonveg2, nonveg3, nonveg4, nonveg5, nonveg6];
  const priceCardUrls = [price1, price2, price3, price4, price5];

  return (
    <div className="container py-5">
      {/* 🌿 Veg Section */}
      <div className="text-center mb-4">
        <h5 className="text-muted">The Menu</h5>
        <h2 className="fw-bold">Our Special Veg Dishes</h2>
        <p className="text-muted">
          A delightful spread of authentic South Indian vegetarian dishes that bring
          the flavors of tradition to your plate.
        </p>
      </div>

      <div className="row g-3">
        {vegUrls.map((url, i) => (
          <div key={`veg-${i}`} className="col-6 col-sm-4 col-md-3 col-lg-2">
            <div className="rounded-3 overflow-hidden shadow-soft card-hover">
              <img src={url} alt={`Veg Dish ${i + 1}`} className="w-100 thumb-1" loading="lazy" />
            </div>
          </div>
        ))}
      </div>

      {/* 🍗 Non-Veg Section */}
      <div className="text-center my-5">
        <h2 className="fw-bold">Our Special Non-Veg Dishes</h2>
        <p className="text-muted">
          Juicy, spicy, and rich — savor our non-vegetarian specialties crafted for true food lovers.
        </p>
      </div>

      <div className="row g-3">
        {nonVegUrls.map((url, i) => (
          <div key={`nonveg-${i}`} className="col-6 col-sm-4 col-md-3 col-lg-2">
            <div className="rounded-3 overflow-hidden shadow-soft card-hover">
              <img src={url} alt={`Non-Veg Dish ${i + 1}`} className="w-100 thumb-1" loading="lazy" />
            </div>
          </div>
        ))}
      </div>

      {/* 💰 Price List Section */}
      <div className="text-center my-5">
        <h2 className="fw-semibold">Latest Menu Price List</h2>
        <p className="text-muted">
          Explore our updated price list — curated for weddings, parties, and corporate events.
        </p>
      </div>

      <div className="row g-3 justify-content-center">
        {priceCardUrls.map((url, i) => (
          <div key={`price-${i}`} className="col-6 col-sm-4 col-md-3 col-lg-2">
            <div className="rounded-3 overflow-hidden shadow-soft">
              <img src={url} alt={`Price Card ${i + 1}`} className="w-100 thumb-2" loading="lazy" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
