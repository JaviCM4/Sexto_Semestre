package com.example.backendgpx.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.ToString;

@Data
@AllArgsConstructor
@NoArgsConstructor
@ToString
@Entity
@Table(name = "control_productos")
public class ControlProducto {

    @Id
    private Integer no;
    private Integer noSucursal;
    private Integer codigoProducto;
    private Integer disponible;
    private Integer pasillo;
    private Integer bodega;
}
