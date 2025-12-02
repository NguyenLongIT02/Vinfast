package com.java.PTPMHDV13.Vinfast_Sales.payment;

import com.java.PTPMHDV13.Vinfast_Sales.dto.response.ResponseData;
import com.java.PTPMHDV13.Vinfast_Sales.dto.response.VNPayResponse;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.ModelAndView;

@RestController
@RequestMapping("/api/v1")
@RequiredArgsConstructor
public class VnPayController {

    private final VNPayService vnPayService;

    @GetMapping("/vn-pay")
    public ResponseData<VNPayResponse> pay(HttpServletRequest request) {
        return new ResponseData<>(HttpStatus.OK.value(), "OK", vnPayService.createVNPay(request));
    }

    @GetMapping("/vn-pay-callback")
    public ModelAndView callback(HttpServletRequest request) {
        ModelAndView mav = new ModelAndView();
        String status = request.getParameter("vnp_ResponseCode");
        if(status.equals("00")) {
            vnPayService.payCallBackHandler(request);
            mav.setViewName("payment-success");
        }
        else  mav.setViewName("payment-failure");
        return mav;
    }
}
