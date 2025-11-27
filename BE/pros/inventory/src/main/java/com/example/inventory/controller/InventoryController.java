package com.example.inventory.controller;

import com.example.inventory.dto.InventoryDTO;
import com.example.inventory.service.InventoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api/inventory")
public class InventoryController {

    @Autowired
    private InventoryService inventoryService;

    @GetMapping
    public List<InventoryDTO> getAllItems() {
        return inventoryService.getAllItems();
    }

    @PostMapping
    public InventoryDTO createItem(@RequestBody InventoryDTO inventoryDTO) {
        return inventoryService.createItem(inventoryDTO);
    }

    @GetMapping("/{id}")
    public InventoryDTO getItemById(@PathVariable Long id) {
        return inventoryService.getItemById(id);
    }

    @DeleteMapping("/{id}")
    public void deleteItem(@PathVariable Long id) {
        inventoryService.deleteItem(id);
    }
}
