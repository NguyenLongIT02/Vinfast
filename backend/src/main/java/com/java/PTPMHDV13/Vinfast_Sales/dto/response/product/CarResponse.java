package com.java.PTPMHDV13.Vinfast_Sales.dto.response.product;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Getter;
import lombok.Setter;

import java.io.Serializable;

@Getter
@Setter

public class CarResponse implements Serializable {
    private String id;

    @JsonProperty("MaXe")
    private String maXe;

    @JsonProperty("KieuXe")
    private String kieuXe;

    @JsonProperty("DongCo")
    private String dongCo;

    @JsonProperty("KichThuoc")
    private String kichThuoc;

    @JsonProperty("TocDoToiDa")
    private String tocDoToiDa;

    @JsonProperty("ThoiGianTangToc")
    private String thoiGianTangToc;

    @JsonProperty("DungTichPin_Xang")
    private String dungTichPinXang;

    @JsonProperty("TamDiChuyen")
    private String tamDiChuyen;

    @JsonProperty("SoGhe")
    private String soGhe;

    @JsonProperty("TienNghi")
    private String tienNghi;

    @JsonProperty("Gia")
    private String gia;

    @JsonProperty("CongSuatToiDa")
    private String congSuatToiDa;

    @JsonProperty("MoMenXoanCucDai")
    private String moMenXoanCucDai;

    @JsonProperty("HinhAnh")
    private String hinhAnh;

    @JsonProperty("HinhAnhKhac")
    private String hinhAnhKhac;
}
