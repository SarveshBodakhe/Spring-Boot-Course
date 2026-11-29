package com.sarvesh.SprinECommerceProject.model.dto;

public record OrderItemRequest(
        Long productId,
        int quantity
) {
}

