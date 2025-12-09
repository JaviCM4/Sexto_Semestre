package com.example.backendgpx.service;

import com.example.backendgpx.outputs.*;
import com.example.backendgpx.repository.SucursalRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class SucursalService {

    private final SucursalRepository sucursalRepository;

    @Autowired
    public SucursalService(SucursalRepository sucursalRepository) {
        this.sucursalRepository = sucursalRepository;
    }

    public List<SucursalIngreso> listaDeIngresosPorSucursalService() {
        return sucursalRepository.obtenerListaDeIngresoPorSucursal();
    }

    public List<ProductoVenta> listaDeProductosMasVendidosService() {
        return sucursalRepository.obtenerListaDeProductosMasVendidos();
    }

    public List<ClienteFrecuente> listaDeClientesFrecuentesService() {
        return sucursalRepository.obtenerListaDeClientesFrecuentes();
    }

    public List<VentaPeriodo> listaDeVentasMasGrandesPorPeriodoService(LocalDateTime fechaInicio, LocalDateTime fechaFinal) {
        return sucursalRepository.obtenerListaDeVentasMasGrandesPorPeriodo(fechaInicio, fechaFinal);
    }

    public List<VentaPeriodo> listaDeVentasConDescuentoService(LocalDateTime fechaInicio, LocalDateTime fechaFinal) {
        List<VentaPeriodo> listaDepurada = sucursalRepository.obtenerListaDeVentasMasGrandesPorPeriodo(fechaInicio, fechaFinal);
        listaDepurada.removeIf(venta -> venta.getDescuento() == 0);
        return listaDepurada;
    }

    public List<DetalleVenta> listaDetalleVentaService(int noVenta) {
        return sucursalRepository.obtenerListaDetallaVenta(noVenta);
    }
}
