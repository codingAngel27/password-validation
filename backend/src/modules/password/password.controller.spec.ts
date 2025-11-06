import { Test, TestingModule } from '@nestjs/testing';
import { PasswordController } from './password.controller';
import { PasswordService } from './password.service';

describe('PasswordController', () => {
  let controller: PasswordController;
  let service: PasswordService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PasswordController],
      providers: [PasswordService],
    }).compile();

    controller = module.get<PasswordController>(PasswordController);
    service = module.get<PasswordService>(PasswordService);
  });

  it('Debe estar definido', () => {
    expect(controller).toBeDefined();
    expect(service).toBeDefined();
  });

  it('llama al servicio y devuelve el resultado de la validación', () => {
    const spy = jest.spyOn(service, 'validatePassword').mockReturnValue({
      valida: true,
      errores: [],
      fuerza: 'Alta',
    });

    const result = controller.validate({ password: 'Hola123!' });
    expect(result.valida).toBe(true);
    expect(result.fuerza).toBe('Alta');
    expect(spy).toHaveBeenCalledWith('Hola123!');
  });

  it('Retorna errores cuando el servicio detecta contraseña débil', () => {
    jest.spyOn(service, 'validatePassword').mockReturnValue({
      valida: false,
      errores: ['Debe tener al menos 8 caracteres'],
      fuerza: 'Débil',
    });

    const result = controller.validate({ password: 'abc' });
    expect(result.valida).toBe(false);
    expect(result.errores).toContain('Debe tener al menos 8 caracteres');
    expect(result.fuerza).toBe('Débil');
  });
});
