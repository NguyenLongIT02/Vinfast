package com.java.PTPMHDV13.Vinfast_Sales.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ProductDTO {

    @NotBlank(message =  "Product name must not be blank !")
    private String productName;

    @NotNull(message =  "Product price must not be blank !")
    private Double productPrice;

    @NotBlank(message =  "Product description must not be blank !")
    private String productDescription;

    @NotNull(message = "Product URL image must not be null !")
    private String productImage;

    @NotNull(message =  "Product quantity must not be blank !")
    private int inStock;

    @NotNull(message =  "Category id must not be blank !")
    private int cateID;

    private String kieu_xe;

    private String kich_thuoc;

    private String toc_do_toi_da;

    private String thoi_gian_tang_toc;

    private String dung_tich_pin_xang;

    private String tam_di_chuyen;

    private String so_ghe;

    private String tien_nghi;

    private String cong_suat_toi_da;

    private String mo_men_xoan_cuc_dai;

    private String hinh_anh;

    private String hinh_anh_khac;
}
