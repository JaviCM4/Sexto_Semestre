package com.example.backendgpx.extras;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ProductoIngresoDos {

    private int codigo;
    private int cantidad;
    private int pasillo;
}

