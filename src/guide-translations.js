import {appleLessons} from './apple-data.js';
import {pictureLessons} from './picture-data.js';
import {pocketGuide,pyraminxGuide} from './puzzle-guides-data.js';
export const guideSource=[];
function collect(value){
 if(Array.isArray(value)){value.forEach(collect);return;}
 if(value&&typeof value==='object')for(const [key,item] of Object.entries(value)){
  if(['title','subtitle','intro','notation','hold','body','check','label','note'].includes(key))guideSource.push(item);
  else if(key!=='sources')collect(item);
 }
}
collect([appleLessons,pictureLessons,pocketGuide,pyraminxGuide]);
export const guideSpanish=`
Forma la cruz del lado del tallo
Tallo hacia arriba. Empieza con la capa más alta arriba.
Busca las cuatro aristas más grandes. Encaja cada curva con el centro del tallo y gira el centro lateral vecino hasta que las superficies queden alineadas. Deja una arista en la capa inferior si necesitas espacio para ajustar su centro.
Las cuatro aristas encajan con el centro superior y los laterales, sin escalones en las uniones.
Completa las esquinas de la primera capa
Da la vuelta a toda la manzana: la capa del tallo queda abajo.
Busca una esquina grande arriba y colócala sobre su hueco inferior derecho. Repite la secuencia derecha en grupos completos de cuatro movimientos hasta encajarla. Haz lo mismo con las demás esquinas grandes.
Toda la capa del tallo tiene un contorno continuo y liso.
Inserción por la derecha
Primera capa abajo. Comprueba la esquina tras cada grupo completo.
Inserta las aristas de la capa intermedia
La capa del tallo sigue abajo.
Busca la forma que une una arista superior con un centro lateral. Comprueba el hueco trapezoidal: insértala a la derecha si encaja; si no, prueba el izquierdo. Si una arista está mal colocada, inserta otra para liberarla.
Las cuatro aristas intermedias se unen suavemente a los centros laterales.
Insertar a la derecha
Versión equivalente sin cambiar el agarre: el vídeo gira toda la manzana a mitad de la secuencia; aquí se mantiene el mismo frente.
Insertar a la izquierda
Inserción simétrica. Comprueba que las formas encajen antes de empezar.
Encaja la cruz final
Tallo abajo. La última capa, más pequeña, queda arriba.
Palpa la unión entre cada arista superior y su centro. Identifica el patrón: punto, L, línea o cruz. Coloca la línea horizontal o la L al fondo a la izquierda; aplica la secuencia y vuelve a comprobar.
Las cuatro aristas superiores quedan al ras del centro de la última capa.
Orienta las aristas de la última capa
Antes de repetir, comprueba el nuevo patrón y la posición del puzzle.
Gira las últimas esquinas
Gira toda la manzana para que la ÚLTIMA capa mire hacia ti. Trabaja en su esquina superior derecha.
Repite grupos completos de cuatro movimientos hasta que la esquina quede al ras. Gira solo la cara frontal (F) para llevar la siguiente esquina a esa posición; omite las que ya encajen. Mantén toda la manzana orientada igual mientras terminas las demás.
Termina el grupo completo y alinea la capa frontal. El contorno de toda la manzana debe quedar liso.
Giro de esquina · última capa al frente
Es la secuencia «dislike» del creador, con la última capa al frente. Las demás capas pueden parecer mezcladas temporalmente; continúa con todas las esquinas sin cambiar el agarre.
Alinea las piezas centrales
Resuelve primero aristas y esquinas. Gira todo el cubo para colocar arriba (U) el centro que vas a corregir. Para giros de 90°, pon delante (F) un segundo centro que necesite la corrección opuesta.
Comprueba la imagen alrededor de cada centro. Elige abajo un giro de 180° o de 90°. Las direcciones se miran de frente a cada cara afectada. Gira capas completas con la secuencia; no fuerces el centro con la mano. Mantén el agarre aunque el cubo parezca mezclado temporalmente. En un mecanismo 3×3 no se puede girar un único centro 90° conservando todas las demás piezas: se corrigen dos centros a la vez. Si el segundo centro está en la cara opuesta, transfiere primero su corrección a un centro adyacente y corrige después esa pareja.
Al terminar la secuencia, aristas y esquinas vuelven a su posición inicial. Comprueba ambos centros y cambia el agarre para repetir solo si hace falta. Un giro de 180° tiene el mismo resultado en ambos sentidos.
Centro superior · 180° en cualquier sentido
Centro que corregir arriba. Haz R U R′ U cinco veces (20 movimientos). Solo el centro superior termina girado 180°.
Centro superior · 90° horario
El centro superior gira 90° horario y el frontal 90° antihorario. Elige el centro frontal según esto. B es la cara trasera: observa desde atrás para interpretar el sentido, manteniendo el agarre.
Centro superior · 90° antihorario
El centro superior gira 90° antihorario y el frontal 90° horario. Es la secuencia anterior ejecutada exactamente a la inversa.
Resuelve el cubo 2×2
Ocho esquinas. Tres etapas.
Sigue esta guía con tu cubo físico. Cada secuencia tiene diagramas y un reproductor para avanzar a tu ritmo.
U arriba · D abajo · R derecha · L izquierda · F frontal · B trasera. Cada movimiento gira 90° horario mirando de frente a esa cara. El apóstrofo indica sentido antihorario; 2 indica 180°. Las esquinas determinan los colores, porque el 2×2 no tiene centros.
Forma una primera capa completa
Elige una esquina blanca y mantén el blanco abajo. Trabaja en el hueco frontal derecho.
Usa los otros dos colores para elegir el destino de cada esquina. Gira U para situarla sobre su hueco y repite la inserción. Si una esquina blanca está atrapada abajo, colócala delante a la derecha y usa la misma secuencia para sacarla antes de insertarla bien.
Cuatro pegatinas blancas abajo y parejas del mismo color en todos los laterales.
Inserta una esquina de la primera capa
Repite grupos completos de cuatro movimientos hasta que el blanco mire abajo. Reorienta todo el cubo antes de trabajar en otro hueco.
Coloca las esquinas superiores
Blanco abajo. Una esquina está en su sitio si tiene los tres colores correctos, aunque esté girada.
Gira U para encontrar la mejor coincidencia. Si las cuatro esquinas están colocadas, continúa. Si no, elige el caso correspondiente. Comprueba las posiciones tras cada secuencia completa.
Cada esquina superior está sobre los colores correspondientes de la capa inferior; el amarillo puede mirar de lado.
Una esquina correcta · cicla las otras tres
Mantén la esquina correcta arriba, delante a la derecha. Aplica una o dos veces para colocar las otras tres.
Intercambia dos esquinas contiguas
Coloca las dos esquinas que hay que intercambiar arriba, delante a la izquierda y a la derecha. Aquí se colocan; después se orientan.
Intercambia dos esquinas diagonales
Sitúa el intercambio arriba, delante a la derecha y detrás a la izquierda. Aquí se colocan; después se orientan.
Haz que el amarillo mire arriba
Mantén el mismo agarre y el blanco abajo. Trabaja en la esquina superior frontal derecha.
Repite los cuatro movimientos hasta que el amarillo mire arriba. Completa siempre los cuatro. Gira solo U para llevar otra esquina sin resolver a esa posición y repite. La capa inferior puede parecer mezclada; continúa con todas las esquinas sin cambiar el agarre.
Tras la última esquina, alinea U. Las seis caras deben ser de un solo color.
Gira una esquina
Normalmente hacen falta dos o cuatro grupos completos por esquina. Usa U entre esquinas; no gires todo el cubo.
Resuelve el Pyraminx
El puzzle piramidal, capa a capa.
Para el Pyraminx estándar con cuatro puntas que giran de forma independiente. Sigue las etapas con tu puzzle físico; los diagramas indican qué vértice girar.
Mira de frente una cara triangular: U es el vértice superior, L el inferior izquierdo, R el inferior derecho y B el trasero oculto. Las mayúsculas giran toda la capa del vértice 120°, incluida la punta. Las minúsculas giran solo la punta pequeña. El sentido horario se mira desde ese vértice hacia el centro; el apóstrofo invierte el giro. Son giros de 120°, no de 90°.
Alinea las cuatro puntas
Empieza con cualquier cara hacia ti. Gira todo el puzzle para revisar cada punta.
Gira cada punta pequeña hasta que coincida con los tres colores que tiene debajo. Las puntas son independientes.
Cada punta continúa los colores de su pieza de vértice más grande.
Practica un giro de punta
Este par gira la punta superior y la devuelve a su posición. Al resolver, detente cuando sus colores coincidan.
Prepara los colores de los centros
Elige amarillo para la cara inferior, opuesta al vértice superior U.
Gira las tres piezas grandes inferiores hasta que sus pegatinas amarillas compartan la cara de abajo. Gira U hasta que los demás centros coincidan en cada lateral.
Las tres pegatinas centrales de cada cara coinciden.
Completa la primera capa
Amarillo abajo. Mantén la arista amarilla que vas a insertar encima de su hueco inferior.
Elige la inserción según el lado de la arista. Si está atrapada o invertida abajo, sácala con una inserción y vuelve a prepararla.
La cara amarilla está completa y los colores inferiores de las caras vecinas coinciden.
Inserción derecha
Úsala cuando la arista preparada esté a la derecha. Comprueba los dos colores y su destino antes de empezar.
Inserción izquierda
Úsala cuando la arista preparada esté a la izquierda. Mantén el amarillo abajo.
Resuelve las tres últimas aristas
Mantén la cara resuelta abajo. Las aristas sin resolver rodean U.
Si hay que ciclar las tres aristas, aplica la secuencia de ciclo y comprueba; repite una segunda vez si hace falta. Cuando estén colocadas, usa la secuencia de inversión si quedan dos aristas invertidas.
Las cuatro caras tienen un solo color. Revisa las puntas otra vez.
Cicla las tres aristas superiores
Conserva la base resuelta. Una o dos aplicaciones colocan las aristas; puede que dos aún deban invertirse.
Invierte dos aristas superiores
Mantén la arista superior bien orientada detrás (U–B). Las dos invertidas deben estar delante a la izquierda (U–L) y a la derecha (U–R).
`.trim().split('\n');
export const guideGerman=`
Bilde das Kreuz auf der Stielseite
Stiel nach oben. Beginne mit der höchsten Ebene oben.
Suche die vier größten Kanten. Passe jede Rundung an die Stielmitte an und drehe das benachbarte Seitenzentrum, bis die Flächen glatt ineinander übergehen. Halte eine Kante unten bereit, wenn du Platz zum Ausrichten ihres Zentrums brauchst.
Alle vier Kanten passen zum oberen Zentrum und zu den Seitenzentren, ohne Stufen an den Übergängen.
Vervollständige die Ecken der ersten Ebene
Drehe den ganzen Apfel um: Die Stielseite liegt unten.
Suche eine große Ecke oben und stelle sie über ihren passenden Platz unten rechts. Wiederhole die rechte Einsetzfolge in vollständigen Vierergruppen, bis die Ecke passt. Wiederhole das für die übrigen großen Ecken.
Die gesamte Stielseite hat eine durchgehende, glatte Kontur.
Rechts einsetzen
Erste Ebene unten. Prüfe die Ecke nach jeder vollständigen Folge.
Setze die Kanten der mittleren Ebene ein
Die Stielseite bleibt unten.
Ordne eine obere Kante anhand ihrer Form einem Seitenzentrum zu. Prüfe die trapezförmige Lücke: Setze rechts ein, wenn die Flächen dort passen, andernfalls prüfe links. Eine falsch eingesetzte Kante kannst du durch Einsetzen einer anderen lösen.
Alle vier mittleren Kanten schließen glatt an die Seitenzentren an.
Nach rechts einsetzen
Gleichwertige Folge ohne Umgreifen: Im Video wird der ganze Apfel zwischendurch gedreht; hier bleibt die Vorderseite gleich.
Nach links einsetzen
Spiegelbildliches Einsetzen. Prüfe vor dem Start, ob die Formen passen.
Passe das letzte Kreuz an
Stiel nach unten. Die kleine letzte Ebene liegt oben.
Prüfe die Übergänge zwischen den oberen Kanten und ihrem Zentrum. Erkenne das Muster: Punkt, L, Linie oder Kreuz. Halte die Linie waagerecht oder das L hinten links; führe die Folge aus und prüfe erneut.
Alle vier oberen Kanten schließen bündig an das Zentrum der letzten Ebene an.
Richte die Kanten der letzten Ebene aus
Prüfe vor jeder Wiederholung das neue Muster und die richtige Haltung.
Drehe die letzten Ecken
Drehe den ganzen Apfel so, dass die LETZTE Ebene zu dir zeigt. Arbeite an ihrer oberen rechten Ecke.
Wiederhole vollständige Vierergruppen, bis diese Ecke bündig sitzt. Drehe nur die Vorderseite (F), um die nächste Ecke dorthin zu bringen; überspringe passende Ecken. Halte den ganzen Apfel während der restlichen Ecken unverändert.
Beende die vollständige Folge und richte dann die Vorderseite aus. Der Apfel sollte überall eine glatte Kontur haben.
Ecke drehen · letzte Ebene vorn
Dies ist die nach vorn gerichtete „Dislike“-Folge des Erstellers. Die anderen Ebenen können vorübergehend verdreht aussehen; bearbeite alle Ecken ohne Umgreifen weiter.
Richte die Mittelsteine aus
Löse zuerst Kanten und Ecken. Drehe den ganzen Würfel so, dass das zu korrigierende Zentrum oben (U) liegt. Für 90°-Drehungen kommt ein zweites Zentrum mit entgegengesetztem Korrekturbedarf nach vorn (F).
Prüfe das Bild um jedes Zentrum. Wähle unten eine Drehung um 180° oder 90°. Die Richtung gilt beim direkten Blick auf die jeweilige Fläche. Drehe ganze Ebenen mit der Folge; verdrehe kein Zentrum von Hand. Behalte den Griff bei, auch wenn der Würfel vorübergehend durcheinander aussieht. Bei einem normalen 3×3-Mechanismus lässt sich ein einzelnes Zentrum nicht um 90° drehen, ohne andere Teile zu verändern: Die Korrektur betrifft zwei Zentren. Liegt das zweite Zentrum gegenüber, übertrage seine Korrektur zuerst auf ein benachbartes Zentrum und korrigiere dann dieses Paar.
Nach der vollständigen Folge stehen Kanten und Ecken wieder wie zuvor. Prüfe beide Zentren und wiederhole mit neuem Griff nur bei Bedarf. Bei 180° führen beide Drehrichtungen zum selben Ergebnis.
Oberes Zentrum · 180° in beide Richtungen
Halte das Zielzentrum oben. Führe R U R′ U fünfmal aus (20 Züge). Am Ende ist nur das obere Zentrum um 180° gedreht.
Oberes Zentrum · 90° im Uhrzeigersinn
Das obere Zentrum dreht sich 90° im Uhrzeigersinn, das vordere 90° dagegen. Wähle das vordere Zentrum entsprechend. B ist die Rückseite: Beurteile die Richtung von hinten, ohne umzugreifen.
Oberes Zentrum · 90° gegen den Uhrzeigersinn
Das obere Zentrum dreht sich 90° gegen den Uhrzeigersinn, das vordere 90° im Uhrzeigersinn. Dies ist die genaue Umkehrung der vorherigen Folge.
Löse den 2×2-Würfel
Acht Ecken. Drei Schritte.
Benutze diese Anleitung mit deinem echten Würfel. Jede Zugfolge hat Diagramme und einen Spieler zum Durchgehen in deinem Tempo.
U oben · D unten · R rechts · L links · F vorn · B hinten. Jeder Zug dreht 90° im Uhrzeigersinn, direkt auf die Fläche gesehen. Ein Apostroph bedeutet gegen den Uhrzeigersinn, 2 bedeutet 180°. Da der 2×2 keine Zentren hat, bestimmen die Ecken das Farbschema.
Baue eine vollständige erste Ebene
Wähle eine weiße Ecke und halte Weiß unten. Arbeite am Platz vorn rechts.
Bestimme anhand der beiden anderen Farben den Platz jeder Ecke. Drehe U, um sie über diesen Platz zu bringen, und wiederhole die Einsetzfolge. Steckt eine weiße Ecke unten fest, bringe sie nach vorn rechts und hole sie mit derselben Folge heraus, bevor du sie richtig einsetzt.
Vier weiße Felder unten; auf jeder Seite passen die beiden Farben zusammen.
Setze eine Ecke der ersten Ebene ein
Wiederhole vollständige Vierergruppen, bis Weiß nach unten zeigt. Richte den ganzen Würfel neu aus, bevor du am nächsten Platz arbeitest.
Bringe die oberen Ecken an ihre Plätze
Weiß bleibt unten. Eine Ecke steht richtig, wenn ihre drei Farben passen, auch wenn sie verdreht ist.
Drehe U, um die beste Übereinstimmung zu finden. Stehen alle vier Ecken richtig, fahre fort. Wähle sonst unten den passenden Fall. Prüfe die Plätze nach jeder vollständigen Folge.
Jede obere Ecke steht über den passenden Farben der unteren Ebene; Gelb darf noch seitlich zeigen.
Eine richtige Ecke · die anderen drei tauschen
Halte die richtige Ecke oben vorn rechts. Führe die Folge ein- oder zweimal aus, um die anderen drei zu platzieren.
Tausche zwei benachbarte Ecken
Halte die beiden zu tauschenden Ecken oben vorn links und rechts. Hier werden sie platziert; ausgerichtet werden sie danach.
Tausche zwei diagonale Ecken
Halte die zu tauschenden Ecken oben vorn rechts und hinten links. Hier werden sie platziert; ausgerichtet werden sie danach.
Richte Gelb nach oben
Behalte einen festen Griff und Weiß unten. Arbeite an der Ecke oben vorn rechts.
Wiederhole die vier Züge, bis Gelb nach oben zeigt. Beende immer alle vier. Drehe nur U, um die nächste ungelöste Ecke dorthin zu bringen, und wiederhole. Die untere Ebene kann vorübergehend verdreht aussehen; bearbeite alle Ecken ohne Umgreifen weiter.
Richte nach der letzten Ecke U aus. Alle sechs Flächen sind einfarbig.
Drehe eine Ecke
Meist brauchst du zwei oder vier vollständige Folgen pro Ecke. Drehe zwischen den Ecken nur U, nicht den ganzen Würfel.
Löse den Pyraminx
Das Pyramidenpuzzle, Ebene für Ebene.
Für den normalen Pyraminx mit vier unabhängig drehbaren Spitzen. Benutze die Anleitung mit deinem echten Puzzle; die Diagramme markieren die zu drehende Ecke.
Eine Dreiecksfläche zeigt zu dir: U ist die obere Ecke, L unten links, R unten rechts und B hinten verdeckt. Großbuchstaben drehen die gesamte Eckebene einschließlich Spitze um 120°. Kleinbuchstaben drehen nur die kleine Spitze. Die Drehrichtung gilt beim Blick von dieser Ecke zum Zentrum; ein Apostroph kehrt sie um. Es sind 120°-Drehungen, keine 90°-Würfelzüge.
Richte die vier Spitzen aus
Beginne mit einer beliebigen Fläche vorn. Drehe das ganze Puzzle, um jede Spitze zu prüfen.
Drehe jede kleine Spitze passend zu den drei Farben direkt darunter. Die Spitzen sind unabhängig.
Jede Spitze setzt die Farben ihres größeren Eckteils fort.
Übe eine Spitzendrehung
Dieses Paar dreht die obere Spitze und wieder zurück. Beim Lösen hörst du auf, sobald ihre Farben passen.
Richte die Zentren aus
Wähle Gelb als Unterseite, gegenüber der oberen Ecke U.
Drehe die drei größeren unteren Eckteile, bis ihre gelben Felder auf der Unterseite liegen. Drehe U, bis die übrigen Zentren auf jeder Seite zusammenpassen.
Die drei Mittelfelder jeder Fläche haben dieselbe Farbe.
Vervollständige die erste Ebene
Gelb unten. Halte die einzusetzende gelbe Kante über ihrem passenden unteren Platz.
Wähle die Einsetzfolge passend zur Seite der Kante. Steckt eine Kante unten falsch oder umgedreht, hole sie mit einer Einsetzfolge heraus und bereite sie erneut vor.
Gelb ist vollständig und die angrenzenden unteren Seitenfarben passen zusammen.
Rechts einsetzen
Für eine vorbereitete Kante rechts. Prüfe vor dem Start beide Farben und ihren Zielplatz.
Links einsetzen
Für eine vorbereitete Kante links. Halte Gelb unten.
Löse die letzten drei Kanten
Halte die gelöste Fläche unten. Die ungelösten Kanten liegen um U.
Müssen die drei Kanten zyklisch getauscht werden, führe die Tauschfolge aus und prüfe; wiederhole bei Bedarf ein zweites Mal. Stimmen die Plätze, drehe mit der zweiten Folge gegebenenfalls die beiden verkehrten Kanten um.
Alle vier Flächen sind einfarbig. Prüfe die Spitzen noch einmal.
Tausche die drei oberen Kanten zyklisch
Die gelöste Basis bleibt erhalten. Ein oder zwei Durchgänge platzieren die Kanten; zwei können noch umgedreht sein.
Drehe zwei obere Kanten um
Halte die richtig ausgerichtete obere Kante hinten (U–B). Die beiden umgedrehten Kanten müssen vorn links (U–L) und vorn rechts (U–R) liegen.
`.trim().split('\n');
if(guideSource.length!==guideSpanish.length||guideSource.length!==guideGerman.length)throw Error('Incomplete guide translations');
export const guideDictionary=Object.fromEntries(guideSource.map((text,i)=>[text,[guideSpanish[i],guideGerman[i]]]));
