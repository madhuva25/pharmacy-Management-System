package com.example.inventory.dto;

import java.time.LocalDate;

import lombok.Data;

@Data
public class InventoryDTO {
    private Long id;
    private String name;
    private Integer stock;
    private Double unitPrice;
    private String batch;
    private LocalDate expiryDate;
    private String action;
}
