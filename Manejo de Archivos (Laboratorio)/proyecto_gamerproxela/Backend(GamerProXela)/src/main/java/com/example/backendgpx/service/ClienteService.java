package com.example.backendgpx.service;

import com.example.backendgpx.model.Cliente;
import com.example.backendgpx.repository.ClienteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.Optional;

@Service
public class ClienteService {

    private final ClienteRepository clienteRepository;

    @Autowired
    public ClienteService(ClienteRepository clienteRepository) {
        this.clienteRepository = clienteRepository;
    }

    public Optional<Cliente> obtenerClienteService(int nit) {
        return clienteRepository.obtenerClienteRepository(nit);
    }

    public void nuevoClienteService(Cliente cliente) {
        clienteRepository.save(cliente);
    }

    public Boolean actualizarClienteService(Cliente cliente) {
        return clienteRepository.actualizarClienteRepository(cliente.getNit(), cliente.getNombres(), cliente.getApellidos(), cliente.getCorreo(), cliente.getTelefono(), cliente.getDireccion());
    }

    public void imcrementarTarjetaService(int nit) {
        clienteRepository.incrementarMembresiaRepository(nit);
    }

    public Integer obtenerPuntosClienteService(int nit) {
        return clienteRepository.obtenerPuntosClienteRepository(nit);
    }

    public void descontarPuntosClienteService(int nit, int puntosADescontar) {
        clienteRepository.descontarPuntosClienteRepository(nit, puntosADescontar);
    }

    public Integer obtenerTarjetaService(int nit) {
        return clienteRepository.obtenerTarjeta(nit);
    }

    public Boolean verificarPagosAcumuladosService(int nit) {
        return clienteRepository.verificarPagosAcumuladosRepository(nit);
    }

    public String aumentarPuntosClienteService(int nit, int pago) {
        return clienteRepository.aumentarPuntosClientesRepository(nit, pago);
    }
}
