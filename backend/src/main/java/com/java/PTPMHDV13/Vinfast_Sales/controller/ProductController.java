package com.java.PTPMHDV13.Vinfast_Sales.controller;

import com.java.PTPMHDV13.Vinfast_Sales.dto.request.ProductDTO;
import com.java.PTPMHDV13.Vinfast_Sales.dto.response.ResponseData;
import com.java.PTPMHDV13.Vinfast_Sales.dto.response.product.CarResponse;
import com.java.PTPMHDV13.Vinfast_Sales.dto.response.product.ProductResponseDTO;
import com.java.PTPMHDV13.Vinfast_Sales.entity.Product;
import com.java.PTPMHDV13.Vinfast_Sales.service.ProductService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
@RequiredArgsConstructor
@Tag(name = "Product Controller")
public class ProductController {

    private final ProductService productService;

    @Operation(summary = "Get all product", description = "API get all product")
    @GetMapping
    public ResponseData<List<Product>> getAllProducts() {
        return new ResponseData<>(HttpStatus.OK.value(),"Request get all of products",
                productService.getAllProducts());
    }

    @Operation(summary = "Get all product and product's detail", description = "API get all product and product's detail")
    @GetMapping("/detail")
    public ResponseData<List<CarResponse>> getProductDetail() {
        return new ResponseData<>(HttpStatus.OK.value(),"Request get all of products and detail",
                productService.getAllCarInformation());
    }

    @Operation(summary = "Get product information", description = "API get product by id")
    @GetMapping("/{id}")
    public ResponseData<ProductResponseDTO> getProductById(@PathVariable Integer id) {
        return new ResponseData<>(HttpStatus.OK.value(),
                "Request get product detail, productId = " + id,
                productService.getProductById(id));
    }

    @Operation(summary = "Create new product", description = "API create new product")
    @PostMapping
    @PreAuthorize("hasRole('ROLE_ADMIN')")
    public ResponseData<?> createProduct(@Valid @RequestBody ProductDTO product) {
        productService.addProduct(product);
        return new ResponseData<>(HttpStatus.CREATED.value(),"Product was added successfully", 1);
    }

    @Operation(summary = "Update product", description = "API update product")
    @PutMapping("/{productId}")
    @PreAuthorize("hasRole('ROLE_ADMIN')")
    public ResponseData<?> updateProduct(@PathVariable Integer productId,@Valid @RequestBody ProductDTO product) {
        productService.updateProduct(productId, product);
        return new ResponseData<>(HttpStatus.OK.value(),"Product was updated successfully", 1);
    }

    @Operation(summary = "Delete product", description = "API delete product by id")
    @DeleteMapping("/{productId}")
    @PreAuthorize("hasRole('ROLE_ADMIN')")
    public ResponseData<?> deleteProduct(@PathVariable Integer productId) {
        productService.deleteProduct(productId);
        return new ResponseData<>(HttpStatus.NO_CONTENT.value(),"Product was deleted successfully", 1);
    }
}
