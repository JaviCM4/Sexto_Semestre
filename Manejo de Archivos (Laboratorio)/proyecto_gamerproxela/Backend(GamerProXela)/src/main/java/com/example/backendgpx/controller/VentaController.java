package com.example.backendgpx.controller;

import com.example.backendgpx.extras.VentaFila;
import com.example.backendgpx.extras.VentaCompleta;
import com.example.backendgpx.service.VentaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/venta")
@CrossOrigin(origins = "http://localhost:4200")
public class VentaController {

    private VentaService ventaService;

    @Autowired
    public VentaController(VentaService ventaService) {
        this.ventaService = ventaService;
    }

    @PostMapping("/realizar")
    public Boolean realizarVentaController(@RequestBody VentaCompleta request) {
        return ventaService.realizarVentaService(request);
    }
}
