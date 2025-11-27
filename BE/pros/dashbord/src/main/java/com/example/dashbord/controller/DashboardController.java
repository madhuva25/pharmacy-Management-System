 package com.example.dashbord.controller;

import com.example.dashbord.dto.DashboardDTO;
import com.example.dashbord.service.DashboardService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api/dashboard")
public class DashboardController {

    @Autowired
    private DashboardService dashboardService;

    @GetMapping
    public List<DashboardDTO> getAllMetrics() {
        return dashboardService.getAllMetrics();
    }

    @PostMapping
    public DashboardDTO createMetric(@RequestBody DashboardDTO dashboardDTO) {
        return dashboardService.createMetric(dashboardDTO);
    }

    @GetMapping("/{id}")
    public DashboardDTO getMetricById(@PathVariable Long id) {
        return dashboardService.getMetricById(id);
    }

    @DeleteMapping("/{id}")
    public void deleteMetric(@PathVariable Long id) {
        dashboardService.deleteMetric(id);
    }
}
