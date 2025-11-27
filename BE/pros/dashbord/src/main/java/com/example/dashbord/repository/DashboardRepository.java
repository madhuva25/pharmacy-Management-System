package com.example.dashbord.repository;

import com.example.dashbord.entity.DashboardData;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface DashboardRepository extends JpaRepository<DashboardData, Long> {
}
