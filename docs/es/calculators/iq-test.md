# Test de IQ

[English](https://github.com/nutrifit-health/nutrifit-widgets/blob/main/docs/en/calculators/iq-test.md) · [Русский](https://github.com/nutrifit-health/nutrifit-widgets/blob/main/docs/ru/calculators/iq-test.md) · [Español](https://github.com/nutrifit-health/nutrifit-widgets/blob/main/docs/es/calculators/iq-test.md) · [Українська](https://github.com/nutrifit-health/nutrifit-widgets/blob/main/docs/uk/calculators/iq-test.md) · [Қазақша](https://github.com/nutrifit-health/nutrifit-widgets/blob/main/docs/kk/calculators/iq-test.md) · [O‘zbekcha](https://github.com/nutrifit-health/nutrifit-widgets/blob/main/docs/uz/calculators/iq-test.md)

[← Español](../CALCULATORS.md)

`iq-test` · [NutriFit](https://nutrifit.health/es/calculators/iq-test)

21–22 ejercicios de matrices, nueve versiones y una estimación numérica del IQ. Gratis y sin registro, con fuentes y explicación.

## Cómo usarlo

1. Resuelve dos ejercicios de práctica. Pulsa un elemento para añadirlo a la figura; vuelve a pulsarlo para quitarlo.
2. Busca reglas en filas y columnas. Selecciona tantos elementos como necesites. Puedes volver a respuestas anteriores.
3. Finaliza después de revisar las respuestas. La cifra de IQ incluye un intervalo y el número de respuestas correctas.

Reserva unos 30 minutos. No hay un límite estricto: la calibración original tampoco tenía límite de tiempo.

El PDF incluye el resultado y todos los ejercicios, con tus respuestas y las correctas. Al descargar, los datos del intento se envían al servidor para crear el archivo, sin guardarlos en una cuenta.

Se muestran tus respuestas guardadas y las claves de los autores: el resultado final, no un registro de tus pensamientos o clics. Ver las respuestas correctas ayuda a aprender. Repetir ejercicios conocidos ya no proporciona una estimación independiente del CI.

## Método y fórmula

Usamos las matrices, claves y parámetros de dificultad originales de OMIB (Koch y colaboradores, 2022). La respuesta se construye con 20 elementos; solo una coincidencia exacta obtiene crédito. El modelo 2PL considera qué ejercicios se resolvieron y EAP estima la capacidad a partir de todas las respuestas. El algoritmo de IQ Exact se implementó en TypeScript y se adaptó a nueve conjuntos originales. Ocho versiones tienen 22 ejercicios y una tiene 21: los autores excluyeron el ejercicio 7 del modelo y no se puntúa.

```text
P(respuesta correcta | θ) = 1 / (1 + exp(−a × (θ − b)))
IQ = 100 + 15 × EAP(θ)
Intervalo del 95% = IQ ± 1,96 × 15 × SD(θ | respuestas)
```

## Limitaciones

Calibración: 2561 aspirantes a facultades de medicina alemanas, edad media cercana a 19 años, sin supervisión ni límite de tiempo. No es una norma representativa de la población. No hay ajuste por edad. El test breve evalúa razonamiento con matrices (Gf), no todos los componentes de la inteligencia. La extensión a nueve conjuntos es nuestra adaptación, no una estandarización independiente.

La cifra de IQ es un índice aproximado respecto de la muestra original de OMIB. No sustituye una evaluación psicológica completa, no es un diagnóstico ni determina las capacidades o el valor de una persona.

Este test requiere percibir figuras visualmente. Las etiquetas y el teclado no sustituyen una evaluación adaptada para personas ciegas.

## Fuentes

- [Koch, Spinath, Greiff & Becker (2022): Development and Validation of the Open Matrices Item Bank](https://doi.org/10.3390/jintelligence10030041)
- [OMIB — GPLv3](https://osf.io/4km79/)
- [IQ Exact — MIT, EAP](https://github.com/iqexact/iq-exact-scoring/blob/2cf7f9e7a25d64706ae55ba36a2d865604e5035f/METHOD.md)

OMIB: Koch, Spinath, Greiff y Becker, 2022. Matrices y claves bajo GPLv3; SVG sin cambios. Los materiales originales y el JSON convertido están disponibles abajo. La referencia de cálculo de IQ Exact usa MIT. No hace falta comprar una licencia ni pagar por el resultado; se conservan las condiciones de las licencias abiertas.

## Insertar el test

```sh
npm install @nutrifit/widgets@^1.1.0
```

### React

```tsx
'use client';
import { IqTestFrame } from '@nutrifit/widgets';

export function IqTest() {
  return <IqTestFrame locale="es" theme="auto" />;
}
```

`<CalculatorFrame calculator="iq-test" locale="es" />` · `<WidgetFrame widget="iq-test" locale="es" />`

### JavaScript

```html
<div data-nutrifit-widget="iq-test" data-locale="es" data-theme="auto"></div>
<script src="https://nutrifit.health/widgets/v1/embed.js" defer></script>
```

### iframe

```html
<iframe
  src="https://nutrifit.health/embed/calculators/iq-test?lang=es&theme=auto"
  title="Test de IQ" loading="lazy" referrerpolicy="no-referrer"
  sandbox="allow-scripts allow-same-origin allow-forms allow-downloads allow-popups allow-popups-to-escape-sandbox"
  style="width:100%;height:1000px;border:0"
></iframe>
```

El adaptador npm carga el test alojado. La revisión PDF de esta versión requiere desplegar el frontend y backend actualizados de NutriFit.
