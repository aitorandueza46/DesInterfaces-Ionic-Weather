import { IdiomaService } from './idioma.service';

describe('IdiomaService', () => {
  it('traduce y sustituye parametros', () => {
    const servicio = new IdiomaService();
    servicio.cambiar('es');
    expect(servicio.t('dia.hoy')).toBe('Hoy');
    expect(servicio.t('actual.sensacion', { valor: 9 })).toBe('Sensación 9°');

    servicio.cambiar('en');
    expect(servicio.t('dia.hoy')).toBe('Today');
  });

  it('devuelve la clave si no existe', () => {
    expect(new IdiomaService().t('no.existe')).toBe('no.existe');
  });
});
