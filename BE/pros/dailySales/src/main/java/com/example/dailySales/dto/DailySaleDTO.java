package com.example.dailySales.dto;

import lombok.Data;
import java.time.LocalDate;

@Data
public class DailySaleDTO {
    private Long id;
    private LocalDate saleDate;
    private Double total;
    private java.util.List<SaleItemDTO> items;
}
