package com.java.PTPMHDV13.Vinfast_Sales.dto.response.product;

import com.java.PTPMHDV13.Vinfast_Sales.entity.Category;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.io.Serializable;

@Getter
@Setter
@NoArgsConstructor
public class ProductResponseDTO implements Serializable {
    private String productName;

    private Double productPrice;

    private String productDescription;

    private String productImage;

    private int inStock;

    private Category category;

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
