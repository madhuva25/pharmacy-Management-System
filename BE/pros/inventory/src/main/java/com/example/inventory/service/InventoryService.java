package com.example.inventory.service;

import com.example.inventory.dto.InventoryDTO;
import com.example.inventory.entity.InventoryItem;
import com.example.inventory.repository.InventoryRepository;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class InventoryService {

    @Autowired
    private InventoryRepository inventoryRepository;

    public List<InventoryDTO> getAllItems() {
        return inventoryRepository.findAll().stream().map(this::convertToDTO).collect(Collectors.toList());
    }

    public InventoryDTO createItem(InventoryDTO inventoryDTO) {
        InventoryItem inventoryItem = convertToEntity(inventoryDTO);
        InventoryItem savedItem = inventoryRepository.save(inventoryItem);
        return convertToDTO(savedItem);
    }

    public InventoryDTO getItemById(Long id) {
        return inventoryRepository.findById(id).map(this::convertToDTO).orElse(null);
    }

    public void deleteItem(Long id) {
        inventoryRepository.deleteById(id);
    }

    private InventoryDTO convertToDTO(InventoryItem inventoryItem) {
        InventoryDTO dto = new InventoryDTO();
        BeanUtils.copyProperties(inventoryItem, dto);
        return dto;
    }

    private InventoryItem convertToEntity(InventoryDTO dto) {
        InventoryItem inventoryItem = new InventoryItem();
        BeanUtils.copyProperties(dto, inventoryItem);
        return inventoryItem;
    }
}
