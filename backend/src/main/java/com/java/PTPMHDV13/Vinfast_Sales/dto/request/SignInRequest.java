package com.java.PTPMHDV13.Vinfast_Sales.dto.request;

import com.java.PTPMHDV13.Vinfast_Sales.enums.Platform;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Getter;

import java.io.Serializable;

@Getter
public class SignInRequest implements Serializable {

    @NotBlank(message = "Username must not be blank !") // K1
    @Size(min = 4, max = 20, message = "Username length must be between 4 and 20 characters !")
    @Pattern(regexp = "^[A-Za-z0-9_]+$", message = "Username can only contain letters, numbers, and underscore (_) !")
    private String username;

    @NotBlank(message = "Password must not be blank !") // K5
    @Size(min = 6, max = 20, message = "Password length must be between 6 and 20 characters !")
    @Pattern(regexp = "^[^\\s]+$", message = "Password must not contain whitespace !")
    private String password;

    private Platform platform;

    private String deviceToken;

    private String version;
}
