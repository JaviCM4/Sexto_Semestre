package com.example.backendgpx.repository;

import com.example.backendgpx.model.Cliente;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.jpa.repository.query.Procedure;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ClienteRepository extends JpaRepository <Cliente, Integer> {

    // Metodos
    @Procedure("gpx.incrementarMembresia")
    void incrementarMembresiaRepository(@Param("nit") Integer nit);

    @Procedure("gpx.descontarPuntosCliente")
    void descontarPuntosClienteRepository(@Param("p_nit") Integer nit, @Param("p_puntos_descuento") Integer puntosADescontar);

    // Funciones
    @Query(value = "SELECT gpx.obtenerPuntosCliente(:nit)", nativeQuery = true)
    Integer obtenerPuntosClienteRepository(@Param("nit") Integer nit);

    @Query(value = "SELECT gpx.actualizar_cliente(:p_nit, :p_nombres, :p_apellidos, :p_correo, :p_telefono, :p_direccion)", nativeQuery = true)
    Boolean actualizarClienteRepository(@Param("p_nit") Integer nit, @Param("p_nombres") String nombres, @Param("p_apellidos") String apellidos, @Param("p_correo") String correo, @Param("p_telefono") Integer telefono, @Param("p_direccion") String direccion);

    @Query(value = "SELECT * FROM gpx.vista_cliente WHERE nit = :nit", nativeQuery = true)
    Optional<Cliente> obtenerClienteRepository(@Param("nit") Integer nit);

    @Query(value = "SELECT gpx.obtener_tarjeta(:p_nit)", nativeQuery = true)
    Integer obtenerTarjeta(@Param("p_nit") Integer nit);

    @Query(value = "SELECT gpx.aumentar_puntos_cliente(:nit, :pago)", nativeQuery = true)
    String aumentarPuntosClientesRepository(@Param("nit") Integer nit, @Param("pago") Integer pago);

    @Query(value = "SELECT gpx.verificar_pagos_acumulados(:nit)", nativeQuery = true)
    Boolean verificarPagosAcumuladosRepository(@Param("nit") Integer nit);
}