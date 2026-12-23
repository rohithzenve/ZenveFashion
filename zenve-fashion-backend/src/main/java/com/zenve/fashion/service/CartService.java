package com.zenve.fashion.service;

import com.zenve.fashion.dto.CartDtos.AddCartItemRequest;
import com.zenve.fashion.dto.CartDtos.CartItemResponse;
import com.zenve.fashion.dto.CartDtos.CartResponse;
import com.zenve.fashion.dto.CartDtos.CartSummaryResponse;
import com.zenve.fashion.dto.CouponDtos.CouponValidationResponse;
import com.zenve.fashion.entity.Cart;
import com.zenve.fashion.entity.CartItem;
import com.zenve.fashion.entity.Coupon;
import com.zenve.fashion.entity.Product;
import com.zenve.fashion.entity.ProductVariant;
import com.zenve.fashion.exceptions.InvalidRequestException;
import com.zenve.fashion.exceptions.ResourceNotFoundException;
import com.zenve.fashion.repository.CartItemRepository;
import com.zenve.fashion.repository.CartRepository;
import com.zenve.fashion.repository.InventoryRepository;
import com.zenve.fashion.repository.ProductRepository;
import com.zenve.fashion.repository.ProductVariantRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Objects;
import java.util.Optional;

@Service
@Transactional
@RequiredArgsConstructor
public class CartService {

    private static final String ACTIVE = "ACTIVE";
    private static final BigDecimal DELIVERY_CHARGE = BigDecimal.valueOf(150);
    private static final BigDecimal FREE_DELIVERY_FROM = BigDecimal.valueOf(3000);

    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final ProductRepository productRepository;
    private final ProductVariantRepository variantRepository;
    private final InventoryRepository inventoryRepository;
    private final CouponService couponService;

    public CartResponse addItem(Long userId, AddCartItemRequest request) {
        ProductVariant variant = variantRepository.findById(request.variantId())
                .filter(ProductVariant::getActive)
                .orElseThrow(() -> new ResourceNotFoundException("Variant not found: " + request.variantId()));
        Product product = findProduct(variant.getProductId());
        checkTwinningDetails(product, request);

        Cart cart = cartRepository.findFirstByUserIdAndStatus(userId, ACTIVE)
                .orElseGet(() -> createCart(userId));
        List<CartItem> items = cartItemRepository.findByCartIdOrderByCartItemId(cart.getCartId());
        checkStock(variant.getVariantId(), quantityInCart(items, variant.getVariantId()) + request.quantity());

        CartItem item = items.stream()
                .filter(existing -> isSameSelection(existing, request))
                .findFirst()
                .orElseGet(() -> newItem(cart, variant, product, request));
        item.setQuantity(item.getQuantity() + request.quantity());
        item.setUpdatedAt(LocalDateTime.now());
        cartItemRepository.save(item);
        return getCart(userId);
    }

    public CartResponse updateItem(Long userId, Long itemId, int quantity) {
        Cart cart = findCart(userId);
        CartItem item = findItem(cart, itemId);
        List<CartItem> items = cartItemRepository.findByCartIdOrderByCartItemId(cart.getCartId());
        int otherQuantity = quantityInCart(items, item.getVariantId()) - item.getQuantity();
        checkStock(item.getVariantId(), otherQuantity + quantity);

        item.setQuantity(quantity);
        item.setUpdatedAt(LocalDateTime.now());
        cartItemRepository.save(item);
        return getCart(userId);
    }

    public CartResponse removeItem(Long userId, Long itemId) {
        cartItemRepository.delete(findItem(findCart(userId), itemId));
        return getCart(userId);
    }

    @Transactional(readOnly = true)
    public CartResponse getCart(Long userId) {
        Optional<Cart> cart = cartRepository.findFirstByUserIdAndStatus(userId, ACTIVE);
        List<CartItemResponse> items = cart
                .map(found -> cartItemRepository.findByCartIdOrderByCartItemId(found.getCartId()))
                .orElse(List.of())
                .stream()
                .map(this::toResponse)
                .toList();
        Long couponId = cart.map(Cart::getCouponId).orElse(null);
        return new CartResponse(userId, items, summarize(userId, items, couponId));
    }

    public CouponValidationResponse validateCoupon(Long userId, String code) {
        Coupon coupon = couponService.findByCode(code);
        BigDecimal subtotal = getCart(userId).summary().subtotal();
        Optional<String> problem = couponService.findProblem(coupon, userId, subtotal);
        if (problem.isPresent()) {
            return new CouponValidationResponse(false, problem.get(), BigDecimal.ZERO);
        }
        return new CouponValidationResponse(true, "Coupon is valid",
                couponService.calculateDiscount(coupon, subtotal));
    }

    public CartResponse applyCoupon(Long userId, String code) {
        CouponValidationResponse result = validateCoupon(userId, code);
        if (!result.valid()) {
            throw new InvalidRequestException(result.message());
        }
        Cart cart = findCart(userId);
        cart.setCouponId(couponService.findByCode(code).getCouponId());
        cartRepository.save(cart);
        return getCart(userId);
    }

    public CartResponse removeCoupon(Long userId) {
        Cart cart = findCart(userId);
        cart.setCouponId(null);
        cartRepository.save(cart);
        return getCart(userId);
    }

    private CartSummaryResponse summarize(Long userId, List<CartItemResponse> items, Long couponId) {
        BigDecimal subtotal = items.stream()
                .map(CartItemResponse::lineTotal)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        int itemCount = items.stream().mapToInt(CartItemResponse::quantity).sum();

        String couponCode = null;
        String couponMessage = null;
        BigDecimal discount = BigDecimal.ZERO;
        Optional<Coupon> coupon = couponService.findById(couponId);
        if (coupon.isPresent()) {
            couponCode = coupon.get().getCouponCode();
            Optional<String> problem = couponService.findProblem(coupon.get(), userId, subtotal);
            if (problem.isPresent()) {
                couponMessage = problem.get();
            } else {
                discount = couponService.calculateDiscount(coupon.get(), subtotal);
                couponMessage = "Coupon applied";
            }
        }

        boolean freeDelivery = subtotal.signum() == 0 || subtotal.compareTo(FREE_DELIVERY_FROM) >= 0;
        BigDecimal delivery = freeDelivery ? BigDecimal.ZERO : DELIVERY_CHARGE;
        BigDecimal total = subtotal.subtract(discount).add(delivery);
        return new CartSummaryResponse(itemCount, subtotal, couponCode, discount, delivery, total, couponMessage);
    }

    private CartItemResponse toResponse(CartItem item) {
        Product product = findProduct(item.getProductId());

        String size = variantRepository.findById(item.getVariantId())
                .map(ProductVariant::getSize)
                .orElse(null);

        return new CartItemResponse(
                item.getCartItemId(),
                item.getProductId(),
                product.getTitle(),
                product.getThumbnailUrl(),
                item.getVariantId(),
                size,
                item.getQuantity(),
                item.getUnitPrice(),
                item.getUnitPrice().multiply(
                        BigDecimal.valueOf(item.getQuantity())
                ),
                item.getOwnerSize(),
                item.getPetId(),
                item.getPetGender(),
                item.getPetSize(),
                inventoryRepository.availableQuantity(item.getVariantId())
                        >= item.getQuantity(),
                product.getBrand(),
                product.getColor()
        );
    }

    private Product findProduct(String productId) {
        return productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + productId));
    }

    private Cart findCart(Long userId) {
        return cartRepository.findFirstByUserIdAndStatus(userId, ACTIVE)
                .orElseThrow(() -> new ResourceNotFoundException("Cart not found for user: " + userId));
    }

    private CartItem findItem(Cart cart, Long itemId) {
        return cartItemRepository.findById(itemId)
                .filter(item -> item.getCartId().equals(cart.getCartId()))
                .orElseThrow(() -> new ResourceNotFoundException("Cart item not found: " + itemId));
    }

    private Cart createCart(Long userId) {
        Cart cart = new Cart();
        cart.setUserId(userId);
        cart.setStatus(ACTIVE);
        cart.setCreatedAt(LocalDateTime.now());
        cart.setUpdatedAt(LocalDateTime.now());
        return cartRepository.save(cart);
    }

    private CartItem newItem(Cart cart, ProductVariant variant, Product product, AddCartItemRequest request) {
        CartItem item = new CartItem();
        item.setCartId(cart.getCartId());
        item.setProductId(product.getProductId());
        item.setVariantId(variant.getVariantId());
        item.setQuantity(0);
        item.setUnitPrice(product.getSellingPrice());
        item.setOwnerSize(request.ownerSize());
        item.setPetId(request.petId());
        item.setPetGender(request.petGender());
        item.setPetSize(request.petSize());
        item.setCreatedAt(LocalDateTime.now());
        return item;
    }

    private boolean isSameSelection(CartItem item, AddCartItemRequest request) {
        return item.getVariantId().equals(request.variantId())
                && Objects.equals(item.getOwnerSize(), request.ownerSize())
                && Objects.equals(item.getPetId(), request.petId())
                && Objects.equals(item.getPetGender(), request.petGender())
                && Objects.equals(item.getPetSize(), request.petSize());
    }

    private void checkTwinningDetails(Product product, AddCartItemRequest request) {
        boolean missing = request.ownerSize() == null || request.petGender() == null || request.petSize() == null;
        if ("twinning".equals(product.getTab()) && missing) {
            throw new InvalidRequestException("Twinning products need ownerSize, petGender and petSize");
        }
    }

    private int quantityInCart(List<CartItem> items, Long variantId) {
        return items.stream()
                .filter(item -> item.getVariantId().equals(variantId))
                .mapToInt(CartItem::getQuantity)
                .sum();
    }

    private void checkStock(Long variantId, int quantity) {
        int available = inventoryRepository.availableQuantity(variantId);
        if (quantity > available) {
            throw new InvalidRequestException("Only " + available + " items are in stock");
        }
    }
}
