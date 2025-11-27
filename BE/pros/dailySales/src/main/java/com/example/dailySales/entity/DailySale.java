package com.example.dailySales.entity;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDate;
import java.util.List;

@Entity
@Data
public class DailySale {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "sale_date")
    private LocalDate saleDate;

    @Column(name = "total_amount")
    private Double total;

    @OneToMany(mappedBy = "dailySale", cascade = CascadeType.ALL)
    private java.util.List<SaleItem> items;
}
