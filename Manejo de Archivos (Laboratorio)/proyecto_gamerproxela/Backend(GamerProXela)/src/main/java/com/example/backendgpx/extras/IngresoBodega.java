package com.example.backendgpx.extras;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class IngresoBodega {

    private int sucursal;
    private List<ProductoIngreso> productos;
}
