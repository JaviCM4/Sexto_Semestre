package com.example.backendgpx.controller;

import com.example.backendgpx.extras.*;
import com.example.backendgpx.service.ControlProductoService;
import com.fasterxml.jackson.core.JsonProcessingException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/control_productos")
@CrossOrigin(origins = "http://localhost:4200")
public class ControlProductoController {

    private ControlProductoService controlProductoService;

    @Autowired
    public ControlProductoController(ControlProductoService controlProductoService) {
        this.controlProductoService = controlProductoService;
    }

    @GetMapping("consultar/{idEmpleado}/{codigo}")
    public Integer consultarExistenciasProductoController(@PathVariable String idEmpleado, @PathVariable int codigo) {
        return controlProductoService.consultarExistenciasProductoService(idEmpleado, codigo);
    }

    @GetMapping("inventario/{codigo}/{sucursal}")
    public ResponseEntity<Inventario> obtenerInventarioController(@PathVariable int codigo, @PathVariable int sucursal) {
        Optional<Inventario> respuesta = controlProductoService.obtenerInventarioService(codigo, sucursal);
        return respuesta.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping("/ingresar")
    public Boolean ingresarProductosBodegaController(@RequestBody IngresoBodega ingreso) {
        String productosJson;
        try {
            productosJson = JsonUtil.toJson(ingreso.getProductos());
        } catch (JsonProcessingException e) {
            throw new RuntimeException("Error convirtiendo detalles a JSON", e);
        }
        return controlProductoService.ingresarProductosBodegaService(ingreso.getSucursal(), productosJson);
    }

    @PostMapping("/aumentar")
    public Boolean aumentarDisponibilidadProductosController(@RequestBody IngresoInventario ingreso) {
        String productosJson;
        try {
            productosJson = JsonUtil.toJson(ingreso.getProductos());
        } catch (JsonProcessingException e) {
            throw new RuntimeException("Error convirtiendo detalles a JSON", e);
        }
        return controlProductoService.aumentarDisponibilidadProductosService(ingreso.getSucursal(), productosJson);
    }
}
