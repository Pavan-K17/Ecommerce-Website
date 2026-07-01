package com.example.ecommerce_backend.service;

import com.example.ecommerce_backend.entity.Order;
import com.example.ecommerce_backend.repository.OrderRepository;
import org.springframework.stereotype.Service;

@Service
public class OrderService {

    private final OrderRepository repo;

    public OrderService(OrderRepository repo) {
        this.repo = repo;
    }

    public String placeOrder(Order order) {
        repo.save(order);
        return "Order placed";
    }
}