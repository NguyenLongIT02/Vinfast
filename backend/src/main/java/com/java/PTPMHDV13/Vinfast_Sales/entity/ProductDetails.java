package com.java.PTPMHDV13.Vinfast_Sales.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "product_details")
@Getter
@Setter
public class ProductDetails {

    @Id
    @Column(name = "product_id")
    private Long productId;

    @Column(name = "KieuXe")
    private String kieuXe;

    @Column(name = "KichThuoc")
    private String kichThuoc;

    @Column(name = "TocDoToiDa")
    private Integer tocDoToiDa;

    @Column(name = "ThoiGianTangToc")
    private Float thoiGianTangToc;

    @Column(name = "DungTichPin_Xang")
    private String dungTichPinXang;

    @Column(name = "TamDiChuyen")
    private Integer tamDiChuyen;

    @Column(name = "SoGhe")
    private Integer soGhe;

    @Column(name = "TienNghi")
    private String tienNghi;

    @Column(name = "CongSuatToiDa")
    private String congSuatToiDa;

    @Column(name = "MoMenXoanCucDai")
    private String moMenXoanCucDai;

    @Column(name = "HinhAnh")
    private String hinhAnh;

    @Column(name = "HinhAnhKhac")
    private String hinhAnhKhac;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "product_id", referencedColumnName = "id", insertable = false, updatable = false)
    private Product product;

}
