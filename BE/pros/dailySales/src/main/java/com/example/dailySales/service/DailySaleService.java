package com.example.dailySales.service;

import com.example.dailySales.dto.DailySaleDTO;
import com.example.dailySales.entity.DailySale;
import com.example.dailySales.repository.DailySaleRepository;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class DailySaleService {

    @Autowired
    private DailySaleRepository dailySaleRepository;

    public List<DailySaleDTO> getAllSales() {
        return dailySaleRepository.findAll().stream().map(this::convertToDTO).collect(Collectors.toList());
    }

    public DailySaleDTO createSale(DailySaleDTO dailySaleDTO) {
        DailySale dailySale = convertToEntity(dailySaleDTO);

        // Link items to parent
        if (dailySale.getItems() != null) {
            dailySale.getItems().forEach(item -> item.setDailySale(dailySale));
        }

        DailySale savedSale = dailySaleRepository.save(dailySale);
        return convertToDTO(savedSale);
    }

    public DailySaleDTO getSaleById(Long id) {
        return dailySaleRepository.findById(id).map(this::convertToDTO).orElse(null);
    }

    public void deleteSale(Long id) {
        dailySaleRepository.deleteById(id);
    }

    private DailySaleDTO convertToDTO(DailySale dailySale) {
        DailySaleDTO dto = new DailySaleDTO();
        BeanUtils.copyProperties(dailySale, dto);

        if (dailySale.getItems() != null) {
            List<com.example.dailySales.dto.SaleItemDTO> itemDTOs = dailySale.getItems().stream()
                    .map(item -> {
                        com.example.dailySales.dto.SaleItemDTO itemDTO = new com.example.dailySales.dto.SaleItemDTO();
                        BeanUtils.copyProperties(item, itemDTO);
                        return itemDTO;
                    }).collect(Collectors.toList());
            dto.setItems(itemDTOs);
        }

        return dto;
    }

    private DailySale convertToEntity(DailySaleDTO dto) {
        DailySale dailySale = new DailySale();
        BeanUtils.copyProperties(dto, dailySale);

        if (dto.getItems() != null) {
            List<com.example.dailySales.entity.SaleItem> items = dto.getItems().stream()
                    .map(itemDTO -> {
                        com.example.dailySales.entity.SaleItem item = new com.example.dailySales.entity.SaleItem();
                        BeanUtils.copyProperties(itemDTO, item);
                        return item;
                    }).collect(Collectors.toList());
            dailySale.setItems(items);
        }

        return dailySale;
    }
}
