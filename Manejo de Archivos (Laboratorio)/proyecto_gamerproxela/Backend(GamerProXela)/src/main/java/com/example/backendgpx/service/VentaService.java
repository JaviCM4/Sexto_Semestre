package com.example.backendgpx.service;

import com.example.backendgpx.extras.JsonUtil;
import com.example.backendgpx.extras.VentaCompleta;
import com.example.backendgpx.repository.VentaRepository;
import com.fasterxml.jackson.core.JsonProcessingException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class VentaService {

    private final VentaRepository ventaRepository;

    @Autowired
    public VentaService(VentaRepository ventaRepository) {
        this.ventaRepository = ventaRepository;
    }

    public Boolean realizarVentaService(VentaCompleta venta) {
        String detallesJson;
        try {
            detallesJson = JsonUtil.toJson(venta.getDetalles());
        } catch (JsonProcessingException e) {
            throw new RuntimeException("Error convirtiendo detalles a JSON", e);
        }

        return ventaRepository.realizarVentaRepository(
                venta.getSucursal(),
                venta.getNombre(),
                venta.getNit(),
                venta.getIdEmpleado(),
                venta.getDescuento(),
                detallesJson
        );
    }
}
