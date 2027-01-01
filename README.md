# Deriva

**Una pieza de sonido e imagen que se compone sola con lo que está pasando ahora en Donostia.**

El mar, el aire, el cielo y el tráfico mueven un sintetizador. Lo que suena mueve un caleidoscopio de caracteres. Nadie la toca y nunca se repite: cada día es otra pieza.

**[Verla y oírla](https://sanhuaaan.github.io/deriva-web/)** (pensada para un ordenador, con sonido).

> Este repositorio solo contiene la web publicada, generada automáticamente: no se edita a mano.

Lo que sigue explica cómo funciona por dentro.

## 1. La cadena

Todo Deriva es una cadena de tres eslabones, y cada uno solo escucha al anterior.

```mermaid
flowchart LR
  D["<b>Datos</b><br/>el oleaje, la marea, el viento,<br/>la lluvia, las nubes, el cielo y el tráfico"] --> S["<b>Sonido</b><br/>un sintetizador modular<br/>hecho en el navegador"] --> I["<b>Imagen</b><br/>un caleidoscopio de caracteres<br/>con vida propia"]
```

Nunca al revés, y nunca de los datos a la imagen: si un dato no suena, no se ve.

1. **El dato no es la señal: es el potenciómetro.** Ningún dato se convierte en sonido directamente. Cada uno mueve un mando: un tempo, un filtro, una escala, cuántas notas.
2. **La imagen solo escucha.** Ni la hora ni la marea llegan a la pantalla si no es sonando. Por eso lo que se ve va siempre con lo que se oye.
3. **La naturaleza es el paisaje; la ciudad, el pulso.** El mar, el aire y el cielo mueven las voces y la armonía. El tráfico mueve la percusión, que toca al tempo de la ola, y poco más: cuántas notas lleva cada acorde.

## 2. Los datos

Todo sale de fuentes públicas que el navegador consulta directamente. No hay servidor propio.

Hay tres clases de dato. Los **modelos** son previsiones calculadas para el punto de Donostia. Las **medidas** son aparatos reales cerca de la bahía, y cuando existen mandan sobre el modelo. Y hay cosas que el navegador **calcula** solo, como la posición del sol y las estrellas.

| Familia | Fuente | Qué da | Cada cuánto | Clase |
|---|---|---|---|---|
| El mar | **Open-Meteo, API marina** | Mar de fondo, mar de viento, segundo mar de fondo, nivel del mar, corriente y temperatura del agua | Serie cada 15 min, con previsión | modelo |
| El mar | **Boya de Pasaia II (Puertos del Estado)** | Periodo y rumbo del oleaje, temperatura del agua. Su periodo, cuando la medida es reciente, es el reloj de todo | Cada hora | medida |
| El aire | **Open-Meteo, API de tiempo** | Viento, lluvia, temperatura, nubes por capas, visibilidad, presión, humedad, rocío y código de tiempo | El instante actual | modelo |
| El aire | **Estación de Santa Clara (Euskalmet), en la isla** | Viento, rachas y dirección, temperatura, humedad y radiación solar: cuánto sol pasa de verdad | Cada 10 min | medida |
| El aire | **Pluviómetro de Miramon y barómetro del puerto de Pasaia (Euskalmet)** | La lluvia que cae y la presión, con su tendencia | Cada 10 min | medida |
| La ciudad | **Estaciones de Easo y Ategorrieta (Gobierno Vasco)** | NO2 del tráfico: el ajetreo de la ciudad | Cada hora, con unas 2,5 h de retraso | medida |
| La ciudad | **Open-Meteo, calidad del aire** | NO2 del modelo, por si no hay medida reciente | Cada hora | modelo |
| La ciudad | **Dbizi, por CityBikes** | Bicis libres en cada estación: lo que cambia son las que se cogen y se dejan | Cada minuto | medida |
| El cielo | **NOAA, índice Kp** | Actividad geomagnética, para la aurora | Cada 3 h | medida |
| El cielo | **Cálculo en el navegador** | Sol, luna, estrellas y planetas a la vista desde Donostia | Con el reloj de quien mira | cálculo |
| El día | **La fecha de Madrid** | La semilla: lo que ese día se sortea igual cada vez que se abre | Una al día | cálculo |

Una medida nunca es imprescindible: si una estación falla o llega con retraso, vale el modelo. Solo entran señales medidas o calculadas; no hay calendarios ni horarios. Si un domingo suena distinto, es porque hay menos tráfico, no porque lo diga una tabla.

## 3. El instrumento

Las voces, agrupadas por lo que las hace sonar. Todas salen por el mismo sitio.

```mermaid
flowchart LR
  subgraph MAR["Del mar de fondo y la marea"]
    A["pad"]
    C["rompiente"]
    F["sub"]
    G["acordes"]
  end
  subgraph AIRE["Del mar de viento y del aire"]
    B["campanas"]
    D["melodía"]
  end
  subgraph CIELO["Del cielo"]
    E["lluvia"]
    I["cielo: estrellas y planetas"]
    J["clima: trueno y sirena"]
  end
  subgraph CIUDAD["De la ciudad"]
    H["percusión"]
  end
  subgraph DIA["De los momentos del día"]
    K["lead"]
    N["solista"]
    L["arco, cascada y coro"]
    M["la pared"]
  end
  subgraph BUS["Efectos comunes"]
    ECO["eco ping-pong"]
    NUBE["nube de granos"]
    REV["reverb"]
  end
  subgraph MASTER["Máster"]
    PB["paso bajo de las nubes"] --> COMP["compresor"] --> CINTA["cinta de cassette"]
  end
  MAR --> BUS
  AIRE --> BUS
  CIELO --> BUS
  CIUDAD --> BUS
  DIA --> BUS
  BUS --> MASTER
  MASTER --> OUT(["lo que se oye"]) --> IMG(["la imagen, que solo escucha"])
```

| Voz | La hace sonar | Cuándo suena |
|---|---|---|
| **Pad** | El mar de fondo y la marea | Siempre; a ratos descansa |
| **Rompiente** | El mar de fondo y la marea | En las crestas del mar de fondo, si hay mar suficiente |
| **Sub** | El mar de fondo y la marea | Casi siempre, más fuerte en pleamar; a ratos descansa |
| **Acordes** | El mar de fondo y la marea | En frases de hasta cuatro, uno por cresta de una serie de olas; luego callan |
| **Campanas** | El mar de viento y el aire | Con mar de viento, en sus crestas |
| **Melodía** | El mar de viento y el aire | Con viento de 3 km/h o más |
| **Glitch** | El mar de viento y el aire | Con rachas 15 km/h por encima del viento medio, por momentos de unos segundos; calla durante los solos |
| **Lluvia** | El cielo | Con lluvia, nieve o granizo |
| **Cielo** | El cielo | De noche, con estrellas y planetas a la vista |
| **Clima** | El cielo | Trueno con tormenta; sirena con niebla |
| **Percusión** | La ciudad | Con ajetreo del 8 % o más; los golpes de las bicis, siempre que se muevan |
| **Lead** | Los momentos del día | Una frase al empezar cada parte del día; una o dos notas en cada tramo de la marea |
| **Solista** | Los momentos del día | Cada pocos minutos, un solo de unas cuantas olas |
| **Arco, cascada y coro** | Los momentos del día | Muy pocas veces: tras una frase larga del lead, con un golpe de luz, cuando el sol cruza el horizonte |
| **La pared** | Los momentos del día | Un módulo cada vez, de los uno a tres que se montan ese día |

Funciona como un sintetizador modular: los datos son las fuentes de control, y las voces y los efectos son los módulos. El **periodo de la ola es el reloj** de todo: marca cuándo cambia el pad, cuándo entra un acorde y a qué tempo va la percusión.

El **lead** canta una frase lenta cuando empieza una parte del día. Cada pocos minutos toca además un **solo**, con otro sonido, de metal con aire: empieza cuando le toca, suenen o no acordes, y frasea a su pulso: si suena un acorde busca sus notas; si no, toca sobre el pad, y los acordes se le unen cuando llegan.

Cada día se montan además de uno a tres módulos de **la pared**, de once posibles, y suena uno cada vez: un canon o un dúo sobre las frases del lead, un arpegio que sube o baja según crezca o mengüe el mar, un pulso al paso del segundo mar de fondo, y otros.

## 4. Qué mueve qué

El mapa de punta a punta: cada dato, lo que hace en el sonido y lo que ese sonido hace en la imagen.

### El mar

| Dato | En el sonido | En la imagen |
|---|---|---|
| **Mar de fondo**<br/><sub>altura, periodo y rumbo</sub> | Es <b>el reloj de todo</b>: la ola marca el tiempo del pad, la rompiente, los acordes, el eco y la percusión. En cada cresta, los acordes <b>bajan de afinación</b> todos a una y vuelven despacio, más cuanto más mar. Y su altura <b>satura la reverb de los acordes</b>: en calma, limpia; con mar grande, rota, una masa. El <b>pad</b> se abre con la altura; mientras suenan acordes canta su raíz o su quinta y, cuando callan, pasea de nota en algunos valles. La <b>rompiente</b> da un golpe en las crestas si hay mar suficiente, más fuerte cuanto más alta la ola. Los <b>acordes</b> van en frases que traen las series de olas: una cresta alta abre la frase y cada cresta trae otro acorde. La altura dice también cuántas notas toca el <b>solista</b> en cada frase. El rumbo lleva el timbre de las campanas y la melodía del metal (mar del norte) a la cuerda (del oeste). | Cada nota del pad siembra una bellota junto al centro. Cada golpe de la rompiente, un anillo grande. Cada nota de un acorde, una flor, y el acorde elige la simetría. Los graves aceleran la vida y engordan las celdas. |
| **Mar de viento**<br/><sub>altura y dirección</sub> | <b>Campanas</b> en sus crestas, más cuanto más mar, a un lado si llega de otra dirección que el mar de fondo. Hace temblar el timbre del pad. Con la mar picada, los <b>acordes</b> entran pulsados; con la mar llana, lentos. | Cada campana, un pentominó R: pequeño y de vida larga y caótica, como la cola de una campana. Más lejos del centro cuanto más aguda. |
| **Marea**<br/><sub>nivel del mar ahora</sub> | El <b>sub</b> grave, más fuerte en pleamar. Sube el registro del pad y abre su filtro. Su altura en cinco momentos del día da <b>el tema del día</b>: las cinco notas que cantan el lead y el solista. | No siembra nada propio: llega como graves. Con pleamar, la vida va algo más deprisa y las celdas engordan. |
| **Recorrido de la marea del día**<br/><sub>de la bajamar a la pleamar: vivas o muertas</sub> | <b>La tónica del día</b>: de fa (mareas muertas) a mi (vivas), por quintas. | <b>El color del día</b>: del verde azulado de las mareas más muertas al verde amarillento de las más vivas, pasando por azul, violeta, magenta, rojo, naranja y amarillo. |
| **Corriente**<br/><sub>velocidad</sub> | Cuánto se desafinan entre sí las notas del pad y de los acordes, y algo más de chorus. | Indirecto: los batidos mueven el nivel y el brillo. |
| **Temperatura del agua** | La forma de onda de los acordes: fría, senos o cuadrada; ni fría ni templada, triángulo o cuadrada; templada, sierra o triángulo. La altura del sol la funde con sus vecinas: de noche, más redonda; a mediodía, más rica. | Con sierra hay más brillo: el color menos gris y la vida más inquieta. |
| **Previsión y segundo mar de fondo**<br/><sub>si el mar crece o mengua en 6 h</sub> | Si ese día están montados en la pared: un arpegio que sube o baja según vaya el mar, y un pulso al periodo del segundo mar. | Un planeador por nota del arpegio; una pareja de celdas por golpe. |

### El aire

| Dato | En el sonido | En la imagen |
|---|---|---|
| **Viento**<br/><sub>velocidad, rachas y dirección</sub> | <b>La melodía del viento</b>: con más viento, más notas, más rápidas, más secas y con saltos. Las rachas desordenan el ritmo. La dirección, el paneo. También dispersa la nube de granos. En los <b>acordes</b>, abre más el filtro de cada nota y le da resonancia; las rachas les añaden un mordisco de FM. Al <b>solista</b> le da el soplo, y las rachas, el vibrato. Con el viento racheado aparece el <b>glitch</b>: ráfagas de percusión muy rápida, de ruido digital, al compás de la percusión; vienen por momentos y callan. | Cada nota, un planeador, que echa a andar. Con viento fuerte, muchos a la vez. |
| **Temperatura** | Ya no pone el modo de la escala (lo pone la claridad del día). Matiza el carácter: con calor, todo más abierto y brillante; con frío, más cerrado, con más reverb y más sub. | El color de acento, la tinta de lo que nace: con frío, casi el complementario; con calor, un vecino más claro. |
| **Lluvia**<br/><sub>milímetros y tipo</sub> | <b>Gotas</b> en instantes al azar, más con más lluvia. Con nieve son copos, suaves y largos; con granizo, piedras secas. | Cada gota, un parpadeo: tres celdas en fila que laten. |
| **Tormenta**<br/><sub>código de tiempo</sub> | Cada <b>rayo</b> abre un instante el filtro de las nubes y trae su <b>trueno</b>, un golpe grave afinado en la tónica. | Cada trueno, polvo por todo el tablero. |
| **Niebla**<br/><sub>visibilidad</sub> | Mucho antes de la niebla, <b>difumina los acordes</b>: con el aire limpio suenan nítidos; con bruma pierden el ataque y queda solo su reverb. Con niebla de verdad, la mezcla se apaga (el filtro se cierra) y crece la reverb, y suena una <b>sirena</b>. | Cada sirena, una línea desde el centro. Con el sonido apagado, el color se agrisa y la vida se calma. |
| **Presión**<br/><sub>anticiclón o borrasca</sub> | El <b>ancho del pulso</b> de los acordes, cuando su forma es la cuadrada: con anticiclón, ancha y hueca; con borrasca, estrecha y nasal. También empuja el carácter del día. | No siembra nada propio: llega con las notas de los acordes. |
| **Humedad y punto de rocío** | Si ese día están montados en la pared: con aire húmedo, la frase del lead se repite en <b>canon</b> hasta tres veces; y lo cerca que esté la temperatura del rocío fija el intervalo de un <b>dúo</b>. | Un parpadeo por cada nota del canon y del dúo. |

### El cielo

| Dato | En el sonido | En la imagen |
|---|---|---|
| **Nubes**<br/><sub>cuánto cielo cubren</sub> | Un <b>paso bajo sobre toda la mezcla</b>: de 18 kHz con el cielo despejado a entre 1500 y 600 Hz cubierto, según lo oscuro que esté el día. La lluvia y el glitch no pasan por él. Lo abierto del filtro del <b>solista</b> sale también de la claridad. Y <b>el modo de la escala</b>: a día más claro, más mayor (despejado, lidio; cubierto, eólico), con un escalón menos de noche, con lluvia y con temporal. | Cielo cubierto: color más gris, menos nacimientos y menos chispas. |
| **Sol, luna, estrellas y planetas**<br/><sub>calculados con la hora y el lugar</sub> | <b>Destellos</b> por cada estrella a la vista (la nota por su puesto, el timbre por su color) y un tono quieto por planeta. De noche, más espacio y todo más oscuro. La estación alarga las notas en invierno. | Cada destello, un punto suelto lejos del centro, que titila y se apaga. |
| **Aurora**<br/><sub>índice Kp, clima espacial</sub> | Un velo que casi nunca se monta: solo con actividad geomagnética. | Solo llega mezclado en lo que suena. |

### La ciudad

| Dato | En el sonido | En la imagen |
|---|---|---|
| **Ajetreo de la ciudad**<br/><sub>NO2 del tráfico, medido</sub> | <b>La percusión</b>: cuántos golpes y su volumen. Por debajo de un 8 %, calla. Y cuántas notas de cada acorde suenan. Toca al tempo de la ola: la ciudad no trae reloj propio. | Cada golpe grave, un anillo pequeño en el centro. Cada madera, una pareja de celdas que muere enseguida. Cada roce, polvo por fuera. |
| **Bicis públicas**<br/><sub>Dbizi: las que se cogen y se dejan, al minuto</sub> | <b>Golpes de ruido en la percusión</b>, uno por bici: seco y agudo si la cogen, más grave y largo si la dejan. Caen a contratiempo, repartidos por el minuto siguiente, del lado de su estación. Suenan aunque el resto de la percusión calle; entonces, más lejos, casi todo eco. | La bici que se coge, un trazo corto hacia fuera; la que se deja, un bloque que se queda quieto. Las dos, del lado de su estación. |

### El día

| Dato | En el sonido | En la imagen |
|---|---|---|
| **La fecha**<br/><sub>la semilla del día</sub> | Los timbres (entre los que deja elegir cada dato), la sucesión de acordes y los ritmos de percusión de ese día. Lo que da identidad al día es igual cada vez que se abre; el detalle (cada gota, cada destello, cada adorno) no se repite. | Cada acorde gira el color alrededor del tono del día, hasta 45°. |

## 5. La imagen

Un juego de la vida de Conway plegado como un caleidoscopio, que el sonido no deja de sembrar.

La pantalla es un tablero de celdas vivas o muertas. La regla es la de Conway: una celda nace si tiene 3 vecinas vivas y sigue viva con 2 o 3. Cada celda se dibuja con dos caracteres.

- **Cada nota siembra una figura.** Qué figura depende de la voz; la altura de la nota la aleja del centro (los graves dentro, los agudos fuera) el paneo dice hacia qué lado cae, y la fuerza, el tamaño de los anillos y la cantidad de polvo.
- **El caleidoscopio sale de la regla.** Cada figura se siembra también en todos sus reflejos. Como la regla es simétrica, la imagen sigue siéndolo generación tras generación. Solo con las simetrías de 8 y de 16, que ocupan el cuadrado central, las franjas de los lados enseñan su reflejo. Cada acorde elige la simetría: 2, 4, 8 o 16.
- **Ni se apaga ni se llena.** El sonido siembra sin parar, las celdas mueren de viejas a las 70 generaciones y, con más de un 30 % del tablero vivo, se deja de sembrar. En silencio, la vida se para.

### Qué siembra cada voz

**Sembrar es encender celdas.** Un juego de la vida no hace nada si el tablero está vacío: alguien tiene que encender las primeras celdas. Aquí lo hacen las notas. Cada vez que suena una, se enciende en el tablero una figura pequeña, y a partir de ahí la regla de la vida la hace crecer, moverse o morir.

**Cada voz enciende una figura distinta**, elegida por cómo se comporta después, para que se parezca a su sonido: la nota larga del pad siembra algo que crece durante mucho tiempo; un golpe seco, algo que muere al instante.

| Voz | Al sonar | Poco después | Qué le pasa | Dónde cae |
|---|---|---|---|---|
| **Pad** | <img src="figuras/pad-0.svg" width="70" height="38" alt=""> | <img src="figuras/pad-1.svg" width="109" height="59" alt=""><br/><sub>24 generaciones</sub> | Crece mucho y durante mucho tiempo: la nota larga del fondo | Junto al centro |
| **Campanas** | <img src="figuras/campanas-0.svg" width="38" height="38" alt=""> | <img src="figuras/campanas-1.svg" width="70" height="62" alt=""><br/><sub>12 generaciones</sub> | Vive mucho y de forma caótica, como la cola de una campana | Más lejos del centro cuanto más aguda |
| **Melodía** | <img src="figuras/melodia-0.svg" width="38" height="38" alt=""> | <img src="figuras/melodia-1.svg" width="54" height="54" alt=""><br/><sub>8 generaciones</sub> | Se desplaza en diagonal sin cambiar de forma: cada nota echa a andar | Más lejos cuanto más aguda |
| **Acordes** | <img src="figuras/acordes-0.svg" width="38" height="38" alt=""> | <img src="figuras/acordes-1.svg" width="54" height="54" alt=""><br/><sub>3 generaciones</sub> | Se abre en cuatro. Además, cada acorde elige la simetría | Una flor por cada nota del acorde |
| **Lluvia** | <img src="figuras/lluvia-0.svg" width="38" height="22" alt=""> | <img src="figuras/lluvia-1.svg" width="38" height="38" alt=""><br/><sub>1 generación</sub> | Late en el sitio: pasa de horizontal a vertical y vuelve | Más lejos cuanto más aguda la gota |
| **Cielo** | <img src="figuras/cielo-0.svg" width="22" height="22" alt=""> | <img src="figuras/cielo-1.svg" width="22" height="22" alt=""><br/><sub>1 generación: se apaga</sub> | Una celda sola muere enseguida: titila y se apaga | Lejos del centro |
| **Percusión: madera** | <img src="figuras/percusion-madera-0.svg" width="30" height="22" alt=""> | <img src="figuras/percusion-madera-1.svg" width="30" height="22" alt=""><br/><sub>1 generación: se apaga</sub> | Dos celdas mueren al instante: un destello seco | Más lejos cuanto más agudo el golpe |
| **Percusión: grave** | <img src="figuras/percusion-grave-0.svg" width="70" height="70" alt=""> | <img src="figuras/percusion-grave-1.svg" width="69" height="69" alt=""><br/><sub>3 generaciones</sub> | Un anillo que se deshace hacia dentro y hacia fuera: un pulso | En el centro; más grande cuanto más fuerte |
| **Lead y solista** | <img src="figuras/lead-y-solista-0.svg" width="38" height="38" alt=""> | <img src="figuras/lead-y-solista-1.svg" width="54" height="54" alt=""><br/><sub>3 generaciones</sub> | La misma flor de los acordes, una por nota | Más lejos cuanto más aguda |
| **Rompiente** | sin figura fija |  | Un anillo grande, lleno a medias: la ola que rompe | Alrededor del centro; más grande cuanto más fuerte |
| **Percusión: roce** | sin figura fija |  | Polvo: unas pocas celdas sueltas, que casi siempre mueren | Por fuera |
| **Trueno** | sin figura fija |  | Polvo por todo el tablero de golpe | En todas partes |
| **Sirena** | sin figura fija |  | Una línea recta de celdas | Desde el centro hacia fuera |
| **Arco, cascada y coro** | sin figura fija |  | Figuras de otras voces: el arco, una bellota; la cascada, parpadeos; el coro, flores | Según la nota |
| **La pared** | sin figura fija |  | Según el módulo: parpadeos, planeadores, pentominós o parejas. Algunos no siembran nada | Más lejos cuanto más aguda |
| **Sub** | nada |  | No siembra nada: no tiene notas sueltas. Solo llega como graves | — |

Los cuadrados claros son celdas vivas. En «poco después», los huecos con borde son las celdas de partida que ya se han apagado, y cada figura está calculada sola, con la regla de la vida. En pantalla no se ve así de limpia: cada figura se siembra a la vez en todos sus reflejos, choca con lo que ya había y se dibuja con caracteres. Lo que se ve es el dibujo simétrico que sale de ella.

### Lo que se mide de la mezcla

Además de cada nota, la imagen lee un análisis continuo de lo que sale por los altavoces.

| Del sonido | Qué es | En la imagen |
|---|---|---|
| **Nivel** | Cuánto suena | El ritmo de la vida: de 5,4 a 26 generaciones por segundo. En silencio, se para |
| **Graves** | Menos de 200 Hz | Empujan el ritmo hasta un 40 % y engordan las celdas adultas: `{}` y `@@` |
| **Agudos** | Más de 2 kHz | Chispas: nacimientos sueltos que mueren enseguida si no tienen compañía |
| **Brillo** | Dónde está el centro del espectro | La regla se vuelve más inquieta (deja nacer también con 6 vecinas) y el color, más saturado |
| **Ruido** | Lo ruidoso del sonido | Cuánto grano hay, cuando la cinta se desgasta |
| **Anchura** | Lo ancho del estéreo | La aberración cromática, y el desgaste de la cinta |

### El color también suena

- **El tono**, de la tónica del día. Sale del recorrido de la marea: del verde azulado de las mareas muertas al verde amarillento de las vivas. Cada acorde lo gira hasta 45°.
- **El acento**, de la temperatura. Es la tinta de lo que nace: con frío, casi el color complementario; con calor, un vecino más claro.
- **La saturación**, del brillo del sonido. Un sonido apagado, con el filtro cerrado o pocas voces, da una imagen más gris.

### Cómo se dibuja cada celda

El carácter dice la edad de la celda y lo que suena. Lo que se mueve brilla; lo que se queda quieto se retira.

| Carácter | Cuándo | Tinta |
|---|---|---|
| `**` | Acaba de nacer | Acento |
| `<>` | Joven | Acento |
| `()` | Adulta reciente | Principal |
| `[]` | Adulta | Principal |
| `{}` | Adulta reciente, con graves fuertes | Principal |
| `@@` | Adulta, con graves fuertes | Principal |
| `/\` | Adulta, con agudos fuertes | Principal |
| `##` | Apiñada entre muchas vivas | Principal |
| `==` | Quieta: lleva mucho tiempo viva | Principal |
| `::` | Le queda menos de media vida | Tenue |
| `..` | A punto de morir | Tenue |

### Los efectos también escuchan

- **El grano** solo sale cuando la cinta se desgasta. Entonces escucha lo ruidoso del sonido: la lluvia o la rompiente lo suben; un pad limpio lo baja.
- **La aberración cromática** escucha lo ancho del estéreo: las notas a los lados y el eco separan el rojo del azul en los bordes; lo centrado los junta.
- **La cinta se desintegra** con mucha anchura: el sonido ondula, pierde agudos y sufre caídas. En la imagen, cada caída es una franja que se apaga y las filas se tuercen de lado.

## 6. Cada día, otro

Lo distinto viene de fuera, de datos y ciclos reales, antes que de más azar.

### El carácter del día

Los datos naturales eligen una orquestación: qué voces llevan el peso, cómo suenan y dónde. No hay voces nuevas. Hay seis caracteres, que se mezclan y se siguen unos a otros en unos cuatro minutos cuando cambia el tiempo.

| Carácter | Lo llama | Cómo suena |
|---|---|---|
| **Grave** | Mar de fondo grande. Manda sobre todo lo demás | El pad y los acordes una octava abajo y muy cerrados; mandan el sub y la rompiente; mucha reverb |
| **Lluvia** | Llueve, sin temporal | Las gotas muy presentes; una nube de granos cortos y cercanos; lo demás, a un lado |
| **Niebla** | Niebla de verdad | Todo ahogado: la nube casi congelada, el pad y los acordes cerrados, casi nada más |
| **Metal** | Mar de viento | Campanas de barra una octava arriba; el pad áspero y abierto; casi nada de sub |
| **Cuerdas** | Viento moderado | La melodía y las campanas, de cuerda; mucho eco; el pad, apartado |
| **Cama** | La calma: poco mar y poco viento | El pad casi un seno y oscuro, acordes largos y espaciados, una nube enorme y casi quieta |

### Las capas que matizan

| Capa | Qué hace |
|---|---|
| **Temperatura** | Con calor, todo más abierto y brillante; con frío, más cerrado, con más reverb y más sub |
| **Noche** | Más espacio, acordes más largos, todo más oscuro y el cielo más presente |
| **Presión** | Anticiclón: quieto y espaciado. Borrasca: inquieto, respira más hondo y más deprisa |
| **Marea viva o muerta** | Vivas: más sub y rompiente. Muertas: menos, y la respiración lenta, a la mitad |
| **Techo de nubes** | Cirros: más cielo y campanas. Techo bajo: cerca y sin espacio |
| **Luna** | Cuanto más llena, más brillan las campanas y el cielo. Solo de noche |
| **Luz** | Sol de lleno: más brillante. Sol velado: más blando, con más reverb |

### La forma del día

- **Las partes**, unas 8 al día. Empieza una parte nueva en momentos reales: la salida y la puesta del sol, la pleamar y la bajamar, cuando empieza o para de llover, cuando la presión cambia de rumbo. Pasa otra voz al frente y un lead canta una frase.
- **Los tramos**, unos 38 al día. Cada doceavo del recorrido de la marea, como la regla de los marineros. Sube una voz de apoyo y cambian las frases que el patch recuerda.
- **La respiración**, de segundos a minutos. El paisaje sube y baja de nivel al ritmo del mar: el de unas pocas olas y el de la serie de olas.
- **La semilla.** La fecha fija el azar de ese día: los timbres, la sucesión de acordes y qué voz pasa al frente en cada parte. Abrir Deriva dos veces el mismo día da el mismo día, aunque no nota por nota: lo que cae al azar en cada instante (una gota, un destello, un adorno) no se repite. Mañana será otra.

## 7. Con qué está hecha

Es una página web estática, sin servidor propio: el código se publica tal cual, solo minificado. Las escalas y los acordes los nombra la biblioteca Tonal, que se carga de un CDN. Cada visitante genera la pieza en su navegador con los datos de ese momento.

**El sonido** se sintetiza en vivo con Web Audio: no hay grabaciones ni muestras. **La imagen** es un lienzo que escribe una rejilla de caracteres con tres tintas; el resplandor es una copia desenfocada del propio texto.

Está pensada para verse y oírse en un ordenador. En un móvil o una tableta solo enseña el título y un aviso.

## Créditos de los datos

- Oleaje, tiempo y calidad del aire (modelo): [Open-Meteo](https://open-meteo.com/) (CC BY 4.0).
- Viento, temperatura, humedad y radiación medidos en la isla de Santa Clara, lluvia en Miramon y presión en el puerto de Pasaia: [Euskalmet](https://www.euskalmet.euskadi.eus/).
- Periodo y rumbo del oleaje y temperatura del agua medidos en la boya de Pasaia: [Puertos del Estado](https://www.puertos.es/).
- Dióxido de nitrógeno medido en Donostia: red de calidad del aire del Gobierno Vasco ([Open Data Euskadi](https://opendata.euskadi.eus/)).
- Bicis públicas de Donostia (Dbizi): [CityBikes](https://citybik.es/).
- Índice Kp: [NOAA Space Weather Prediction Center](https://www.swpc.noaa.gov/).
- Las estrellas: catálogo de [d3-celestial](https://github.com/ofrohn/d3-celestial), © 2015 Olaf Frohn, que sale del catálogo Hipparcos. Su licencia, íntegra, en [`LICENCIAS.md`](LICENCIAS.md).

La letra del título es Michroma, con licencia OFL (en `src/fuentes/`).
