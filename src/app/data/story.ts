/**
 * "Nuestra historia" — página Nosotros y adelanto en la home.
 *
 * - `paragraphs`: un string por párrafo (se pueden agregar o quitar los que hagan falta).
 * - `teaser`: versión corta (2–3 líneas) para la home.
 * Se puede usar {fundacion} y {nombre}: se reemplazan por el año y el nombre de site.config.ts.
 */
export const STORY = {
  title: 'Una historia, un sueño y un nuevo comienzo…',
  paragraphs: [
    'Hay proyectos que nacen mucho antes de hacerse realidad. El nuestro comenzó hace muchos años, como un sueño, una idea que fue creciendo con el tiempo y que hoy finalmente empieza a tomar forma.',
    'Hoy tenemos la alegría de darle vida de la mano de mi hijo, mi socio y compañero de ideas, con quien compartimos mucho más que un proyecto: las ganas de construir algo propio, con compromiso, entusiasmo y una manera especial de entender nuestro trabajo.',
    'Soñamos con que nuestra inmobiliaria sea mucho más que un servicio de compra, venta y alquiler de propiedades. Queremos acompañar a cada persona desde el primer momento, escuchar sus necesidades, entender sus proyectos y ser parte de esos pasos importantes que muchas veces marcan el comienzo de una nueva etapa.',
    'Porque detrás de cada propiedad hay una historia, una ilusión, una decisión y nuevos sueños por cumplir.',
    'Hoy comenzamos este camino con mucha ilusión, convencidos de que los vínculos se construyen con confianza, compromiso y cercanía.',
    'Bienvenidos a este sueño que hoy comienza a hacerse realidad.',
  ],
  teaserTitle: 'Un sueño que hoy se hace realidad',
  teaser:
    'Nuestra inmobiliaria nació como un sueño de muchos años y hoy toma forma de la mano de padre e hijo. Queremos ser mucho más que un servicio: acompañarte desde el primer momento, porque detrás de cada propiedad hay una historia y nuevos sueños por cumplir.',
};

export function fillStory(text: string, site: { fullName: string; foundedYear: number }): string {
  return text.replaceAll('{nombre}', site.fullName).replaceAll('{fundacion}', String(site.foundedYear));
}
