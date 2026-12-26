// Calculadoras y simuladores de la sección "Calculadoras". Para agregar uno, copia un bloque y cambia sus datos.
//
//  titulo       nombre que se ve en la tarjeta
//  descripcion  qué hace (2 o 3 líneas)
//  etiquetas    palabras cortas bajo el dibujo (opcional)
//  vista        dibujo de la tarjeta: "vectores2d", "suma", "r3", "mru", "mrua" o "circular" (si lo omites sale un ícono)
//  enlace       dirección de la calculadora
//  autor        SOLO si lo hizo otra persona: su nombre. Sin "autor" se considera hecho por ti ("Mis calculadoras");
//               con "autor" va a la pestaña "Simuladores de otros autores" y la tarjeta muestra quién lo creó.
export const calculadoras = [
    {
        titulo: "Vectores 2D",
        descripcion:
            "Convierte un vector entre coordenadas cartesianas, polares y geográficas, lo grafica y muestra el procedimiento paso a paso.",
        etiquetas: ["2D", "Gráfico", "Paso a paso"],
        vista: "vectores2d",
        enlace: "https://henrybaio24.github.io/vectores2D/",
    },
    {
        titulo: "Suma y resta de vectores",
        descripcion:
            "Suma o resta hasta tres vectores en el plano o en el espacio, con los métodos del paralelogramo y del polígono y una guía para dibujarlo a mano.",
        etiquetas: ["2D y 3D", "Paralelogramo", "Polígono"],
        vista: "suma",
        enlace: "https://henrybaio24.github.io/vectores2D-3D/",
    },
    {
        titulo: "Simulador 3D de vectores",
        descripcion:
            "Maqueta interactiva en R³: editas las componentes y ves las cajas, el paralelogramo, el producto cruz y el volumen, con cada paso explicado.",
        etiquetas: ["3D", "Producto cruz", "Volumen"],
        vista: "r3",
        enlace: "https://henrybaio24.github.io/simulador_v3D/",
    },
    {
        titulo: "Simulador de MRU",
        descripcion:
            "Movimiento rectilíneo uniforme: ingresas la velocidad y la posición inicial, y calcula la posición en cualquier instante, la distancia recorrida y el tiempo para llegar a un punto.",
        etiquetas: ["Cinemática", "MRU", "GeoGebra"],
        vista: "mru",
        enlace: "https://www.geogebra.org/m/mcNKdKVy",
        autor: "Marcelo Fdez Rguez (GeoGebra)",
    },
    {
        titulo: "Laboratorio de MRUA",
        descripcion:
            "Movimiento acelerado: aceleras y frenas con una palanca, ves el velocímetro, el rastro y las gráficas x–t y v–t, y practicas problemas de alcance y de frenado.",
        etiquetas: ["Cinemática", "MRUA", "Gráficas"],
        vista: "mrua",
        enlace: "https://www.eduplusia.com/simulaciones/laboratorio-mrua",
        autor: "EduPlus IA (eduplusia.com)",
    },
    {
        titulo: "Movimiento circular uniforme",
        descripcion:
            "Cambias el radio, el período y la masa, y ves cómo varían la posición, la velocidad, la aceleración y la fuerza centrípeta con sus vectores.",
        etiquetas: ["Dinámica", "MCU", "Vectores"],
        vista: "circular",
        enlace: "https://www.walter-fendt.de/html5/phes/circularmotion_es.htm",
        autor: "Walter Fendt y Mario Alberto Gómez García",
    },
];