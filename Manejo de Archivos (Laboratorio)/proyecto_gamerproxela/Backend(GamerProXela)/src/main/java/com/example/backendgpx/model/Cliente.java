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
@Table(name = "clientes")
public class Cliente {

    @Id
    private int nit;
    private String nombres;
    private String apellidos;
    private String correo;
    private int telefono;
    private String direccion;
    private int tarjeta;
    private int puntos;
    private int acumulados;
}
