package com.example.backendgpx.service;

import com.example.backendgpx.extras.Inventario;
import com.example.backendgpx.repository.ControlProductoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class ControlProductoService {

    private final ControlProductoRepository controlProductoRepository;

    @Autowired
    public ControlProductoService(ControlProductoRepository controlProductoRepository) {
        this.controlProductoRepository = controlProductoRepository;
    }

    public Integer consultarExistenciasProductoService(String idEmpleado, Integer codigo) {
        return controlProductoRepository.consultarExistenciasProductoRepository(idEmpleado, codigo);
    }

    public Boolean ingresarProductosBodegaService(int sucursal, String productosJson) {
        return controlProductoRepository.ingresarProductosBodegaRepository(sucursal, productosJson);
    }

    public Boolean aumentarDisponibilidadProductosService(int sucursal, String detalles) {
        return controlProductoRepository.aumentarDisponibilidadProductosRepository(sucursal, detalles);
    }

    public Optional<Inventario> obtenerInventarioService(int codigo, int sucursal) {
        return controlProductoRepository.obtenerInventarioRepository(codigo, sucursal);
    }
}
