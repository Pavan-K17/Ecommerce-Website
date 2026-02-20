package com.example.ecommerce_backend.controller;

import com.example.ecommerce_backend.entity.Order;
import com.example.ecommerce_backend.repository.OrderRepository;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin
public class OrderController {

    private final OrderRepository repo;

    public OrderController(OrderRepository repo) {
        this.repo = repo;
    }

    @PostMapping
    public String placeOrder(@RequestBody Order order) {
        repo.save(order);
        return "Order placed";
    }
}
