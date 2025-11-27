package com.example.dashbord.service;

import com.example.dashbord.dto.DashboardDTO;
import com.example.dashbord.entity.DashboardData;
import com.example.dashbord.repository.DashboardRepository;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class DashboardService {

    @Autowired
    private DashboardRepository dashboardRepository;

    public List<DashboardDTO> getAllMetrics() {
        return dashboardRepository.findAll().stream().map(this::convertToDTO).collect(Collectors.toList());
    }

    public DashboardDTO createMetric(DashboardDTO dashboardDTO) {
        DashboardData dashboardData = convertToEntity(dashboardDTO);
        DashboardData savedData = dashboardRepository.save(dashboardData);
        return convertToDTO(savedData);
    }

    public DashboardDTO getMetricById(Long id) {
        return dashboardRepository.findById(id).map(this::convertToDTO).orElse(null);
    }

    public void deleteMetric(Long id) {
        dashboardRepository.deleteById(id);
    }

    private DashboardDTO convertToDTO(DashboardData dashboardData) {
        DashboardDTO dto = new DashboardDTO();
        BeanUtils.copyProperties(dashboardData, dto);
        return dto;
    }

    private DashboardData convertToEntity(DashboardDTO dto) {
        DashboardData dashboardData = new DashboardData();
        BeanUtils.copyProperties(dto, dashboardData);
        return dashboardData;
    }
}
