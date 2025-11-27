package com.example.inventory.entity;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDate;

@Entity
@Data
public class InventoryItem {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "product_name")
    private String name;

    @Column(name = "quantity")
    private Integer stock;

    @Column(name = "price")
    private Double unitPrice;

    private String batch;

    @Column(name = "expiry_date")
    private LocalDate expiryDate;

    private String action;
}
