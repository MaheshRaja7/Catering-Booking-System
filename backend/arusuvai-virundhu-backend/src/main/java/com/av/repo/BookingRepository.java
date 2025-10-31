// src/main/java/com/av/repo/BookingRepository.java

package com.av.repo;

import com.av.model.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List; // Make sure to import List

public interface BookingRepository extends JpaRepository<Booking, Long> {

    // +++ ADD THIS METHOD +++
    // This tells Spring Data JPA to generate a query equivalent to:
    // "SELECT * FROM bookings WHERE district = ?"
    List<Booking> findByDistrict(String district);

}