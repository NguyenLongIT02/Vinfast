package com.java.PTPMHDV13.Vinfast_Sales.service.impl;

import com.java.PTPMHDV13.Vinfast_Sales.dto.request.ProductDTO;
import com.java.PTPMHDV13.Vinfast_Sales.dto.response.product.CarResponse;
import com.java.PTPMHDV13.Vinfast_Sales.dto.response.product.ProductResponseDTO;
import com.java.PTPMHDV13.Vinfast_Sales.entity.Category;
import com.java.PTPMHDV13.Vinfast_Sales.entity.Product;
import com.java.PTPMHDV13.Vinfast_Sales.entity.ProductDetails;
import com.java.PTPMHDV13.Vinfast_Sales.mapper.ProductMapper;
import com.java.PTPMHDV13.Vinfast_Sales.repository.CategoryRepository;
import com.java.PTPMHDV13.Vinfast_Sales.repository.ProductDetailsRepository;
import com.java.PTPMHDV13.Vinfast_Sales.repository.ProductRepository;
import com.java.PTPMHDV13.Vinfast_Sales.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.text.DecimalFormat;
import java.text.DecimalFormatSymbols;
import java.util.ArrayList;
import java.util.List;
import java.util.NoSuchElementException;

@Service
@RequiredArgsConstructor
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;

    private final CategoryRepository categoryRepository;

    private final ProductDetailsRepository productDetailsRepository;

    @Override
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    @Override
    public ProductResponseDTO getProductById(Integer id) {
        ProductResponseDTO response = new ProductResponseDTO();
        Product product = productRepository.findById(id)
                .orElseThrow(NoSuchElementException::new);

        ProductDetails details = productDetailsRepository.findById(product.getId())
                .orElse(null);

        response.setProductName(product.getProductName());
        response.setProductPrice(product.getProductPrice());
        response.setProductDescription(product.getProductDescription());
        response.setProductImage(product.getProductImage());
        response.setInStock(product.getInStock());
        response.setCategory(product.getCategory());

        if (details != null) {
            response.setKieu_xe(details.getKieuXe());
            response.setKich_thuoc(details.getKichThuoc());
            response.setToc_do_toi_da(details.getTocDoToiDa() != null ? String.valueOf(details.getTocDoToiDa()) : "");
            response.setThoi_gian_tang_toc(details.getThoiGianTangToc() != null ? String.valueOf(details.getThoiGianTangToc()) : "");
            response.setDung_tich_pin_xang(details.getDungTichPinXang());
            response.setTam_di_chuyen(details.getTamDiChuyen() != null ? String.valueOf(details.getTamDiChuyen()) : "");
            response.setSo_ghe(details.getSoGhe() != null ? String.valueOf(details.getSoGhe()) : "");
            response.setTien_nghi(details.getTienNghi());
            response.setCong_suat_toi_da(details.getCongSuatToiDa());
            response.setMo_men_xoan_cuc_dai(details.getMoMenXoanCucDai());
            response.setHinh_anh(details.getHinhAnh());
            response.setHinh_anh_khac(details.getHinhAnhKhac());
        } else {
            response.setKieu_xe("");
            response.setKich_thuoc("");
            response.setToc_do_toi_da("");
            response.setThoi_gian_tang_toc("");
            response.setDung_tich_pin_xang("");
            response.setTam_di_chuyen("");
            response.setSo_ghe("");
            response.setTien_nghi("");
            response.setCong_suat_toi_da("");
            response.setMo_men_xoan_cuc_dai("");
            response.setHinh_anh("");
            response.setHinh_anh_khac("");
        }

        return response;
    }


    @Override
    @Transactional
    public void addProduct(ProductDTO productDTO) {
        Product product = new Product();
        product.setProductName(productDTO.getProductName());
        product.setProductPrice(productDTO.getProductPrice());
        product.setProductDescription(productDTO.getProductDescription());
        product.setProductImage(productDTO.getProductImage());
        product.setInStock(productDTO.getInStock());
        Category category = categoryRepository.findById(productDTO.getCateID()).get();
        product.setCategory(category);
        productRepository.save(product);

        // 2. Tạo ProductDetails mới
        ProductDetails details = new ProductDetails();
        details.setProductId(product.getId());
        details.setKieuXe(productDTO.getKieu_xe());
        details.setKichThuoc(productDTO.getKich_thuoc());
        details.setTocDoToiDa(Integer.valueOf(productDTO.getToc_do_toi_da()));
        details.setThoiGianTangToc(Float.valueOf(String.valueOf(productDTO.getThoi_gian_tang_toc())));
        details.setDungTichPinXang(productDTO.getDung_tich_pin_xang());
        details.setTamDiChuyen(Integer.valueOf(String.valueOf(productDTO.getTam_di_chuyen())));
        details.setSoGhe(Integer.valueOf(String.valueOf(productDTO.getSo_ghe())));
        details.setTienNghi(productDTO.getTien_nghi());
        details.setCongSuatToiDa(productDTO.getCong_suat_toi_da());
        details.setMoMenXoanCucDai(productDTO.getMo_men_xoan_cuc_dai());
        details.setHinhAnh(productDTO.getHinh_anh());
        details.setHinhAnhKhac(productDTO.getHinh_anh_khac());
        productDetailsRepository.save(details);
    }

    @Override
    @Transactional
    public void deleteProduct(Integer id) {
        if(productRepository.findById(Math.toIntExact(id)).isEmpty())
            throw new NoSuchElementException("Product not found");
        productDetailsRepository.delete(productDetailsRepository.findById(Long.valueOf(id)).get());
        productRepository.deleteById(id);
    }

    @Override
    @Transactional
    public void updateProduct(Integer productId, ProductDTO productDTO) {
        Product product = productRepository.findById(productId).orElseThrow(NoSuchElementException::new);
        product.setProductName(productDTO.getProductName());
        product.setProductDescription(productDTO.getProductDescription());
        product.setProductPrice(productDTO.getProductPrice());
        product.setProductImage(productDTO.getProductImage());
        product.setInStock(productDTO.getInStock());
        product.setCategory(categoryRepository.findById(productDTO.getCateID()).get());
        ProductDetails details;
        details = productDetailsRepository.findById(product.getId()).orElse(null);
        assert details != null;
        details.setKieuXe(productDTO.getKieu_xe());
        details.setKichThuoc(productDTO.getKich_thuoc());
        details.setTocDoToiDa(Integer.valueOf(productDTO.getToc_do_toi_da()));
        details.setThoiGianTangToc(Float.valueOf(String.valueOf(productDTO.getThoi_gian_tang_toc())));
        details.setDungTichPinXang(productDTO.getDung_tich_pin_xang());
        details.setTamDiChuyen(Integer.valueOf(String.valueOf(productDTO.getTam_di_chuyen())));
        details.setSoGhe(Integer.valueOf(String.valueOf(productDTO.getSo_ghe())));
        details.setTienNghi(productDTO.getTien_nghi());
        details.setCongSuatToiDa(productDTO.getCong_suat_toi_da());
        details.setMoMenXoanCucDai(productDTO.getMo_men_xoan_cuc_dai());
        details.setHinhAnh(productDTO.getHinh_anh());
        details.setHinhAnhKhac(productDTO.getHinh_anh_khac());
        productRepository.save(product);
        productDetailsRepository.save(details);
    }

    @Override
    public List<CarResponse> getAllCarInformation() {
        List<Product> products = productRepository.findAll();
        List<CarResponse> carResponses = new ArrayList<>();
        products.forEach(product -> {
            ProductDetails details = productDetailsRepository.findById(product.getId()).orElse(null);
            CarResponse car = new CarResponse();
            car.setId(String.valueOf(product.getId()));
            car.setMaXe(product.getProductName());
            double price = product.getProductPrice();

            DecimalFormatSymbols symbols = new DecimalFormatSymbols();
            symbols.setDecimalSeparator('.');
            symbols.setGroupingSeparator('.');

            DecimalFormat decimalFormat = new DecimalFormat("#,###", symbols);
            String formattedPrice = decimalFormat.format(price);
            car.setGia(formattedPrice);
            if (details != null) {
                car.setKieuXe(details.getKieuXe());
                car.setDongCo(String.valueOf(product.getCategory().getCateName()));
                car.setKichThuoc(details.getKichThuoc());
                car.setTocDoToiDa(String.valueOf(details.getTocDoToiDa()));
                car.setThoiGianTangToc(String.valueOf(details.getThoiGianTangToc()));
                car.setDungTichPinXang(details.getDungTichPinXang());
                car.setTamDiChuyen(String.valueOf(details.getTamDiChuyen()));
                car.setSoGhe(String.valueOf(details.getSoGhe()));
                car.setTienNghi(details.getTienNghi());
                car.setCongSuatToiDa(details.getCongSuatToiDa());
                car.setMoMenXoanCucDai(details.getMoMenXoanCucDai());
                car.setHinhAnh(details.getHinhAnh());
                car.setHinhAnhKhac(details.getHinhAnhKhac());
            } else {
                car.setKieuXe("");
                car.setDongCo("");
                car.setKichThuoc("");
                car.setTocDoToiDa("");
                car.setThoiGianTangToc("");
                car.setDungTichPinXang("");
                car.setTamDiChuyen("");
                car.setSoGhe("");
                car.setTienNghi("");
                car.setCongSuatToiDa("");
                car.setMoMenXoanCucDai("");
                car.setHinhAnh("");
                car.setHinhAnhKhac("");
            }
            carResponses.add(car);
        });
        return carResponses;
    }
}
