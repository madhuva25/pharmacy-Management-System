package com.example.dailySales.dto;

import lombok.Data;

@Data
public class SaleItemDTO {
    private String productId;
    private String productName;
    private Integer quantity;
    private Double unitPrice;
    private Double totalPrice;
}
