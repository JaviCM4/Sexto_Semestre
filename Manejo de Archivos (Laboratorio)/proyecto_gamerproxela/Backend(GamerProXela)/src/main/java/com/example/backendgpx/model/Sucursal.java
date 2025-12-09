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
@Table(name = "sucursales")
public class Sucursal {

    @Id
    private int no_sucursal;
    private String nombre;
    private int telefono;
    private String direccion;
}
