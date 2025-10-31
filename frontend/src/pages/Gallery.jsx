import React from 'react';

export default function Gallery() {
  // Import all image paths from public/assets/images folder
  const IMAGES = Array.from({ length: 16 }, (_, i) => `/assets/images/gallery${i + 1}.jpg`);

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4 text-center">Gallery</h2>
      <p className="text-center text-muted mb-5">
        Explore our catering moments — from grand weddings to cozy family gatherings.
      </p>

      <div className="row g-3">
        {IMAGES.map((url, i) => (
          <div className="col-6 col-md-4 col-lg-3" key={i}>
            <div
              className="ratio ratio-4x3 shadow-soft rounded-3 overflow-hidden fade-in-up"
              style={{ animationDelay: `${i * 40}ms` }}
            >
              <img
                alt={`Gallery ${i + 1}`}
                className="w-100 h-100 object-fit-cover"
                src={url}
                loading="lazy"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
