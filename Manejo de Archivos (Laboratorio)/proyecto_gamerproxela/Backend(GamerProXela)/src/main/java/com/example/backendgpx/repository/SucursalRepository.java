package com.example.backendgpx.repository;

import com.example.backendgpx.model.Sucursal;
import com.example.backendgpx.model.Venta;
import com.example.backendgpx.outputs.*;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface SucursalRepository extends JpaRepository<Sucursal, Integer> {

    @Query(value = "SELECT * FROM gpx.vista_mayor_ingreso_surcusales", nativeQuery = true)
    List<SucursalIngreso> obtenerListaDeIngresoPorSucursal();

    @Query(value = "SELECT * FROM gpx.productos_mas_vendidos", nativeQuery = true)
    List<ProductoVenta> obtenerListaDeProductosMasVendidos();

    @Query(value = "SELECT * FROM gpx.vista_clientes_frecuentes", nativeQuery = true)
    List<ClienteFrecuente> obtenerListaDeClientesFrecuentes();

    @Query(value = "SELECT * FROM gpx.obtener_ventas_por_periodo(:fechaInicio, :fechaFinal)", nativeQuery = true)
    List<VentaPeriodo> obtenerListaDeVentasMasGrandesPorPeriodo(@Param("fechaInicio") LocalDateTime startDate, @Param("fechaFinal") LocalDateTime endDate);

    @Query(value = "SELECT * FROM gpx.vista_detalle_venta WHERE venta = :noVenta", nativeQuery = true)
    List<DetalleVenta> obtenerListaDetallaVenta(@Param("noVenta") Integer noVenta);
}
