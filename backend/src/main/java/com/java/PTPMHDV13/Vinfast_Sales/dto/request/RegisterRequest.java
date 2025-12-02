package com.java.PTPMHDV13.Vinfast_Sales.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Getter;

import java.io.Serializable;

@Getter
public class RegisterRequest implements Serializable {

    @NotBlank(message = "Username must not be blank !")
    @Size(min = 4, max = 20, message = "Username must be between 4 and 20 characters")
    @Pattern(regexp = "^[a-zA-Z0-9_]+$", message = "Username must contain only letters, digits, and underscores")
    private String username;

    @Email(message = "Email invalid !")
    private String email;

    @NotBlank(message = "Password must not be blank !")
    @Size(max = 20, message = "Password must not exceed 20 characters")
    @Size(min = 8, message = "Password greater than 8 characters")
    @Pattern(regexp = "\\S+", message = "Password must not contain spaces")
    private String password;
}
