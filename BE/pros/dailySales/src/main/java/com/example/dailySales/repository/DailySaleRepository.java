package com.example.dailySales.repository;

import com.example.dailySales.entity.DailySale;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface DailySaleRepository extends JpaRepository<DailySale, Long> {
}
