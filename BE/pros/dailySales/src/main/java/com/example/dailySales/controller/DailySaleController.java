package com.example.dailySales.controller;

import com.example.dailySales.dto.DailySaleDTO;
import com.example.dailySales.service.DailySaleService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api/daily-sales")
public class DailySaleController {

    @Autowired
    private DailySaleService dailySaleService;

    @GetMapping
    public List<DailySaleDTO> getAllSales() {
        return dailySaleService.getAllSales();
    }

    @PostMapping
    public DailySaleDTO createSale(@RequestBody DailySaleDTO dailySaleDTO) {
        return dailySaleService.createSale(dailySaleDTO);
    }

    @GetMapping("/{id}")
    public DailySaleDTO getSaleById(@PathVariable Long id) {
        return dailySaleService.getSaleById(id);
    }

    @DeleteMapping("/{id}")
    public void deleteSale(@PathVariable Long id) {
        dailySaleService.deleteSale(id);
    }
}
