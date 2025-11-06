import { Test, TestingModule } from '@nestjs/testing';
import { PasswordService } from './password.service';

describe('PasswordService', () => {
  let service: PasswordService;

  beforeEach(() => {
    service = new PasswordService();
  });

  it('Debe estar definido', () => {
    expect(service).toBeDefined();
  });

  it('Validar una contraseña fuerte', () => {
    const result = service.validatePassword('Hola123!');
    expect(result.valida).toBe(true);
    expect(result.errores).toHaveLength(0);
    expect(result.fuerza).toBe('Alta');
  });

  it('Marcar error si es muy corta', () => {
    const result = service.validatePassword('Hol12!');
    expect(result.valida).toBe(false);
    expect(result.errores).toContain('Debe tener al menos 8 caracteres');
    expect(result.fuerza).toBe('Débil');
  });

  it('Dectectar que falta número y símbolo', () => {
    const result = service.validatePassword('HolaMundo');
    expect(result.valida).toBe(false);
    expect(result.errores).toContain('Debe contener al menos un número');
    expect(result.errores).toContain('Debe contener al menos un símbolo especial');
    expect(result.fuerza).toBe('Media');
  });

  it('Marca error si contiene espacios', () => {
    const result = service.validatePassword('Hola Mundo23@!');
    expect(result.valida).toBe(false);
    expect(result.errores).toContain('No puede contener espacios');
    expect(result.fuerza).toBe('Débil');
  });
});
