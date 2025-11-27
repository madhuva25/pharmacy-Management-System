package com.example.dashbord.dto;

import lombok.Data;

@Data
public class DashboardDTO {
    private Long id;
    private Integer totalStockItems;
    private Double totalStockValue;
    private Integer todaysSalesCount;
    private Double lifetimeRevenue;
}
