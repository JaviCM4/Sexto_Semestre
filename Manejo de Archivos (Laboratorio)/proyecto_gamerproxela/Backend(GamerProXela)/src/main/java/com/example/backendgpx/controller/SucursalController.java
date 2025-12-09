package com.example.backendgpx.controller;

import com.example.backendgpx.model.Sucursal;
import com.example.backendgpx.outputs.*;
import com.example.backendgpx.service.SucursalService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/sucursales")
@CrossOrigin(origins = "http://localhost:4200")
public class SucursalController {

    private SucursalService sucursalService;

    @Autowired
    public SucursalController(SucursalService sucursalService) {
        this.sucursalService = sucursalService;
    }

    @GetMapping("/sucursal")
    public List<SucursalIngreso> listaDeIngresosPorSucursalController() {
        return sucursalService.listaDeIngresosPorSucursalService();
    }

    @GetMapping("/productos")
    public List<ProductoVenta> listaDeProductosMasVendidosController() {
        return sucursalService.listaDeProductosMasVendidosService();
    }

    @GetMapping("/clientes")
    public List<ClienteFrecuente> listaDeClientesFrecuentesController() {
        return sucursalService.listaDeClientesFrecuentesService();
    }

    @GetMapping("/venta/periodo/{fechaInicio}/{fechaFinal}")
    public List<VentaPeriodo> listaDeVentasMasGrandesPorPeriodoController(
            @PathVariable("fechaInicio") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime fechaInicio,
            @PathVariable("fechaFinal") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime fechaFinal) {
        return sucursalService.listaDeVentasMasGrandesPorPeriodoService(fechaInicio, fechaFinal);
    }

    @GetMapping("/descuento/periodo/{fechaInicio}/{fechaFinal}")
    public List<VentaPeriodo> listaDeVentasConDescuentoController(
            @PathVariable("fechaInicio") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime fechaInicio,
            @PathVariable("fechaFinal") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime fechaFinal) {
        return sucursalService.listaDeVentasConDescuentoService(fechaInicio, fechaFinal);
    }

    @GetMapping("/detalle/{noVenta}")
    public List<DetalleVenta> listaDetalleVentaController(@PathVariable int noVenta) {
        return sucursalService.listaDetalleVentaService(noVenta);
    }
}
