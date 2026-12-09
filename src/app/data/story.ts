/**
 * "Nuestra historia" — página Nosotros y adelanto en la home.
 *
 * TODO [PEGAR TEXTO CUANDO LLEGUE]: reemplazar el texto de abajo por el que mande el cliente.
 * - `paragraphs`: un string por párrafo (se pueden agregar o quitar los que hagan falta).
 * - `teaser`: versión corta (2–3 líneas) para la home.
 * Se puede usar {fundacion} y {nombre}: se reemplazan por el año y el nombre de site.config.ts.
 */
export const STORY = {
  title: 'Una inmobiliaria moderna, con valores de siempre',
  paragraphs: [
    '{nombre} nació en {fundacion} con una idea simple: que comprar, vender o alquilar una propiedad sea una experiencia clara, segura y humana.',
    'Trabajamos con profesionalismo, honestidad y ética para que compres, vendas o alquiles con tranquilidad.',
    'Cada cliente es único, y trabajamos con tenacidad y compromiso para encontrar la mejor solución en cada caso.',
  ],
  teaserTitle: 'Cada cliente es único',
  teaser:
    'Desde {fundacion} trabajamos con tenacidad y compromiso para que cada operación sea una buena experiencia. Nos mueve la honestidad, la ética profesional y el deseo de acompañarte en una de las decisiones más importantes.',
};

export function fillStory(text: string, site: { fullName: string; foundedYear: number }): string {
  return text.replaceAll('{nombre}', site.fullName).replaceAll('{fundacion}', String(site.foundedYear));
}
