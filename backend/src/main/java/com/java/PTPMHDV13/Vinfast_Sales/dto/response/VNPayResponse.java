package com.java.PTPMHDV13.Vinfast_Sales.dto.response;

import lombok.Builder;

@Builder
public class VNPayResponse {
    public int code;
    public String message;
    public String paymentUrl;
}
