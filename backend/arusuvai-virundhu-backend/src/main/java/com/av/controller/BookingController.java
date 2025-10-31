package com.av.controller;

import com.av.model.Booking;
import com.av.repo.BookingRepository;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin
public class BookingController {

    private final BookingRepository bookingRepository;

    public BookingController(BookingRepository bookingRepository) {
        this.bookingRepository = bookingRepository;
    }

    // ✅ Create a new booking (for USER or ADMIN)
    @PostMapping
    @PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
    public Booking create(@Valid @RequestBody Booking booking, Authentication authentication) {
        booking.setConfirmed(false);
        if (authentication != null) {
            booking.setCreatedByEmail(authentication.getName());
        }
        return bookingRepository.save(booking);
    }

    // ✅ Fetch bookings — with optional district filter
    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public List<Booking> list(@RequestParam(name = "district", required = false) String district) {
        if (district != null && !district.isBlank()) {
            return bookingRepository.findByDistrict(district);
        }
        return bookingRepository.findAll();
    }

    // ✅ Confirm booking by ID (ADMIN only)
    @PostMapping("/{id}/confirm")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Booking> confirm(@PathVariable("id") Long id) {
        return bookingRepository.findById(id)
                .map(b -> {
                    b.setConfirmed(true);
                    return ResponseEntity.ok(bookingRepository.save(b));
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
