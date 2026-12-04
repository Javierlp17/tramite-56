import { test as base, expect, Page } from '@playwright/test';
import * as fs from 'node:fs/promises';
import * as path from 'node:path';

import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  ImageRun,
  HeadingLevel
} from 'docx';

type Fixtures = {
  page: Page;
};

export const test = base.extend<Fixtures>({
  page: async ({ page }, use, testInfo) => {

    const nombrePrueba = testInfo.title
      .replace(/[^a-zA-Z0-9-_]/g, '_');

    const carpeta = path.join(
      process.cwd(),
      'evidencias',
      nombrePrueba
    );

    await fs.mkdir(carpeta, { recursive: true });

    const capturas: {
      descripcion: string;
      ruta: string;
    }[] = [];

    let numero = 0;

    async function guardarCaptura(descripcion: string) {
      try {
        numero++;

        const ruta = path.join(
          carpeta,
          `${String(numero).padStart(3, '0')}.png`
        );

        await page.screenshot({
          path: ruta,
          fullPage: false,
          animations: 'disabled',
          timeout: 30000
        });

        capturas.push({
          descripcion,
          ruta
        });

        console.log(`Guardada evidencia: ${descripcion}`);

      } catch (error) {
        console.log('No se pudo guardar la captura:', error);
      }
    }

    const prototipo = Object.getPrototypeOf(
      page.locator('body')
    );

    const metodos = [
      'click',
      'dblclick',
      'fill',
      'check',
      'uncheck',
      'selectOption',
      'press',
      'setInputFiles'
    ];

    const originales: Record<string, Function> = {};

    const nombresAcciones: Record<string, string> = {
      click: 'Clic en',
      dblclick: 'Doble clic en',
      fill: 'Llenado del campo',
      check: 'Marcado de opción en',
      uncheck: 'Desmarcado de opción en',
      selectOption: 'Selección de opción en',
      press: 'Presión de tecla en',
      setInputFiles: 'Adjuntar archivo en'
    };

    for (const metodo of metodos) {

      originales[metodo] = prototipo[metodo];

      prototipo[metodo] = async function (...args: any[]) {

        const localizador = String(this);

        const elemento = localizador
          .replace(/^Locator@/, '')
          .replace(/^Locator\(/, '')
          .replace(/\)$/, '');

        try {

          const resultado = await originales[metodo]
            .apply(this, args);

          const descripcion =
            `Paso ${capturas.length + 1}. ` +
            `${nombresAcciones[metodo]}: ${elemento}`;

          await guardarCaptura(descripcion);

          return resultado;

        } catch (error) {

          await guardarCaptura(
            `Error durante ${nombresAcciones[metodo]}: ${elemento}`
          );

          throw error;
        }
      };
    }

    try {

      await use(page);

    } finally {

      // Restaurar los métodos originales
      for (const metodo of metodos) {
        prototipo[metodo] = originales[metodo];
      }

      // Crear el documento Word
      if (capturas.length > 0) {

        const contenido: Paragraph[] = [];

        contenido.push(
          new Paragraph({
            text: 'EVIDENCIAS DE EJECUCIÓN',
            heading: HeadingLevel.TITLE
          })
        );

        contenido.push(
          new Paragraph({
            children: [
              new TextRun({
                text: `Prueba: ${testInfo.title}`,
                bold: true,
                size: 24
              })
            ]
          })
        );

        contenido.push(
          new Paragraph({
            text: `Fecha: ${new Date().toLocaleString('es-SV')}`
          })
        );

        contenido.push(
          new Paragraph({
            text: `Total de evidencias: ${capturas.length}`
          })
        );

        for (const captura of capturas) {

          const imagen = await fs.readFile(captura.ruta);

          contenido.push(
            new Paragraph({
              children: [
                new TextRun({
                  text: captura.descripcion,
                  bold: true,
                  size: 24
                })
              ],
              spacing: {
                before: 300,
                after: 150
              }
            })
          );

          contenido.push(
            new Paragraph({
              children: [
                new ImageRun({
                  data: imagen,
                  transformation: {
                    width: 600,
                    height: 338
                  },
                  type: 'png'
                })
              ],
              spacing: {
                after: 300
              }
            })
          );
        }

        const documento = new Document({
          sections: [
            {
              children: contenido
            }
          ]
        });

        const archivo = await Packer.toBuffer(documento);

        await fs.writeFile(
          path.join(carpeta, 'Evidencias_Playwright.docx'),
          archivo
        );

        console.log('Word generado correctamente.');
      }
    }
  }
});

export { expect };
