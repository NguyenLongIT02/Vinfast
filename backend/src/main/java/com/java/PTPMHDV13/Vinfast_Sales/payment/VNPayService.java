package com.java.PTPMHDV13.Vinfast_Sales.payment;

import com.java.PTPMHDV13.Vinfast_Sales.config.VNPayConfig;
import com.java.PTPMHDV13.Vinfast_Sales.dto.response.VNPayResponse;
import com.java.PTPMHDV13.Vinfast_Sales.entity.Cart;
import com.java.PTPMHDV13.Vinfast_Sales.entity.CartItem;
import com.java.PTPMHDV13.Vinfast_Sales.entity.Product;
import com.java.PTPMHDV13.Vinfast_Sales.entity.User;
import com.java.PTPMHDV13.Vinfast_Sales.enums.TokenType;
import com.java.PTPMHDV13.Vinfast_Sales.repository.CartRepository;
import com.java.PTPMHDV13.Vinfast_Sales.repository.ProductRepository;
import com.java.PTPMHDV13.Vinfast_Sales.repository.UserRepository;
import com.java.PTPMHDV13.Vinfast_Sales.service.CartItemService;
import com.java.PTPMHDV13.Vinfast_Sales.service.EmailService;
import com.java.PTPMHDV13.Vinfast_Sales.service.JwtService;
import com.java.PTPMHDV13.Vinfast_Sales.util.VNPayUtil;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Lazy;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.Date;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class VNPayService {

    @Lazy
    private final VNPayConfig vnPayConfig;

    private final JwtService jwtService;

    private final CartRepository cartRepository;

    private final UserRepository userRepository;

    private final CartItemService cartItemService;

    private final ProductRepository productRepository;

    public static BigDecimal amount_static;

    private static String productId;

    private static User user;

    private final EmailService emailService;

    public VNPayResponse createVNPay(HttpServletRequest request) {
        long amount = Integer.parseInt(request.getParameter("amount")) * 100L;
        amount_static = BigDecimal.valueOf(amount / 100);
        String bankCode = request.getParameter("bankCode");
        Map<String, String> vnpParamsMap = vnPayConfig.getVNPayConfig();
        vnpParamsMap.put("vnp_Amount", String.valueOf(amount));
        String bankNumber = request.getParameter("bankNumber");
        vnpParamsMap.put("vnp_OrderInfo",bankNumber);
        productId = bankNumber;
        if (bankCode != null && !bankCode.isEmpty()) {
            vnpParamsMap.put("vnp_BankCode", bankCode);
        }
        vnpParamsMap.put("vnp_IpAddr", VNPayUtil.getIpAddress(request));
        String queryUrl = VNPayUtil.getPaymentURL(vnpParamsMap, true);
        String hashData = VNPayUtil.getPaymentURL(vnpParamsMap, false);
        String vnpSecureHash = VNPayUtil.hmacSHA512(vnPayConfig.getSecretKey(), hashData);
        queryUrl += "&vnp_SecureHash=" + vnpSecureHash;
        String paymentUrl = vnPayConfig.getVnp_PayUrl() + "?" + queryUrl;
        Cart cart = new Cart();
        String token = request.getHeader("Authorization").substring(7);
        String username = jwtService.extractUsername(token, TokenType.ACCESS_TOKEN);

        user = userRepository.findByUsername(username).get();
        cart.setUser(user);
        cart.setBuyDate(new java.sql.Date(new Date().getTime()));
        cartRepository.save(cart);

        emailService.sendSimpleEmail(user.getEmail(), "Thank you for buying", "Thank you for buying at our shop. Wishing you a safe journey");

        return VNPayResponse.builder()
                .code(200)
                .message("success")
                .paymentUrl(paymentUrl)
                .build();
    }

    public void payCallBackHandler(HttpServletRequest request) {
        Product product = productRepository.findById(Integer.valueOf(productId)).get();
        if(product.getInStock() <= 0) throw new DataIntegrityViolationException("Do not have enough product");
        product.setInStock(product.getInStock() - 1);
        productRepository.save(product);

        CartItem item = new CartItem();
        item.setCart(cartRepository.findLastCartByUser(user));
        item.setProduct(product);
        item.setQuantity(1);
        cartItemService.addCartItem(item);
    }
}
