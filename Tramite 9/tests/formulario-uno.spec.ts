import { test, expect } from './evidencias';
test.setTimeout(300_000); // Al inicio del test

test('test', async ({ page }) => {
  await page.goto('https://uat-keycloak-sdt.srs.gob.sv/realms/sdt-applicants/protocol/openid-connect/auth?client_id=dashboard&redirect_uri=https%3A%2F%2Fuat-sdt.srs.gob.sv%2Fmis-solicitudes&state=3e11774a-560e-4b10-8cca-1be42c1c902b&response_mode=fragment&response_type=code&scope=openid&nonce=3c8fca39-897e-43d0-a9de-eab0da8bc36a&code_challenge=m4nqQXnS1tkzqKfmGZXfr0J_j2x0ca6Yu2SwB67F-Kw&code_challenge_method=S256');
  await page.getByRole('textbox', { name: 'nombre@ejemplo.com' }).click();
  await page.getByRole('textbox', { name: 'nombre@ejemplo.com' }).fill('francisco.lopez@goes.gob.sv');
  await page.getByRole('textbox', { name: 'Introduzca su contraseña' }).click();
  await page.getByRole('textbox', { name: 'Introduzca su contraseña' }).fill('Wachiturro17"');
  await page.getByRole('button', { name: 'Iniciar sesión' }).click();
  await page.goto('https://uat-sdt.srs.gob.sv/mis-solicitudes');
  await page.getByRole('button', { name: 'Nueva solicitud' }).click();
  await page.getByRole('textbox', { name: 'Buscar procesos...' }).click();
  await page.getByRole('textbox', { name: 'Buscar procesos...' }).fill('8. ');
  await page.waitForTimeout(3000);
  await page.locator('div:nth-child(9) > .font-semibold.leading-3xl').click();
  await page.waitForTimeout(3000);
  await page.getByRole('button', { name: 'Iniciar trámite' }).click();
  await page.locator('button[data-slot="button"]:has(i.fa-arrow-up-right)').click();
  await page.getByRole('button', { name: 'Continuar' }).click();
  const comboTipoPoder = page.getByRole('combobox', {
  name: 'Seleccione el tipo de poder *',
});
await comboTipoPoder.waitFor({ state: 'visible' });
await comboTipoPoder.click();

const opcionPoder = page
  .getByRole('option', { name: 'Poder para profesional responsable' })
  .getByRole('paragraph');

await opcionPoder.waitFor({ state: 'visible' });
await opcionPoder.click();

// 1. Abrir el buscador / modal de expediente
const btnBuscarExpediente = page.getByRole('button', { name: /buscar expediente/i });
await btnBuscarExpediente.waitFor({ state: 'visible' });
await btnBuscarExpediente.click();

// 2. Escribir el expediente dentro del cuadro del buscador
const inputExpediente = page.getByRole('textbox', { name: /busque/i });
await inputExpediente.waitFor({ state: 'visible' });
await inputExpediente.fill('SRS-01622-PR-2026');

// 3. Ejecutar la búsqueda (si tiene botón de buscar)
await btnBuscarExpediente.click();

// 4. Seleccionar el resultado que coincida con tu expediente
const resultadoExpediente = page.getByRole('button', { name: /SRS-01622-PR-2026/i });
await resultadoExpediente.waitFor({ state: 'visible' });
await resultadoExpediente.click();
await page.waitForLoadState('networkidle');

const comboTipoModificacion = page.getByRole('combobox', {
  name: 'Seleccione el tipo de modificación a realizar *',
});
await comboTipoModificacion.waitFor({ state: 'visible' });
await comboTipoModificacion.click();

const opcionTipoModificacion = page
  .getByRole('option', { name: 'Adenda de poder' })
  .getByRole('paragraph');

await opcionTipoModificacion.waitFor({ state: 'visible' });
await opcionTipoModificacion.click();

  await page.getByRole('textbox', { name: 'Detalle el motivo de la' }).click();
  await page.getByRole('textbox', { name: 'Detalle el motivo de la' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Detalle el motivo de la' }).fill('PRUEBA AUTOMATIZADA ');
  await page.getByRole('textbox', { name: 'Detalle el motivo de la' }).press('CapsLock');

const nuevaFecha = page
  .locator('#nueva_fecha_de_terminacion_del_poder_otorgado-field')
  .getByRole('textbox', { name: 'DD/MM/YYYY' });

await nuevaFecha.waitFor({ state: 'visible' });
await nuevaFecha.click();
await nuevaFecha.fill('31/12/2026'); // Reemplaza por la fecha correspondiente

  await page.getByText('Selecciona un archivo').click();
  await page.getByLabel('Arrastra y Suelta o').setInputFiles('12.pdf');
  await page.getByRole('button', { name: 'Continuar' }).click();
  await page.getByRole('button', { name: 'Enviar' }).click();
  await page.getByRole('button', { name: 'Ver detalle' }).click();
  await page.getByRole('link', { name: 'parcial para inscripción de' }).click();
  await page.getByRole('radio', { name: 'Tarjeta' }).click();
  await page.getByRole('textbox', { name: 'Nombre que aparece en la' }).click();
  await page.getByRole('textbox', { name: 'Nombre que aparece en la' }).fill('Javier Lopez');
  await page.getByRole('textbox', { name: '0000 0000 0000' }).click();
  await page.getByRole('textbox', { name: '0000 0000 0000' }).fill('9999998523950797');
  await page.getByRole('textbox', { name: 'MM/YY' }).click();
  await page.getByRole('textbox', { name: 'MM/YY' }).fill('12/30');
  await page.getByRole('textbox', { name: 'MM/YY' }).press('Tab');
  await page.getByRole('textbox', { name: '000', exact: true }).fill('123');
  await page.getByRole('textbox', { name: 'Ingresar correo electrónico' }).click();
  await page.getByRole('textbox', { name: 'Ingresar correo electrónico' }).fill('francisco.lopez');
  await page.getByRole('textbox', { name: 'Ingresar correo electrónico' }).press('Alt+ControlOrMeta+@');
  await page.getByRole('textbox', { name: 'Ingresar correo electrónico' }).fill('francisco.lopez@goes.gob.sv');
  await page.getByRole('textbox', { name: 'Número de contacto*' }).click();
  await page.getByRole('textbox', { name: 'Número de contacto*' }).fill('7494 3043');
  await page.getByRole('button', { name: 'Pagar $' }).click();
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Descargar comprobante' }).click();
  const download = await downloadPromise;
  await page.getByRole('button', { name: 'Volver al detalle de trámite' }).click();
  await page.goto('https://uat-dashboard-sdt.srs.gob.sv/?page=1&logout_reason=inactivity');
  await page.goto('https://uat-keycloak-sdt.srs.gob.sv/realms/sdt/protocol/openid-connect/auth?client_id=dashboard&redirect_uri=https%3A%2F%2Fuat-dashboard-sdt.srs.gob.sv%2F%3Fpage%3D1%26logout_reason%3Dinactivity&state=66ede5bc-eb93-4433-9f08-ed108a6495d0&response_mode=fragment&response_type=code&scope=openid&nonce=a5f588be-a6c2-47c5-bdde-9f08c2c8953e&code_challenge=9NPRkq-H3noC9mFHLYexGQOJfi_JtszVaK1FWXtVXDI&code_challenge_method=S256');
  await page.getByRole('textbox', { name: 'nombre@ejemplo.com' }).click();
  await page.getByRole('textbox', { name: 'nombre@ejemplo.com' }).fill('francisco.lopez@goes.gob.sv');
  await page.getByRole('textbox', { name: 'Introduzca su contraseña' }).click();
  await page.getByRole('textbox', { name: 'Introduzca su contraseña' }).fill('Wachiturro17"');
  await page.getByRole('textbox', { name: 'Introduzca su contraseña' }).press('Enter');

const botonRemove = page.locator('button[aria-label="Remove"]').first();
const contenedorGroup = botonRemove.locator('xpath=ancestor::*[contains(concat(" ", normalize-space(@class), " "), " group ")][1]');

await contenedorGroup.scrollIntoViewIfNeeded();
await contenedorGroup.hover();

// Espera un momento a que complete la transición de 200ms y sea visible
await botonRemove.waitFor({ state: 'visible' });
await botonRemove.click();
  await page.waitForTimeout(5000);

  await page.getByRole('link', { name: 'Modificaciones de poderes' }).click();
  await page.getByRole('button', { name: 'Enviar' }).click();
  await page.goto('https://uat-dashboard-sdt.srs.gob.sv/?page=1&logout_reason=inactivity');
  await page.goto('https://uat-sdt.srs.gob.sv/mis-solicitudes');
 await page.waitForTimeout(5000);

 await page.getByRole('button', { name: /^Acciones para trámite/i }).first().click();
await page.getByRole('menuitem', { name: /Ver detalles/i }).click();
 await page.getByTestId('accept-button').click();
  await page.getByRole('link', { name: 'complementario para inscripci' }).click();
  await page.getByRole('radio', { name: 'Tarjeta' }).click();
  await page.getByRole('textbox', { name: 'Nombre que aparece en la' }).click();
  await page.getByRole('textbox', { name: 'Nombre que aparece en la' }).fill('Javier Lopewz');
  await page.getByRole('textbox', { name: '0000 0000 0000' }).click();
  await page.getByRole('textbox', { name: '0000 0000 0000' }).fill('9999998523950797');
  await page.getByRole('textbox', { name: 'MM/YY' }).click();
  await page.getByRole('textbox', { name: 'MM/YY' }).fill('12/30');
  await page.getByRole('textbox', { name: '000', exact: true }).click();
  await page.getByRole('textbox', { name: '000', exact: true }).fill('123');
  await page.getByRole('textbox', { name: 'Ingresar correo electrónico' }).click();
  await page.getByRole('textbox', { name: 'Ingresar correo electrónico' }).fill('francisco.lopez@goes.gob.sv');
  await page.getByRole('textbox', { name: 'Número de contacto*' }).click();
  await page.getByRole('textbox', { name: 'Número de contacto*' }).fill('7494 3043');
  await page.getByRole('button', { name: 'Pagar $' }).click();
  const download1Promise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Descargar comprobante' }).click();
  const download1 = await download1Promise;
  await page.getByRole('button', { name: 'Volver al detalle de trámite' }).click();
  await page.goto('https://uat-dashboard-sdt.srs.gob.sv/tramite');
const filaRemove2 = page
  .getByRole('row')
  .filter({ has: page.locator('button[aria-label="Remove"]') })
  .first();

const zonaHover2 = (await filaRemove2.count()) > 0
  ? filaRemove2
  : page.locator('button[aria-label="Remove"]').first();

await zonaHover2.scrollIntoViewIfNeeded({ timeout: 10000 });
await zonaHover2.hover({ timeout: 10000 });

const botonRemove2 = page.locator('button[aria-label="Remove"]').first();
await botonRemove2.waitFor({ state: 'visible', timeout: 10000 });
await botonRemove2.click();

 await page.waitForTimeout(6000);

  await page.getByRole('link', { name: 'Modificaciones de poderes' }).click();
  await page.getByRole('button', { name: 'Enviar' }).click();

  const botonUsuario = page.getByRole('button', { name: /francisco\.lopez@/i }).first();
await botonUsuario.click();

const opcionCerrarSesion = page.getByRole('menuitem', { name: /cerrar sesión/i });
await opcionCerrarSesion.waitFor({ state: 'visible', timeout: 10000 });
await opcionCerrarSesion.click();
  await page.getByRole('textbox', { name: 'nombre@ejemplo.com' }).click();
  await page.getByRole('textbox', { name: 'nombre@ejemplo.com' }).click();
  await page.getByRole('textbox', { name: 'nombre@ejemplo.com' }).fill('liderusuariosdt@gmail.com');
  await page.getByRole('textbox', { name: 'Introduzca su contraseña' }).click();
  await page.getByRole('textbox', { name: 'Introduzca su contraseña' }).fill('LiderUsuarioSDT2308');
  await page.getByRole('button', { name: 'Iniciar sesión' }).click();

 const botonRemove3 = page.locator('button[aria-label="Remove"]').first();
const contenedorGroup3 = botonRemove3.locator('xpath=ancestor::*[contains(concat(" ", normalize-space(@class), " "), " group ")][1]');

await contenedorGroup3.scrollIntoViewIfNeeded();
await contenedorGroup3.hover();

// Espera un momento a que complete la transición de 200ms y sea visible
await botonRemove3.waitFor({ state: 'visible' });
await botonRemove3.click();
  await page.waitForTimeout(5000);

  await page.getByRole('link', { name: 'Modificaciones de poderes' }).click();
  await page.getByRole('button', { name: 'Aprobar' }).click();
  await page.getByRole('button', { name: 'Aprobar' }).click();
  const firmaFavorable = page
  .getByRole('link', { name: /firma favorable.*terminación/i })
  .or(page.getByRole('button', { name: /firma favorable.*terminación/i }))
  .or(page.getByRole('menuitem', { name: /firma favorable.*terminación/i }))
  .first();

await firmaFavorable.waitFor({ state: 'visible', timeout: 25000 });
await firmaFavorable.scrollIntoViewIfNeeded({ timeout: 10000 });
await firmaFavorable.click();
  await page.getByRole('button', { name: 'Firmar' }).click();
  await page.getByRole('textbox', { name: 'Escribe tu usuario' }).click();
  await page.getByRole('textbox', { name: 'Escribe tu usuario' }).fill('4969169');
  await page.getByRole('textbox', { name: 'Escribe tu contraseña' }).click();
  await page.getByRole('textbox', { name: 'Escribe tu contraseña' }).fill('agw#h#89');
  await page.getByRole('textbox', { name: 'Ingresa tu PIN' }).click();
  await page.getByRole('textbox', { name: 'Ingresa tu PIN' }).fill('Test2026');
  await page.getByRole('button', { name: 'Aceptar' }).click();

  await page.getByRole('button', { name: 'Volver a Detalle' }).click();
  await page.getByRole('link', { name: 'Resolución otorgada Visualiza' }).click();
  await page.getByRole('button', { name: 'Volver a Detalle' }).click();
  await page.goto('https://uat-sdt.srs.gob.sv/mis-solicitudes');
   await page.getByRole('button', { name: /^Acciones para trámite/i }).first().click();
await page.getByRole('menuitem', { name: /Ver detalles/i }).click();
 await page.getByTestId('accept-button').click();
 await page.getByText('Resolución otorgada', { exact: true }).first().click();
  await page.getByRole('link', { name: 'Plantilla favorable modificación de vigencia - Firmado v1' }).click();
});