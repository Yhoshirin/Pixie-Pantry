
DROP DATABASE IF EXISTS pixiepantry;
CREATE DATABASE pixiepantry
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE pixiepantry;
-- DROP TABLES (orden correcto)
SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS ingrediente_receta;
DROP TABLE IF EXISTS despensa_ingrediente;
DROP TABLE IF EXISTS favoritos;
DROP TABLE IF EXISTS comentarios;
DROP TABLE IF EXISTS food_restriction_user;
DROP TABLE IF EXISTS food_restrictions;
DROP TABLE IF EXISTS food_restriction_receta;
DROP TABLE IF EXISTS compra;
DROP TABLE IF EXISTS recetas;
DROP TABLE IF EXISTS despensas;
DROP TABLE IF EXISTS ingredientes;
DROP TABLE IF EXISTS estaciones;
DROP TABLE IF EXISTS users;

-- CREATE TABLES
SET FOREIGN_KEY_CHECKS = 1;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nick VARCHAR(100) UNIQUE NOT NULL,
    nombre VARCHAR(100),
    apellido VARCHAR(100),
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL
)CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE ingredientes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    imagen VARCHAR (250)
)CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE estaciones (
	id INT AUTO_INCREMENT PRIMARY KEY,
	nombre VARCHAR(100) NOT NULL,
	temporada_inicio date,
	temporada_fin date
	
)CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE recetas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(250) NOT NULL,
    descripcion TEXT,
    imagen VARCHAR (250),
    preparacion TEXT,
    dificultad INT,
    porciones INT,
    estacion_id INT,
    FOREIGN KEY (estacion_id) REFERENCES estaciones(id) ON DELETE CASCADE
)CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE ingrediente_receta (
    receta_id INT,
    ingrediente_id INT,
    cantidad INT,
    medida VARCHAR(50),
    FOREIGN KEY (receta_id) REFERENCES recetas(id) ON DELETE CASCADE,
    FOREIGN KEY (ingrediente_id) REFERENCES ingredientes(id) ON DELETE CASCADE,
    PRIMARY KEY (receta_id, ingrediente_id)
)CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE favoritos (
    user_id INT,
    receta_id INT,
    fecha_agregado DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (receta_id) REFERENCES recetas(id) ON DELETE CASCADE,
    PRIMARY KEY (receta_id, user_id)
)CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE comentarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    receta_id INT,
    texto TEXT,
    fecha DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (receta_id) REFERENCES recetas(id) ON DELETE CASCADE
)CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE despensas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    nombre VARCHAR(100) UNIQUE NOT NULL,
    apariencia VARCHAR (250),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
)CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE despensa_ingrediente (
    despensa_id INT,
    ingrediente_id INT,
    cantidad DECIMAL(10,2),
    fecha_caducidad date,
    vencido TINYINT,
    FOREIGN KEY (despensa_id) REFERENCES despensas(id) ON DELETE CASCADE,
    FOREIGN KEY (ingrediente_id) REFERENCES ingredientes(id) ON DELETE CASCADE,
    PRIMARY KEY (despensa_id,ingrediente_id)
)CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE food_restrictions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    descripcion text,
    imagen VARCHAR(250)
)CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Tabla: food_restriction_user
CREATE TABLE food_restriction_user (
    user_id INT,
    restriction_id INT,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (restriction_id) REFERENCES food_restrictions(id),
    PRIMARY KEY (user_id,restriction_id)
)CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Tabla: food_restriction_receta
CREATE TABLE food_restriction_receta (
    receta_id INT,
    restriction_id INT,
    FOREIGN KEY (receta_id) REFERENCES recetas(id),
    FOREIGN KEY (restriction_id) REFERENCES food_restrictions(id),
    PRIMARY KEY (receta_id,restriction_id)
)CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE compra (
    user_id INT,
    ingrediente_id INT,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (ingrediente_id) REFERENCES ingredientes(id),
    PRIMARY KEY (user_id,ingrediente_id)
);

-- INSERT estaciones
INSERT INTO estaciones (nombre, temporada_inicio, temporada_fin) VALUES
('Primavera', '2025-03-21', '2025-06-20'),
('Verano', '2025-06-21', '2025-09-22'),
('Otoño', '2025-09-23', '2025-12-20'),
('Invierno', '2025-12-21', '2026-03-20');

-- INSERT users
INSERT INTO users (nick, nombre, apellido, email, password) VALUES
('luzdivina', 'Luz', 'García', 'luz@example.com', 'hashed_pass1'),
('chefito', 'Carlos', 'Pérez', 'carlos@example.com', 'hashed_pass2'),
('dulcemagia', 'Marta', 'López', 'marta@example.com', 'hashed_pass3'),
('cazarecetas', 'Andrés', 'Martín', 'andres@example.com', 'hashed_pass4'),
('sazonador', 'Sofía', 'Ramírez', 'sofia@example.com', 'hashed_pass5');

-- INSERT ingredientes 
INSERT INTO ingredientes (nombre, imagen) VALUES
-- básicos
('Harina', 'harina'),
('Huevo', 'huevo'),
('Leche', 'leche'),
('Azúcar', 'azucar'),
('Mantequilla', 'mantequilla'),
('Pollo', 'pollo'),
('Tomate', 'tomate'),
('Queso', 'queso'),
('Fresa', 'fresa'),
('Chocolate', 'chocolate'),
('Pan', 'pan'),
('Avena', 'avena'),
('Miel', 'miel'),
('Arroz', 'arroz'),
('Aceite de oliva', 'aceite-de-oliva'),
('Pimienta', 'pimienta'),
('Cúrcuma', 'curcuma'),
('Curry', 'curry'),
('Pimentón dulce', 'pimenton-dulce'),
('Pimentón picante', 'pimenton-picante'),
('Levadura nutricional', 'levadura-nutricional'),

-- frescos / hortalizas
('Calabaza', 'calabaza'),
('Calabacín', 'calabacín'),
('Berenjena', 'berenjena'),
('Zanahoria', 'zanahoria'),
('Pepino', 'pepino'),
('Pimiento rojo', 'pimiento-rojo'),
('Pimiento verde', 'pimiento-verde'),
('Cebolla', 'cebolla'),
('Ajo', 'ajo'),
('Jengibre', 'jengibre'),
('Rúcula', 'rucula'),
('Repollo', 'repollo'),
('Cilantro', 'cilantro'),
('Perejil', 'perejil'),
('Limón', 'limon'),
('Tomate cherry', 'tomate-cherry'),
('Plátano', 'platano'),
('Manzana', 'manzana'),
('Champiñones', 'champinones'),
('Patatas',     'patatas'),
('Naranja',           'naranjas'),
('Espinacas',          'espinacas'),
('Apio',          'apio'),
('Albahaca',           'albahaca'),
('Berzas', 'berzas'),
('Nabo', 'nabo'),

-- legumbres / cereales
('Garbanzos', 'garbanzos'),
('Lentejas rojas', 'lentejas-rojas'),
('Habas', 'habas'),
('Quinoa', 'quinoa'),
('Harina de garbanzo', 'harina-de-garbanzo'),
('Harina de almendra', 'harina-de-almendra'),
('Tortilla de trigo', 'tortilla-de-trigo'),

-- frutos secos y semillas
('Semillas de calabaza', 'semillas-de-calabaza'),
('Bayas de Goji', 'bayas-de-goji'),
('Avellanas', 'avellanas'),
('Cacahuete', 'cacahuete'),
('Mantequilla de cacahuete', 'mantequilla-de-cacahuete'),
('Mantequilla de almendra', 'mantequilla-de-almendra'),

-- lácteos / sustitutivos vegetales
('Tofu', 'tofu'),
('Leche de coco', 'leche-de-coco'),
('Bebida de almendra', 'bebida-de-almendra'),
('Proteína vegana sabor chocolate', 'proteina-vegana-sabor-chocolate'),
('Nata para cocinar', 'nata-para-cocinar'),
('Camembert', 'camembert'),
('Queso feta', 'queso-feta'),

-- especias y dulces
('Cacao puro', 'cacao-puro'),
('Vainilla', 'vainilla'),
('Sirope de agave', 'sirope-de-agave'),
('Especias provenzales', 'especias-provenzales'),
('Guindilla', 'guindilla'),
('Tomillo',  'tomillo'),
('Comino',   'comino'),
('Sumac',   'sumac'),
('Laurel',   'laurel'),

-- salsas y enlatados
('Salsa de soja', 'salsa-de-soja'),
('Salsa marinara', 'salsa-marinara'),
('Salsa de tomate', 'salsa-de-tomate'),
('Mostaza', 'mostaza'),
('Salsa tártara','salsa tartara'),
('Sésamo','sesamo'),
('Tomate triturado','tomate triturado'),

-- grasas y aceites
('Aceite de coco', 'aceite-de-coco'),

-- chocolates
('Chocolate negro', 'chocolate-negro'),
('Chispas de chocolate vegano', 'chispas-de-chocolate-vegano'),

-- carnes
('Ternera', 'ternera'),
('Carne de cerdo', 'carne-de-cerdo'),
('Jamón',     'jamon'),
('Panceta',    'panceta'),
('Chorizo', 'chorizo'),
('Tocino', 'tocino'),
('Morcilla', 'morcilla'),

-- pescados/marisco
('Gambas', 'gambas'),
('Bacalao',     'bacalao'),
('Mejillones', 'mejillones'),
('Salmón', 'salmon'),

-- extras recién añadidos
('Caldo de verduras', 'caldo-de-verduras'),
('Hummus', 'hummus'),
('Bicarbonato', 'bicarbonato'),
('Cebolla deshidratada', 'cebolla-deshidratada'),
('Cerveza',      'cerveza'),
('Vino blanco', 'vino-blanco'),
('Caldo de pescado', 'caldo-de-pescado'),
('Espaguetis', 'espaguetis'),
('Vinagre de Jerez', 'vinagre-de-jerez'),
('Salsa verde',       'salsa verde'),
('Caldo de carne', 'caldo-de-carne'),
('Mirin', 'mirin'),
('Noodles', 'noodles'),
('Vino tinto', 'vino-tinto'),
('Pan rallado', 'pan-rallado');

-- INSERT recetas (20 recetas repartidas en las 4 estaciones)
INSERT INTO recetas (nombre, descripcion, imagen, preparacion, dificultad, porciones, estacion_id) VALUES
('Ensalada tibia de calabaza y hummus',
 'Ensalada cálida, colorida y muy nutritiva: calabaza asada, hojas verdes y un toque de hummus.',
 'ensalada-tibia-de-calabaza-y-hummus',
 'Paso 1 🌟: Precalienta el horno a 180 °C y corta la calabaza en cubitos mágicos.\n\
 Paso 2 🌟: Hornéalos 20 min hasta que chispeen doraditos.\n\
 Paso 3 🌟: Corta tomates cherry y repollo como si tejieras flores.\n\
 Paso 4 🌟: Mezcla rúcula, repollo, tomates y calabaza aún templada.\n\
 Paso 5 🌟: Aliña con aceite de oliva, cúrcuma y una pizca de polvo de pimienta.\n\
 Paso 6 🌟: Sirve con una nube de hummus en el centro y semillas que crujan como hadas.',
 1, 2, 1),

('Rollitos de calabacín rellenos',
 'Láminas finas de calabacín rellenas de hummus: aperitivo ligero y rápido.',
 'rollitos-de-calabacin-rellenos',
 'Paso 1 🌟: Con tu filo de hoja encantada, corta el calabacín en cintas larguísimas.\n\
 Paso 2 🌟: Espolvorea sal y deja reposar 5 min para que suelten lágrimas de rocío.\n\
 Paso 3 🌟: Extiende hummus cremoso como si pintaras un pergamino.\n\
 Paso 4 🌟: Enrolla con mimo cada cinta y colócalas en forma de espiral.\n\
 Paso 5 🌟: Corónalas con pimienta recién molida y ¡disfruta de bocados de cuento!',
 1, 4, 1),

 ('Spaghetti Carbonara',
    'Espaguetis mágicos al dente envueltos en una nube dorada de huevo y panceta crujiente, ¡una fiesta de hadas en tu plato!',
    'spaghetti-carbonara',
    'Paso 1 🌟: Hierve los espaguetis hasta que susurren al dente.\n\
Paso 2 🌟: Fríe la panceta hasta que brille y crujiente.\n\
Paso 3 🌟: Bate huevos con queso como si fuera polvo de hada.\n\
Paso 4 🌟: Mezcla la pasta con la pócima de huevo y panceta fuera del fuego.\n\
Paso 5 🌟: Sirve con pimienta y queso extra para un toque encantado.',
    2, 1, 1),


('Tortilla de Patatas',
 'Clásica tortilla española con patatas y cebolla, perfecta para cualquier momento del día.',
 'tortilla-de-patatas',
 'Paso 1 🌟: Invoca el calor de la sartén y siente cómo despierta su brillo.\n\
Paso 2 🌟: Dora patatas y cebolla hasta que se tiñan de oro puro.\n\
Paso 3 🌟: Bate huevos con sal y pimienta, creando un elixir suave.\n\
Paso 4 🌟: Une patatas y huevo en un abrazo celestial y deja que cuezan al compás de un susurro.\n\
Paso 5 🌟: Gira la tortilla con arte de hada y espera a que su exterior reluzca dorado.\n\
Paso 6 🌟: Sirve tibia, compartiendo alegría en cada bocado.',
 1, 4, 1),

/* 2 ─ Verano */
('Ensalada de calabacín con salsa de cacahuete',
 'Tallarines de calabacín crudo con una salsa tailandesa de cacahuete y cilantro: súper refrescante.',
 'ensalada-de-calabacin-con-salsa-de-cacahuete',
 'Paso 1 🌟: Sofríe media cebolla y tritúrala con bebida de almendra, cacahuete y un hechizo de soja\n\
 Paso 2 🌟: Ralla el calabacín en tiras que parezcan cintas de hierba.\n\
 Paso 3 🌟: Añade pimiento rojo y pepino para salpicaduras de color.\n\
 Paso 4 🌟: Vierte la salsa de cacahuete sobre la ensalada y remueve con varita de madera.\n\
 Paso 5 🌟: Despierta la frescura con hojas de cilantro y sirve fresquito.',
 1, 2, 2),

('Batido proteico de chocolate y plátano',
 'Batido vegano post-entreno: plátano, proteína vegana sabor chocolate y un toque de cacahuete.',
 'batido-proteico-de-chocolate-y-platano',
 'Paso 1 🌟: Invita a un plátano muy maduro a la fiesta de la licuadora.\n\
 Paso 2 🌟: Añade tu polvo protéico de cacao y una cucharada de mantequilla de cacahuete.\n\
 Paso 3 🌟: Agrega 250 ml de agua (o leche vegetal) como un río cristalino.\n\
 Paso 4 🌟: Licúa hasta que el bosque retumbe con un batir suave y sedoso.\n\
 Paso 5 🌟: Sirve en vaso alto con hielo y espolvorea cacao cual polvo de hada.',
 1, 1, 2),

('Barritas energéticas de avena y bayas de Goji',
 'Snack crujiente rico en antioxidantes: avena, bayas de Goji y cobertura de chocolate negro.',
 'barritas-energeticas-de-avena-y-bayas-de-goji',
 'Paso 1 🌟: Derrite aceite de coco en un calderito.\n\
 Paso 2 🌟: Mezcla avena, bayas de Goji y avellanas tostadas hasta que todo cante al unísono.\n\
 Paso 3 🌟: Presiona la masa en un molde como si hicieras un mapa del tesoro.\n\
 Paso 4 🌟: Cubre con chocolate negro derretido formando ríos de lava dulce.\n\
 Paso 5 🌟: Enfría en la nevera; corta en barritas para recargar tu maná durante el día.',
 2, 10, 2),

 ('Fish and Chips',
    'Pescado de cuento envuelto en manto burbujeante y patatas risueñas crujientes, ¡un banquete marítimo para las hadas exploradoras!',
    'fish-and-chips',
    'Paso 1 🌟: Corta patatas en bastones y fríelas hasta dorar.\n\
Paso 2 🌟: Prepara un rebozado de harina y cerveza, ¡como poción efervescente!\n\
Paso 3 🌟: Sumerge el pescado y fríe hasta dorarlo.\n\
Paso 4 🌟: Escurre y sirve con limón y salsa tártara de bruma marina.\n\
Paso 5 🌟: Disfruta cada bocado con una pizca de sal marina.',
    2, 2, 2),


('Camarones al Ajillo',
    'Gambas danzantes bañadas en aceite mágico con ajo y chispa de guindilla, ¡un conjuro de sabores marinos y fuego de hadas!',
    'camarones-al-ajillo',
    'Paso 1 🌟: Calienta abundante aceite con ajo laminado.\n\
Paso 2 🌟: Añade un toque de guindilla para chispear.\n\
Paso 3 🌟: Incorpora las gambas y saltea 2–3 minutos.\n\
Paso 4 🌟: Retira y espolvorea perejil como polvo de estrellas.\n\
Paso 5 🌟: Sirve caliente y deja que el aroma te transporte al océano encantado.',
    1, 2, 2),

  ('Salmón a la Parrilla',
    'Filetes de salmón besados por el grill bajo rayos de sol, marinados en limón y hierbas verdes, ¡un banquete de sirenas!',
    'salmon-a-la-parrilla',
    'Paso 1 🌟: Marina el salmón con limón, ajo y hierbas.\n\
Paso 2 🌟: Precalienta la parrilla a fuego medio-alto.\n\
Paso 3 🌟: Asa el salmón 4 minutos por cada lado.\n\
Paso 4 🌟: Retira y deja reposar un suspiro.\n\
Paso 5 🌟: Sirve con verduras a la plancha y un chorrito de limón.',
    2, 2, 2),

('Risotto de Marisco',
    'Granos de arroz cremosos acariciados por un caldo de mar y danzantes mejillones, gambas y calamares, ¡un hechizo oceánico!',
    'risotto-de-marisco',
    'Paso 1 🌟: Sofríe cebolla y ajo en mantequilla encantada.\n\
Paso 2 🌟: Añade el arroz y tuesta un momento.\n\
Paso 3 🌟: Vierte vino blanco y deja evaporar el hechizo.\n\
Paso 4 🌟: Incorpora caldo caliente poco a poco removiendo con espátula de hada.\n\
Paso 5 🌟: Añade marisco, cocina 3 minutos y sirve con queso Parmesano rallado.',
    3, 4, 2),

('Gazpacho Andaluz',
 'Sopa fría de tomate natural, pepino y pimiento, perfecta para combatir el calor.',
 'gazpacho-andaluz',
 'Paso 1 🌟: Invoca al sol en forma de 1 kg de tomates maduros, 1 pepino fresco, 1 pimiento verde y ½ cebolla lunar.\n\
Paso 2 🌟: Fusiona con 50 ml de aceite de oliva virgen extra y 20 ml de vinagre de Jerez como si crearas un elixir rosado.\n\
Paso 3 🌟: Añade 100 ml de agua fría como brisa marina y sazona con un susurro de sal cristalina.\n\
Paso 4 🌟: Refrigera en tu caldero gélido al menos 2 h y sirve con picatostes encantados y cubitos de pepino danzante.',
 1, 4, 2),

/* 3 ─ Otoño */
('Calabacines rellenos de garbanzos',
 'Mitades de calabacín horneadas con relleno especiado de garbanzos: nutritivo y saciante.',
 'calabacines-rellenos-de-garbanzos',
 'Paso 1 🌟: Parte los calabacines y ahueca, formando barquitas de bosque otoñal.\n\
 Paso 2 🌟: Mezcla la pulpa con garbanzos, salsa de tomate y especias que calienten el alma.\n\
 Paso 3 🌟: Rellena cada barquita y rocía con aceite dorado.\n\
 Paso 4 🌟: Hornea 35 min hasta que la fragancia llame a las hadas del hogar.\n\
 Paso 5 🌟: Sirve con perejil espolvoreado como lluvia de esmeraldas.',
 2, 2, 3),

('Lasaña de berenjena',
 'Capas de berenjena a la plancha con salsa marinara y ricotta de tofu, totalmente sin gluten.',
 'lasaña-de-berenjena',
 'Paso 1 🌟: Corta láminas de berenjena y dóralas; se curvarán como páginas antiguas.\n\
 Paso 2 🌟: Prepara ricotta vegana mezclando tofu, levadura nutricional y un suspiro de limón.\n\
 Paso 3 🌟: Monta capas de salsa marinara, berenjena y ricotta en una fuente encantada.\n\
 Paso 4 🌟: Hornea 40 min hasta que burbujee felicidad roja.\n\
 Paso 5 🌟: Deja reposar 10 min para que los sabores se abracen antes de servir.',
 3, 4, 3),

('Galletas de almendra y chocolate',
 'Galletas crujientes por fuera y tiernas por dentro, hechas con harina de almendra y cacao.',
 'galletas-de-almendra-y-chocolate',
 'Paso 1 🌟: Mezcla harina de almendra, cacao y bicarbonato en tu cuenco favorito.\n\
 Paso 2 🌟: Añade sirope de agave, aceite de coco y un chorro de esencia de vainilla.\n\
 Paso 3 🌟: Forma bolitas de masa, colócalas y corónalas con chispas de chocolate.\n\
 Paso 4 🌟: Hornea 17 min a 150 °C mientras tu cocina huele a cuento dulce.\n\
 Paso 5 🌟: Deja enfriar en rejilla para que crujan y repartan alegrías.',
 2, 12, 3),

 ('Pollo al Ajillo',
    'Trozos de pollo dorados con hechizo de ajo y un chorrito lunar de vino blanco, ¡una danza de sabores bajo la luna de hadas!',
    'pollo-al-ajillo',
    'Paso 1 🌟: Sazona el pollo con un susurro de sal y pimienta.\n\
Paso 2 🌟: Dora los trozos en aceite hasta que brillen.\n\
Paso 3 🌟: Añade ajo laminado y deja que su aroma invite a la magia.\n\
Paso 4 🌟: Vierte el vino blanco y deja que burbujee como risas de duendes.\n\
Paso 5 🌟: Espolvorea perejil y sirve con alegría.',
    1, 4, 3),

  ('Tacos de Carnitas',
    'Tortillas suaves como alas de hada, rellenas de cerdito especiado y hierbas cantoras, ¡¡una celebración de sabores terrestres!!',
    'tacos-de-carnitas',
    'Paso 1 🌟: Cocina lentamente el cerdo con naranja y especias hasta desmenuzar.\n\
Paso 2 🌟: Calienta las tortillas y mantenlas suaves.\n\
Paso 3 🌟: Rellena con la carne tierna, cebolla y cilantro fresco.\n\
Paso 4 🌟: Añade salsa verde para dar brillo mágico.\n\
Paso 5 🌟: Disfruta cada taco con alas de sabor.',
    2, 6, 3),

  ('Albóndigas en Salsa',
    'Bolisas de carne tierna nadando en un mar rojo de tomate especiado, ¡un vals sabroso digno de hadas marinadas!',
    'albondigas-en-salsa',
    'Paso 1 🌟: Mezcla ternera, cerdo, huevo y especias con cariño.\n\
Paso 2 🌟: Forma albóndigas redonditas y dóralas.\n\
Paso 3 🌟: Prepara una salsa de tomate con hierbas y añade las albóndigas.\n\
Paso 4 🌟: Cocina 20 minutos hasta que la salsa cante.\n\
Paso 5 🌟: Sirve con pan o pasta y comparte la magia.',
    2, 4, 3),

('Chili con Carne',
 'Guiso picante de carne y legumbres al estilo Tex-Mex, perfecto para reconfortar el alma durante días frescos.',
 'chili-con-carne',
 'Paso 1 🌟: Dora la cebolla y el ajo en tu caldero hasta que exhalen su perfume hechizado.\n\
Paso 2 🌟: Añade la carne picada y deja que el fuego infunda cada bocado con fuerza vibrante.\n\
Paso 3 🌟: Incorpora legumbres y tomate, permitiendo que burbujee con la intensidad de un volcán encantado.\n\
Paso 4 🌟: Vierte caldo y especias, ajustando el conjuro al punto justo de sabor.\n\
Paso 5 🌟: Deja reposar el brebaje y sírvelo con arroz o nachos, compartiendo calor y valentía en cada cucharada.',
2, 4, 3),

/* 4 ─ Invierno */
('Crema de lentejas y zanahoria',
 'Sopa cremosa y especiada para los días fríos, con lenteja roja y leche de coco.',
 'crema-de-lentejas-y-zanahoria',
 'Paso 1 🌟: Saltea cebolla, ajo y jengibre en aceite de coco hasta que chisporrotee.\n\
 Paso 2 🌟: Añade zanahorias y lentejas rojas; espolvorea curry y cúrcuma dorada.\n\
 Paso 3 🌟: Cubre con caldo vegetal y deja que burbujee 25 min.\n\
 Paso 4 🌟: Añade leche de coco y hierve suave 5 min, como un abrazo de invierno.\n\
 Paso 5 🌟: Tritura hasta obtener una crema aterciopelada; sirve con un remolino de cilantro.',
 1, 4, 4),

('Albóndigas de garbanzos y quinoa',
 'Albóndigas vegetales en salsa de tomate y coco: proteína completa y sin alérgenos.',
 'albondigas-de-garbanzos-y-quinoa',
 'Paso 1 🌟: Cuece quinoa hasta que las semillas abran sus diminutas alas.\n\
 Paso 2 🌟: Tritura garbanzos con especias, luego mezcla la quinoa como si unieras dos reinos.\n\
 Paso 3 🌟: Forma bolitas, reposa en frío y hornéalas 20 min a 180 °C.\n\
 Paso 4 🌟: Mientras tanto, prepara una salsa de tomate con leche de coco y curry suave.\n\
 Paso 5 🌟: Deja que las albóndigas naden 2 min en la salsa y espolvorea perejil encantado.',
 2, 5, 4),

  ('Beef Stroganoff',
    'Tiernas cintas de ternera abrazadas por una crema de champiñones y mostaza, ¡un hechizo reconfortante de bosques encantados!',
    'beef-stroganoff',
    'Paso 1 🌟: Saltea la ternera hasta que cante.\n\
Paso 2 🌟: Retírala y en la misma sartén dora cebolla y champiñones.\n\
Paso 3 🌟: Incorpora la carne, nata y mostaza con un toque de amor de hada.\n\
Paso 4 🌟: Cocina a fuego suave hasta que la salsa abrace cada bocado.\n\
Paso 5 🌟: Sirve sobre arroz o pasta y disfruta del dulce canto del bosque.',
    3, 4, 4),

('Camembert al Horno',
    'Roca fundente de queso Camembert coronada con velo de jamón y ramitas de tomillo, ¡un tesoro cremoso digno de un hada gourmet!',
    'camembert-al-horno',
    'Paso 1 🌟: Haz suaves cortes en el queso, como un mapa del tesoro.\n\
Paso 2 🌟: Coloca encima lonchas de jamón y ramas de tomillo.\n\
Paso 3 🌟: Hornea a 180 °C durante 15 minutos hasta que burbujee.\n\
Paso 4 🌟: Sírvelo con pan tostado, listo para mojar en oro cremoso.\n\
Paso 5 🌟: Comparte la magia con buen pan y sonrisas.',
    1, 4, 4),

('Cocido Madrileño',
 'Guiso tradicional de garbanzos, carnes y verduras que reconforta el alma.',
 'cocido-madrileno',
 'Paso 1 🌟: Deja que el caldero burbujee con historias antiguas y calidez de hogar.\n\
Paso 2 🌟: Invita a un ejército de legumbres y carnes aromáticas a su danza lenta.\n\
Paso 3 🌟: Permite que el tiempo infunda cada cucharada con confort y magia ancestral.\n\
Paso 4 🌟: Sirve por capas, revelando tesoros de cocción en cada plato.', 
3, 6, 4),

(
  'Shakshuka con espinacas y queso feta',
  'Huevos escalfados en una salsa de tomate especiada con espinacas y un toque de queso feta.',
  'shakshuka-con-espinacas-y-queso-feta',
  'Paso 1 🌟: En tu sartén encantada, añade el aceite de oliva y deja que la cebolla y el ajo se vuelvan transparentes como un hechizo.\n\
Paso 2 🌟: Espolvorea el sumac, el comino y la pimienta, liberando aromas que transportan a un zoco lejano.\n\
Paso 3 🌟: Incorpora las espinacas y observa cómo se transforman en un manto verde de pura energía.\n\
Paso 4 🌟: Casca los huevos con delicadeza en este jardín místico y tapa hasta que las claras cuajen con gracia.\n\
Paso 5 🌟: Corona con queso feta desmenuzado y remata con un chorrito de limón para un final cítrico de cuento.',
  2, 4, 4
),
    
    ('Croquetas de Jamón',
 'Crujientes bocaditos dorados con corazón cremoso de jamón ibérico.',
 'croquetas-de-jamon',
 'Paso 1 🌟: Deja que la bechamel se vuelva seda en tu caldero encantado.\n\
Paso 2 🌟: Añade dados de jamón hasta que su aroma envuelva el aire de magia.\n\
Paso 3 🌟: Forma bolitas con arte de hada y pásalas por el ritual de empanado.\n\
Paso 4 🌟: Fríe en aceite hasta que reluzcan como pequeños soles dorados.\n\
Paso 5 🌟: Sirve calientes, compartiendo secretos crujientes en cada bocado.',
 4, 4, 4),
 
 (
  'Japchae de fideos',
  'Fideos de batata salteados en salsa dulce-salina con verduras crujientes y un toque de sésamo dorado.',
  'japchae-de-fideos',
  'Paso 1 🌟: Remoja los fideos de batata en agua tibia hasta que estén flexibles como hilos de luna.\n\
Paso 2 🌟: Saltea en tu wok encantado la zanahoria, el pimiento y la espinaca, desprendiendo brillos de arcoíris.\n\
Paso 3 🌟: Incorpora los fideos escurridos y baña todo con salsa de soja, mirin y azúcar, creando un hechizo de umami.\n\
Paso 4 🌟: Añade tiras de carne o tofu (si lo deseas) y mezcla con gracia para un balance perfecto.\n\
Paso 5 🌟: Sirve coronado con semillas de sésamo tostado y cebolleta fresca, compartiendo alegría en cada hebra.',
  2, 4, 4
),
(
  'Estofado de carne',
  'Tiernos trozos de carne cocinados a fuego lento con verduras y vino, creando un caldo lleno de sabor y calidez.',
  'estofado-de-carne',
  'Paso 1 🌟: En tu caldero encantado, calienta aceite y dora la carne hasta que brille como gemas.\n\  
Paso 2 🌟: Añade cebolla, ajo, zanahoria y apio picados, dejando que sus aromas llenen la cocina de magia.  \n\
Paso 3 🌟: Vierte el vino tinto y deja que el hechizo burbujee, concentrando todos los matices de un cuento ancestral.  \n\
Paso 4 🌟: Incorpora el caldo, laurel y especias, tapa y cocina a fuego lento hasta que la carne se deshaga de ternura.  \n\
Paso 5 🌟: Sirve caliente con pan crujiente, compartiendo calor y sabores que consoligan el alma.',
  3, 4, 4
),
(
  'Pisto Manchego',
  'Verduras de temporada guisadas a fuego lento con tomate y aceite de oliva, un clásico manchego lleno de color y sabor.',
  'pisto-manchego',
  'Paso 1 🌟: En tu sartén encantada, calienta aceite de oliva y pocha cebolla y ajo hasta que brillen como luceros.\n\
Paso 2 🌟: Añade pimiento verde y rojo en trocitos, pintando un lienzo de tonos vivos con cada vuelta de cuchara.\n\
Paso 3 🌟: Incorpora calabacín y berenjena, dejando que sus jugos se fundan en una sinfonía de texturas.\n\
Paso 4 🌟: Vierte tomate triturado, sazona al gusto y cocina a fuego lento hasta que todo se convierta en un sueño jugoso.\n\
Paso 5 🌟: Sirve caliente, rematado con un chorrito de aceite y unas hojas de albahaca o perejil para un toque final de magia.',
  2, 4, 4
),
(
  'Fabada Asturiana',
  'Guiso ancestral de fabes, compango y pimentón, un abrazo cálido de sabor y tradición.',
  'fabada-asturiana',
  'Paso 1 🌟: La noche anterior, sosiega las fabes en agua fría para que despierten suaves y ligeras.\n\
Paso 2 🌟: En tu caldero encantado, dora panceta, chorizo y morcilla, liberando aromas de leyenda.\n\
Paso 3 🌟: Añade las fabes escurridas, cúbrelas con agua fresca y espolvorea pimentón y hojas de laurel.\n\
Paso 4 🌟: Cocina a fuego lento, retirando la espuma con mimo hasta que el guiso susurre historias.\n\
Paso 5 🌟: Sirve en cazuelas humeantes, compartiendo hospitalidad y raíces asturianas en cada cucharada.',
  3, 4, 4
),
(
  'Pote Asturiano',
  'Sopa reconfortante de berza, nabos, patata y compango, un canto a los valles y montañas del norte.',
  'pote-asturiano',
  'Paso 1 🌟: En tu olla de antaño, dora el compango (chorizo, morcilla y tocino) hasta que susurre hechizos.\n\
Paso 2 🌟: Incorpora berza y nabos troceados, dejándolos bailar en el vapor encantado.\n\
Paso 3 🌟: Añade patatas en dados y cubre con agua, sazona y deja cocer a fuego sosegado.\n\
Paso 4 🌟: Un poco antes del final, reencuentra el compango y deja que se fundan los sabores con ternura.\n\
Paso 5 🌟: Sirve en cuencos rústicos, entregando un cálido viaje al corazón de Asturias.',
  3, 4, 4
)
 ;

-- INSERT ingrediente_receta 

/* ───────── 1. ENSALADA TIBIA DE CALABAZA Y HUMMUS ───────── */
INSERT INTO ingrediente_receta (receta_id, ingrediente_id, cantidad, medida) VALUES
((SELECT id FROM recetas WHERE nombre='Ensalada tibia de calabaza y hummus'), (SELECT id FROM ingredientes WHERE nombre='Calabaza'),            300, 'g'),
((SELECT id FROM recetas WHERE nombre='Ensalada tibia de calabaza y hummus'), (SELECT id FROM ingredientes WHERE nombre='Hummus'),              100, 'g'),
((SELECT id FROM recetas WHERE nombre='Ensalada tibia de calabaza y hummus'), (SELECT id FROM ingredientes WHERE nombre='Rúcula'),               50, 'g'),
((SELECT id FROM recetas WHERE nombre='Ensalada tibia de calabaza y hummus'), (SELECT id FROM ingredientes WHERE nombre='Tomate cherry'),        80, 'g'),
((SELECT id FROM recetas WHERE nombre='Ensalada tibia de calabaza y hummus'), (SELECT id FROM ingredientes WHERE nombre='Repollo'),              40, 'g'),
((SELECT id FROM recetas WHERE nombre='Ensalada tibia de calabaza y hummus'), (SELECT id FROM ingredientes WHERE nombre='Semillas de calabaza'), 10,  'g'),
((SELECT id FROM recetas WHERE nombre='Ensalada tibia de calabaza y hummus'), (SELECT id FROM ingredientes WHERE nombre='Aceite de oliva'),      20,  'ml'),
((SELECT id FROM recetas WHERE nombre='Ensalada tibia de calabaza y hummus'), (SELECT id FROM ingredientes WHERE nombre='Cúrcuma'),               2,  'g'),
((SELECT id FROM recetas WHERE nombre='Ensalada tibia de calabaza y hummus'), (SELECT id FROM ingredientes WHERE nombre='Pimienta'),              1,  'g');

/* ───────── 2. ROLLITOS DE CALABACÍN RELLENOS ───────── */
INSERT INTO ingrediente_receta (receta_id, ingrediente_id, cantidad, medida) VALUES
((SELECT id FROM recetas WHERE nombre='Rollitos de calabacín rellenos'), (SELECT id FROM ingredientes WHERE nombre='Calabacín'), 2,   'unidad'),
((SELECT id FROM recetas WHERE nombre='Rollitos de calabacín rellenos'), (SELECT id FROM ingredientes WHERE nombre='Hummus'),    100, 'g'),
((SELECT id FROM recetas WHERE nombre='Rollitos de calabacín rellenos'), (SELECT id FROM ingredientes WHERE nombre='Pimienta'),     1, 'g');

/* ───────── 3. ENSALADA DE CALABACÍN CON SALSA DE CACAHUETE ───────── */
INSERT INTO ingrediente_receta (receta_id, ingrediente_id, cantidad, medida) VALUES
((SELECT id FROM recetas WHERE nombre='Ensalada de calabacín con salsa de cacahuete'), (SELECT id FROM ingredientes WHERE nombre='Calabacín'),              1,   'unidad'),
((SELECT id FROM recetas WHERE nombre='Ensalada de calabacín con salsa de cacahuete'), (SELECT id FROM ingredientes WHERE nombre='Pimiento rojo'),          100, 'g'),
((SELECT id FROM recetas WHERE nombre='Ensalada de calabacín con salsa de cacahuete'), (SELECT id FROM ingredientes WHERE nombre='Pepino'),                 100, 'g'),
((SELECT id FROM recetas WHERE nombre='Ensalada de calabacín con salsa de cacahuete'), (SELECT id FROM ingredientes WHERE nombre='Cebolla'),                 50, 'g'),
((SELECT id FROM recetas WHERE nombre='Ensalada de calabacín con salsa de cacahuete'), (SELECT id FROM ingredientes WHERE nombre='Mantequilla de cacahuete'), 40, 'g'),
((SELECT id FROM recetas WHERE nombre='Ensalada de calabacín con salsa de cacahuete'), (SELECT id FROM ingredientes WHERE nombre='Bebida de almendra'),     100, 'ml'),
((SELECT id FROM recetas WHERE nombre='Ensalada de calabacín con salsa de cacahuete'), (SELECT id FROM ingredientes WHERE nombre='Salsa de soja'),           15, 'ml'),
((SELECT id FROM recetas WHERE nombre='Ensalada de calabacín con salsa de cacahuete'), (SELECT id FROM ingredientes WHERE nombre='Cilantro'),                 5, 'g');

/* ───────── 4. BATIDO PROTEICO DE CHOCOLATE Y PLÁTANO ───────── */
INSERT INTO ingrediente_receta (receta_id, ingrediente_id, cantidad, medida) VALUES
((SELECT id FROM recetas WHERE nombre='Batido proteico de chocolate y plátano'), (SELECT id FROM ingredientes WHERE nombre='Plátano'),                       1,  'unidad'),
((SELECT id FROM recetas WHERE nombre='Batido proteico de chocolate y plátano'), (SELECT id FROM ingredientes WHERE nombre='Proteína vegana sabor chocolate'),30, 'g'),
((SELECT id FROM recetas WHERE nombre='Batido proteico de chocolate y plátano'), (SELECT id FROM ingredientes WHERE nombre='Mantequilla de cacahuete'),      15, 'g'),
((SELECT id FROM recetas WHERE nombre='Batido proteico de chocolate y plátano'), (SELECT id FROM ingredientes WHERE nombre='Cacao puro'),                     5, 'g');

/* ───────── 5. BARRITAS DE AVENA Y GOJI ───────── */
INSERT INTO ingrediente_receta (receta_id, ingrediente_id, cantidad, medida) VALUES
((SELECT id FROM recetas WHERE nombre='Barritas energéticas de avena y bayas de Goji'), (SELECT id FROM ingredientes WHERE nombre='Aceite de coco'),   60, 'g'),
((SELECT id FROM recetas WHERE nombre='Barritas energéticas de avena y bayas de Goji'), (SELECT id FROM ingredientes WHERE nombre='Avena'),           140, 'g'),
((SELECT id FROM recetas WHERE nombre='Barritas energéticas de avena y bayas de Goji'), (SELECT id FROM ingredientes WHERE nombre='Bayas de Goji'),   100, 'g'),
((SELECT id FROM recetas WHERE nombre='Barritas energéticas de avena y bayas de Goji'), (SELECT id FROM ingredientes WHERE nombre='Avellanas'),        40, 'g'),
((SELECT id FROM recetas WHERE nombre='Barritas energéticas de avena y bayas de Goji'), (SELECT id FROM ingredientes WHERE nombre='Chocolate negro'),  50, 'g'),
((SELECT id FROM recetas WHERE nombre='Barritas energéticas de avena y bayas de Goji'), (SELECT id FROM ingredientes WHERE nombre='Sirope de agave'),  30, 'g');

/* ───────── 6. CALABACINES RELLENOS DE GARBANZOS ───────── */
INSERT INTO ingrediente_receta (receta_id, ingrediente_id, cantidad, medida) VALUES
((SELECT id FROM recetas WHERE nombre='Calabacines rellenos de garbanzos'), (SELECT id FROM ingredientes WHERE nombre='Calabacín'),            2,  'unidad'),
((SELECT id FROM recetas WHERE nombre='Calabacines rellenos de garbanzos'), (SELECT id FROM ingredientes WHERE nombre='Garbanzos'),           200, 'g'),
((SELECT id FROM recetas WHERE nombre='Calabacines rellenos de garbanzos'), (SELECT id FROM ingredientes WHERE nombre='Salsa de tomate'),     100, 'g'),
((SELECT id FROM recetas WHERE nombre='Calabacines rellenos de garbanzos'), (SELECT id FROM ingredientes WHERE nombre='Pimentón dulce'),        2,  'g'),
((SELECT id FROM recetas WHERE nombre='Calabacines rellenos de garbanzos'), (SELECT id FROM ingredientes WHERE nombre='Pimentón picante'),      1,  'g'),
((SELECT id FROM recetas WHERE nombre='Calabacines rellenos de garbanzos'), (SELECT id FROM ingredientes WHERE nombre='Aceite de oliva'),      15,  'ml'),
((SELECT id FROM recetas WHERE nombre='Calabacines rellenos de garbanzos'), (SELECT id FROM ingredientes WHERE nombre='Perejil'),               5,  'g');

/* ───────── 7. LASAÑA VEGANA DE BERENJENA ───────── */
INSERT INTO ingrediente_receta (receta_id, ingrediente_id, cantidad, medida) VALUES
((SELECT id FROM recetas WHERE nombre='Lasaña de berenjena'), (SELECT id FROM ingredientes WHERE nombre='Berenjena'),            1,   'unidad'),
((SELECT id FROM recetas WHERE nombre='Lasaña de berenjena'), (SELECT id FROM ingredientes WHERE nombre='Salsa marinara'),       300, 'g'),
((SELECT id FROM recetas WHERE nombre='Lasaña de berenjena'), (SELECT id FROM ingredientes WHERE nombre='Tofu'),                 200, 'g'),
((SELECT id FROM recetas WHERE nombre='Lasaña de berenjena'), (SELECT id FROM ingredientes WHERE nombre='Levadura nutricional'),  20, 'g'),
((SELECT id FROM recetas WHERE nombre='Lasaña de berenjena'), (SELECT id FROM ingredientes WHERE nombre='Aceite de oliva'),       15, 'ml'),
((SELECT id FROM recetas WHERE nombre='Lasaña de berenjena'), (SELECT id FROM ingredientes WHERE nombre='Pimienta'),               1,  'g'),
((SELECT id FROM recetas WHERE nombre='Lasaña de berenjena'), (SELECT id FROM ingredientes WHERE nombre='Limón'),                 10, 'ml');

/* ───────── 8. GALLETAS VEGANAS DE ALMENDRA Y CHOCOLATE ───────── */
INSERT INTO ingrediente_receta (receta_id, ingrediente_id, cantidad, medida) VALUES
((SELECT id FROM recetas WHERE nombre='Galletas de almendra y chocolate'), (SELECT id FROM ingredientes WHERE nombre='Harina de almendra'),          200, 'g'),
((SELECT id FROM recetas WHERE nombre='Galletas de almendra y chocolate'), (SELECT id FROM ingredientes WHERE nombre='Cacao puro'),                    20, 'g'),
((SELECT id FROM recetas WHERE nombre='Galletas de almendra y chocolate'), (SELECT id FROM ingredientes WHERE nombre='Bicarbonato'),                    5, 'g'),
((SELECT id FROM recetas WHERE nombre='Galletas de almendra y chocolate'), (SELECT id FROM ingredientes WHERE nombre='Sirope de agave'),               80, 'g'),
((SELECT id FROM recetas WHERE nombre='Galletas de almendra y chocolate'), (SELECT id FROM ingredientes WHERE nombre='Aceite de coco'),                60, 'g'),
((SELECT id FROM recetas WHERE nombre='Galletas de almendra y chocolate'), (SELECT id FROM ingredientes WHERE nombre='Vainilla'),                       5, 'g'),
((SELECT id FROM recetas WHERE nombre='Galletas de almendra y chocolate'), (SELECT id FROM ingredientes WHERE nombre='Chispas de chocolate vegano'),   50, 'g');

/* ───────── 9. CREMA DE LENTEJAS Y ZANAHORIA ───────── */
INSERT INTO ingrediente_receta (receta_id, ingrediente_id, cantidad, medida) VALUES
((SELECT id FROM recetas WHERE nombre='Crema de lentejas y zanahoria'), (SELECT id FROM ingredientes WHERE nombre='Aceite de coco'),         15,  'ml'),
((SELECT id FROM recetas WHERE nombre='Crema de lentejas y zanahoria'), (SELECT id FROM ingredientes WHERE nombre='Cebolla'),               100,  'g'),
((SELECT id FROM recetas WHERE nombre='Crema de lentejas y zanahoria'), (SELECT id FROM ingredientes WHERE nombre='Ajo'),                    10,  'g'),
((SELECT id FROM recetas WHERE nombre='Crema de lentejas y zanahoria'), (SELECT id FROM ingredientes WHERE nombre='Jengibre'),               10,  'g'),
((SELECT id FROM recetas WHERE nombre='Crema de lentejas y zanahoria'), (SELECT id FROM ingredientes WHERE nombre='Zanahoria'),             300,  'g'),
((SELECT id FROM recetas WHERE nombre='Crema de lentejas y zanahoria'), (SELECT id FROM ingredientes WHERE nombre='Lentejas rojas'),        200,  'g'),
((SELECT id FROM recetas WHERE nombre='Crema de lentejas y zanahoria'), (SELECT id FROM ingredientes WHERE nombre='Curry'),                   5,  'g'),
((SELECT id FROM recetas WHERE nombre='Crema de lentejas y zanahoria'), (SELECT id FROM ingredientes WHERE nombre='Cúrcuma'),                 2,  'g'),
((SELECT id FROM recetas WHERE nombre='Crema de lentejas y zanahoria'), (SELECT id FROM ingredientes WHERE nombre='Caldo de verduras'),     1000, 'ml'),
((SELECT id FROM recetas WHERE nombre='Crema de lentejas y zanahoria'), (SELECT id FROM ingredientes WHERE nombre='Leche de coco'),         400,  'ml'),
((SELECT id FROM recetas WHERE nombre='Crema de lentejas y zanahoria'), (SELECT id FROM ingredientes WHERE nombre='Cilantro'),                5,  'g'),
((SELECT id FROM recetas WHERE nombre='Crema de lentejas y zanahoria'), (SELECT id FROM ingredientes WHERE nombre='Pimienta'),                1,  'g');

/* ───────── 10. ALBÓNDIGAS DE GARBANZOS Y QUINOA ───────── */
INSERT INTO ingrediente_receta (receta_id, ingrediente_id, cantidad, medida) VALUES
((SELECT id FROM recetas WHERE nombre='Albóndigas de garbanzos y quinoa'), (SELECT id FROM ingredientes WHERE nombre='Quinoa'),                 100, 'g'),
((SELECT id FROM recetas WHERE nombre='Albóndigas de garbanzos y quinoa'), (SELECT id FROM ingredientes WHERE nombre='Garbanzos'),              300, 'g'),
((SELECT id FROM recetas WHERE nombre='Albóndigas de garbanzos y quinoa'), (SELECT id FROM ingredientes WHERE nombre='Ajo'),                     5, 'g'),
((SELECT id FROM recetas WHERE nombre='Albóndigas de garbanzos y quinoa'), (SELECT id FROM 
ingredientes WHERE nombre='Cilantro'),                5, 'g'),
((SELECT id FROM recetas WHERE nombre='Albóndigas de garbanzos y quinoa'), (SELECT id FROM ingredientes WHERE nombre='Cebolla deshidratada'),    5, 'g'),
((SELECT id FROM recetas WHERE nombre='Albóndigas de garbanzos y quinoa'), (SELECT id FROM ingredientes WHERE nombre='Pimentón dulce'),          3, 'g'),
((SELECT id FROM recetas WHERE nombre='Albóndigas de garbanzos y quinoa'), (SELECT id FROM ingredientes WHERE nombre='Harina de garbanzo'),      40, 'g'),
((SELECT id FROM recetas WHERE nombre='Albóndigas de garbanzos y quinoa'), (SELECT id FROM ingredientes WHERE nombre='Curry'),                   5, 'g'),
((SELECT id FROM recetas WHERE nombre='Albóndigas de garbanzos y quinoa'), (SELECT id FROM ingredientes WHERE nombre='Salsa de tomate'),        200, 'g'),
((SELECT id FROM recetas WHERE nombre='Albóndigas de garbanzos y quinoa'), (SELECT id FROM ingredientes WHERE nombre='Leche de coco'),          250, 'ml'),
((SELECT id FROM recetas WHERE nombre='Albóndigas de garbanzos y quinoa'), (SELECT id FROM ingredientes WHERE nombre='Pimienta'),                 1, 'g');

-- Ingredientes para Albóndigas en salsa
INSERT INTO ingrediente_receta (receta_id, ingrediente_id, cantidad, medida) VALUES
((SELECT id FROM recetas WHERE nombre = 'Albóndigas en salsa'), (SELECT id FROM ingredientes WHERE nombre = 'Ternera'), 300, 'g'),
((SELECT id FROM recetas WHERE nombre = 'Albóndigas en salsa'), (SELECT id FROM ingredientes WHERE nombre = 'Carne de cerdo'), 300, 'g'),
((SELECT id FROM recetas WHERE nombre = 'Albóndigas en salsa'), (SELECT id FROM ingredientes WHERE nombre = 'Huevo'), 2, 'unidades'),
((SELECT id FROM recetas WHERE nombre = 'Albóndigas en salsa'), (SELECT id FROM ingredientes WHERE nombre = 'Salsa de tomate'), 400, 'ml'),
((SELECT id FROM recetas WHERE nombre = 'Albóndigas en salsa'), (SELECT id FROM ingredientes WHERE nombre = 'Especias provenzales'), 2, 'cucharaditas');

-- Ingredientes para Beef Stroganoff
INSERT INTO ingrediente_receta (receta_id, ingrediente_id, cantidad, medida) VALUES
  ((SELECT id FROM recetas WHERE nombre = 'Beef Stroganoff'), (SELECT id FROM ingredientes WHERE nombre = 'Ternera'), 400, 'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Beef Stroganoff'), (SELECT id FROM ingredientes WHERE nombre = 'Cebolla'), 100, 'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Beef Stroganoff'), (SELECT id FROM ingredientes WHERE nombre = 'Champiñones'), 150, 'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Beef Stroganoff'), (SELECT id FROM ingredientes WHERE nombre = 'Nata para cocinar'), 200, 'ml'),
  ((SELECT id FROM recetas WHERE nombre = 'Beef Stroganoff'), (SELECT id FROM ingredientes WHERE nombre = 'Mostaza'), 2, 'cucharaditas');

  -- Ingredientes para Camarones al Ajillo
INSERT INTO ingrediente_receta (receta_id, ingrediente_id, cantidad, medida) VALUES
  ((SELECT id FROM recetas WHERE nombre = 'Camarones al Ajillo'), (SELECT id FROM ingredientes WHERE nombre = 'Ajo'),         10,   'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Camarones al Ajillo'), (SELECT id FROM ingredientes WHERE nombre = 'Guindilla'), 1,    'unidad'),
  ((SELECT id FROM recetas WHERE nombre = 'Camarones al Ajillo'), (SELECT id FROM ingredientes WHERE nombre = 'Gambas'),     200,  'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Camarones al Ajillo'), (SELECT id FROM ingredientes WHERE nombre = 'Perejil'),    5,    'g');


-- Ingredientes para Camembert al Horno con Jamón
INSERT INTO ingrediente_receta (receta_id, ingrediente_id, cantidad, medida) VALUES
  ((SELECT id FROM recetas WHERE nombre = 'Camembert al Horno'), (SELECT id FROM ingredientes WHERE nombre = 'Camembert'), 250, 'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Camembert al Horno'), (SELECT id FROM ingredientes WHERE nombre = 'Jamón'),     100, 'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Camembert al Horno'), (SELECT id FROM ingredientes WHERE nombre = 'Tomillo'),    2,   'g');

-- Ingredientes para Fish and Chips
INSERT INTO ingrediente_receta (receta_id, ingrediente_id, cantidad, medida) VALUES
  ((SELECT id FROM recetas WHERE nombre = 'Fish and Chips'), (SELECT id FROM ingredientes WHERE nombre = 'Patatas'),      300,  'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Fish and Chips'), (SELECT id FROM ingredientes WHERE nombre = 'Harina'),       100,  'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Fish and Chips'), (SELECT id FROM ingredientes WHERE nombre = 'Cerveza'),      100,  'ml'),
  ((SELECT id FROM recetas WHERE nombre = 'Fish and Chips'), (SELECT id FROM ingredientes WHERE nombre = 'Bacalao'),      200,  'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Fish and Chips'), (SELECT id FROM ingredientes WHERE nombre = 'Limón'),         1,    'unidad'),
  ((SELECT id FROM recetas WHERE nombre = 'Fish and Chips'), (SELECT id FROM ingredientes WHERE nombre = 'Salsa tártara'), 50,   'g');

-- Ingredientes para Pollo al Ajillo
INSERT INTO ingrediente_receta (receta_id, ingrediente_id, cantidad, medida) VALUES
  ((SELECT id FROM recetas WHERE nombre = 'Pollo al Ajillo'), (SELECT id FROM ingredientes WHERE nombre = 'Pollo'),       300, 'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Pollo al Ajillo'), (SELECT id FROM ingredientes WHERE nombre = 'Pimienta'),    1,  'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Pollo al Ajillo'), (SELECT id FROM ingredientes WHERE nombre = 'Ajo'),         10, 'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Pollo al Ajillo'), (SELECT id FROM ingredientes WHERE nombre = 'Vino blanco'),100, 'ml'),
  ((SELECT id FROM recetas WHERE nombre = 'Pollo al Ajillo'), (SELECT id FROM ingredientes WHERE nombre = 'Perejil'),     5,  'g');


-- Ingredientes para Risotto de Marisco
INSERT INTO ingrediente_receta (receta_id, ingrediente_id, cantidad, medida) VALUES
  ((SELECT id FROM recetas WHERE nombre = 'Risotto de Marisco'), (SELECT id FROM ingredientes WHERE nombre = 'Cebolla'),          100, 'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Risotto de Marisco'), (SELECT id FROM ingredientes WHERE nombre = 'Ajo'),             10,  'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Risotto de Marisco'), (SELECT id FROM ingredientes WHERE nombre = 'Mantequilla'),    30,  'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Risotto de Marisco'), (SELECT id FROM ingredientes WHERE nombre = 'Arroz'),           200, 'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Risotto de Marisco'), (SELECT id FROM ingredientes WHERE nombre = 'Vino blanco'),    100, 'ml'),
  ((SELECT id FROM recetas WHERE nombre = 'Risotto de Marisco'), (SELECT id FROM ingredientes WHERE nombre = 'Caldo de pescado'),500, 'ml'),
  ((SELECT id FROM recetas WHERE nombre = 'Risotto de Marisco'), (SELECT id FROM ingredientes WHERE nombre = 'Mejillones'),     100, 'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Risotto de Marisco'), (SELECT id FROM ingredientes WHERE nombre = 'Gambas'),         100, 'g');

-- Ingredientes para Salmón a la Parrilla
INSERT INTO ingrediente_receta (receta_id, ingrediente_id, cantidad, medida) VALUES
  ((SELECT id FROM recetas WHERE nombre = 'Salmón a la Parrilla'), (SELECT id FROM ingredientes WHERE nombre = 'Salmón'),              200,    'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Salmón a la Parrilla'), (SELECT id FROM ingredientes WHERE nombre = 'Ajo'),                 10,     'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Salmón a la Parrilla'), (SELECT id FROM ingredientes WHERE nombre = 'Limón'),               1,      'unidad'),
  ((SELECT id FROM recetas WHERE nombre = 'Salmón a la Parrilla'), (SELECT id FROM ingredientes WHERE nombre = 'Especias provenzales'), 2,      'g');


-- Ingredientes para Spaghetti Carbonara
INSERT INTO ingrediente_receta (receta_id, ingrediente_id, cantidad, medida) VALUES
  ((SELECT id FROM recetas WHERE nombre = 'Spaghetti Carbonara'), (SELECT id FROM ingredientes WHERE nombre = 'Espaguetis'), 100,   'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Spaghetti Carbonara'), (SELECT id FROM ingredientes WHERE nombre = 'Panceta'),    100,   'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Spaghetti Carbonara'), (SELECT id FROM ingredientes WHERE nombre = 'Huevo'),      2,     'unidades'),
  ((SELECT id FROM recetas WHERE nombre = 'Spaghetti Carbonara'), (SELECT id FROM ingredientes WHERE nombre = 'Queso'),      50,    'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Spaghetti Carbonara'), (SELECT id FROM ingredientes WHERE nombre = 'Pimienta'),   1,     'g');


INSERT INTO ingrediente_receta (receta_id, ingrediente_id, cantidad, medida) VALUES
  ((SELECT id FROM recetas WHERE nombre = 'Tacos de Carnitas'), (SELECT id FROM ingredientes WHERE nombre = 'Carne de cerdo'),     300, 'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Tacos de Carnitas'), (SELECT id FROM ingredientes WHERE nombre = 'Naranja'),           1,   'unidad'),
  ((SELECT id FROM recetas WHERE nombre = 'Tacos de Carnitas'), (SELECT id FROM ingredientes WHERE nombre = 'Especias provenzales'), 2,   'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Tacos de Carnitas'), (SELECT id FROM ingredientes WHERE nombre = 'Tortilla de trigo'),  6,   'unidad'),
  ((SELECT id FROM recetas WHERE nombre = 'Tacos de Carnitas'), (SELECT id FROM ingredientes WHERE nombre = 'Cebolla'),           50,  'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Tacos de Carnitas'), (SELECT id FROM ingredientes WHERE nombre = 'Cilantro'),          5,   'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Tacos de Carnitas'), (SELECT id FROM ingredientes WHERE nombre = 'Salsa verde'),       30,  'g');


-- Ingredientes para Gazpacho Andaluz
INSERT INTO ingrediente_receta (receta_id, ingrediente_id, cantidad, medida) VALUES
  ((SELECT id FROM recetas WHERE nombre = 'Gazpacho Andaluz'), (SELECT id FROM ingredientes WHERE nombre = 'Tomate'),           1000, 'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Gazpacho Andaluz'), (SELECT id FROM ingredientes WHERE nombre = 'Pepino'),           1,   'unidad'),
  ((SELECT id FROM recetas WHERE nombre = 'Gazpacho Andaluz'), (SELECT id FROM ingredientes WHERE nombre = 'Pimiento verde'),  1,   'unidad'),
  ((SELECT id FROM recetas WHERE nombre = 'Gazpacho Andaluz'), (SELECT id FROM ingredientes WHERE nombre = 'Cebolla'),          1,   '½ unidad'),
  ((SELECT id FROM recetas WHERE nombre = 'Gazpacho Andaluz'), (SELECT id FROM ingredientes WHERE nombre = 'Aceite de oliva'), 50,  'ml'),
  ((SELECT id FROM recetas WHERE nombre = 'Gazpacho Andaluz'), (SELECT id FROM ingredientes WHERE nombre = 'Vinagre de Jerez'),20,  'ml');

-- Ingredientes para Tortilla de Patatas
INSERT INTO ingrediente_receta (receta_id, ingrediente_id, cantidad, medida) VALUES
  ((SELECT id FROM recetas WHERE nombre = 'Tortilla de Patatas'), (SELECT id FROM ingredientes WHERE nombre = 'Patatas'), 500, 'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Tortilla de Patatas'), (SELECT id FROM ingredientes WHERE nombre = 'Cebolla'), 100, 'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Tortilla de Patatas'), (SELECT id FROM ingredientes WHERE nombre = 'Huevo'), 4, 'unidades'),
  ((SELECT id FROM recetas WHERE nombre = 'Tortilla de Patatas'), (SELECT id FROM ingredientes WHERE nombre = 'Pimienta'), 1, 'g');

-- Ingredientes para Croquetas de Jamón (béchamel + resto)
INSERT INTO ingrediente_receta (receta_id, ingrediente_id, cantidad, medida) VALUES
  -- Béchamel
  ((SELECT id FROM recetas WHERE nombre = 'Croquetas de Jamón'), (SELECT id FROM ingredientes WHERE nombre = 'Harina'),       50,  'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Croquetas de Jamón'), (SELECT id FROM ingredientes WHERE nombre = 'Mantequilla'), 50,  'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Croquetas de Jamón'), (SELECT id FROM ingredientes WHERE nombre = 'Leche'),       500, 'ml'),
  -- Relleno y empanado
  ((SELECT id FROM recetas WHERE nombre = 'Croquetas de Jamón'), (SELECT id FROM ingredientes WHERE nombre = 'Jamón'),       100, 'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Croquetas de Jamón'), (SELECT id FROM ingredientes WHERE nombre = 'Aceite de oliva'),100, 'ml'),
  ((SELECT id FROM recetas WHERE nombre = 'Croquetas de Jamón'), (SELECT id FROM ingredientes WHERE nombre = 'Pan rallado'), 100, 'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Croquetas de Jamón'), (SELECT id FROM ingredientes WHERE nombre = 'Huevo'),        2,   'unidades');

-- Ingredientes para Chili con Carne
INSERT INTO ingrediente_receta (receta_id, ingrediente_id, cantidad, medida) VALUES
  ((SELECT id FROM recetas WHERE nombre = 'Chili con Carne'), (SELECT id FROM ingredientes WHERE nombre = 'Cebolla'),             100, 'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Chili con Carne'), (SELECT id FROM ingredientes WHERE nombre = 'Ajo'),                10,  'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Chili con Carne'), (SELECT id FROM ingredientes WHERE nombre = 'Ternera'),          300, 'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Chili con Carne'), (SELECT id FROM ingredientes WHERE nombre = 'Pimiento verde'),   100, 'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Chili con Carne'), (SELECT id FROM ingredientes WHERE nombre = 'Pimiento rojo'),    100, 'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Chili con Carne'), (SELECT id FROM ingredientes WHERE nombre = 'Tomate'),            200, 'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Chili con Carne'), (SELECT id FROM ingredientes WHERE nombre = 'Caldo de carne'),   300, 'ml'),
  ((SELECT id FROM recetas WHERE nombre = 'Chili con Carne'), (SELECT id FROM ingredientes WHERE nombre = 'Especias provenzales'), 2,   'g');

-- Ingredientes para Cocido Madrileño
INSERT INTO ingrediente_receta (receta_id, ingrediente_id, cantidad, medida) VALUES
  ((SELECT id FROM recetas WHERE nombre = 'Cocido Madrileño'), (SELECT id FROM ingredientes WHERE nombre = 'Garbanzos'), 300, 'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Cocido Madrileño'), (SELECT id FROM ingredientes WHERE nombre = 'Chorizo'),   100, 'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Cocido Madrileño'), (SELECT id FROM ingredientes WHERE nombre = 'Tocino'),    80,  'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Cocido Madrileño'), (SELECT id FROM ingredientes WHERE nombre = 'Pollo'),     200, 'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Cocido Madrileño'), (SELECT id FROM ingredientes WHERE nombre = 'Morcilla'),  2,   'unidad'),
  ((SELECT id FROM recetas WHERE nombre = 'Cocido Madrileño'), (SELECT id FROM ingredientes WHERE nombre = 'Cebolla'),   100, 'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Cocido Madrileño'), (SELECT id FROM ingredientes WHERE nombre = 'Zanahoria'), 100, 'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Cocido Madrileño'), (SELECT id FROM ingredientes WHERE nombre = 'Patatas'),   300, 'g'),
  ((SELECT id FROM recetas WHERE nombre = 'Cocido Madrileño'), (SELECT id FROM ingredientes WHERE nombre = 'Repollo'),   150, 'g');


/* ───────── 26. SHAKSHUKA CON ESPINACAS Y QUESO FETA – Ingredientes ───────── */
INSERT INTO ingrediente_receta (receta_id, ingrediente_id, cantidad, medida) VALUES
((SELECT id FROM recetas WHERE nombre='Shakshuka con espinacas y queso feta'), (SELECT id FROM ingredientes WHERE nombre='Cebolla'),         1,   'unidad'),
((SELECT id FROM recetas WHERE nombre='Shakshuka con espinacas y queso feta'), (SELECT id FROM ingredientes WHERE nombre='Ajo'),            1,   'diente'),
((SELECT id FROM recetas WHERE nombre='Shakshuka con espinacas y queso feta'), (SELECT id FROM ingredientes WHERE nombre='Aceite de oliva'),2,   'cucharada'),
((SELECT id FROM recetas WHERE nombre='Shakshuka con espinacas y queso feta'), (SELECT id FROM ingredientes WHERE nombre='Espinacas'),      400, 'g'),
((SELECT id FROM recetas WHERE nombre='Shakshuka con espinacas y queso feta'), (SELECT id FROM ingredientes WHERE nombre='Sumac'),          0.5, 'cucharadita'),
((SELECT id FROM recetas WHERE nombre='Shakshuka con espinacas y queso feta'), (SELECT id FROM ingredientes WHERE nombre='Comino'),         0.5, 'cucharadita'),
((SELECT id FROM recetas WHERE nombre='Shakshuka con espinacas y queso feta'), (SELECT id FROM ingredientes WHERE nombre='Pimienta'),        0.5, 'cucharadita'),
((SELECT id FROM recetas WHERE nombre='Shakshuka con espinacas y queso feta'), (SELECT id FROM ingredientes WHERE nombre='Huevo'),          4,   'unidad'),
((SELECT id FROM recetas WHERE nombre='Shakshuka con espinacas y queso feta'), (SELECT id FROM ingredientes WHERE nombre='Queso feta'),            200, 'g'),
((SELECT id FROM recetas WHERE nombre='Shakshuka con espinacas y queso feta'), (SELECT id FROM ingredientes WHERE nombre='Limón'),           1,   'unidad');

/* ───────── 27. JAPCHAE DE FIDEOS DE BATATA – Ingredientes ───────── */
INSERT INTO ingrediente_receta (receta_id, ingrediente_id, cantidad, medida) VALUES
((SELECT id FROM recetas WHERE nombre='Japchae de fideos'), (SELECT id FROM ingredientes WHERE nombre='Tofu'),              200, 'g'),
((SELECT id FROM recetas WHERE nombre='Japchae de fideos'), (SELECT id FROM ingredientes WHERE nombre='Noodles'),           150, 'g'),
((SELECT id FROM recetas WHERE nombre='Japchae de fideos'), (SELECT id FROM ingredientes WHERE nombre='Pimiento verde'),    1,   'unidad'),
((SELECT id FROM recetas WHERE nombre='Japchae de fideos'), (SELECT id FROM ingredientes WHERE nombre='Pimiento rojo'),     1,   'unidad'),
((SELECT id FROM recetas WHERE nombre='Japchae de fideos'), (SELECT id FROM ingredientes WHERE nombre='Zanahoria'),         100, 'g'),
((SELECT id FROM recetas WHERE nombre='Japchae de fideos'), (SELECT id FROM ingredientes WHERE nombre='Espinacas'),         100, 'g'),
((SELECT id FROM recetas WHERE nombre='Japchae de fideos'), (SELECT id FROM ingredientes WHERE nombre='Salsa de soja'),     3,   'cucharada'),
((SELECT id FROM recetas WHERE nombre='Japchae de fideos'), (SELECT id FROM ingredientes WHERE nombre='Mirin'),            2,   'cucharada'),
((SELECT id FROM recetas WHERE nombre='Japchae de fideos'), (SELECT id FROM ingredientes WHERE nombre='Azúcar'),           1,   'cucharada'),
((SELECT id FROM recetas WHERE nombre='Japchae de fideos'), (SELECT id FROM ingredientes WHERE nombre='Cebolla'),          1,   'unidad'),
((SELECT id FROM recetas WHERE nombre='Japchae de fideos'), (SELECT id FROM ingredientes WHERE nombre='Sésamo'),           1,   'cucharada');

/* ───────── 28. ESTOFADO DE CARNE TRADICIONAL – Ingredientes ───────── */
INSERT INTO ingrediente_receta (receta_id, ingrediente_id, cantidad, medida) VALUES
((SELECT id FROM recetas WHERE nombre='Estofado de carne'), (SELECT id FROM ingredientes WHERE nombre='Ternera'),            500, 'g'),
((SELECT id FROM recetas WHERE nombre='Estofado de carne'), (SELECT id FROM ingredientes WHERE nombre='Aceite de oliva'),      2,   'cucharada'),
((SELECT id FROM recetas WHERE nombre='Estofado de carne'), (SELECT id FROM ingredientes WHERE nombre='Cebolla'),             1,   'unidad'),
((SELECT id FROM recetas WHERE nombre='Estofado de carne'), (SELECT id FROM ingredientes WHERE nombre='Ajo'),                2,   'diente'),
((SELECT id FROM recetas WHERE nombre='Estofado de carne'), (SELECT id FROM ingredientes WHERE nombre='Zanahoria'),          2,   'unidad'),
((SELECT id FROM recetas WHERE nombre='Estofado de carne'), (SELECT id FROM ingredientes WHERE nombre='Apio'),               1,   'tallo'),
((SELECT id FROM recetas WHERE nombre='Estofado de carne'), (SELECT id FROM ingredientes WHERE nombre='Vino tinto'),         200, 'ml'),
((SELECT id FROM recetas WHERE nombre='Estofado de carne'), (SELECT id FROM ingredientes WHERE nombre='Laurel'),             2,   'hoja'),
((SELECT id FROM recetas WHERE nombre='Estofado de carne'), (SELECT id FROM ingredientes WHERE nombre='Especias provenzales'),1,   'cucharadita'),
((SELECT id FROM recetas WHERE nombre='Estofado de carne'), (SELECT id FROM ingredientes WHERE nombre='Caldo de carne'),      500, 'ml');


/* ───────── 30. PISTO MANCHEGO – Ingredientes ───────── */
INSERT INTO ingrediente_receta (receta_id, ingrediente_id, cantidad, medida) VALUES
((SELECT id FROM recetas WHERE nombre='Pisto Manchego'), (SELECT id FROM ingredientes WHERE nombre='Cebolla'),       1,   'unidad'),
((SELECT id FROM recetas WHERE nombre='Pisto Manchego'), (SELECT id FROM ingredientes WHERE nombre='Ajo'),           2,   'diente'),
((SELECT id FROM recetas WHERE nombre='Pisto Manchego'), (SELECT id FROM ingredientes WHERE nombre='Aceite de oliva'),3,   'cucharada'),
((SELECT id FROM recetas WHERE nombre='Pisto Manchego'), (SELECT id FROM ingredientes WHERE nombre='Pimiento verde'), 1,   'unidad'),
((SELECT id FROM recetas WHERE nombre='Pisto Manchego'), (SELECT id FROM ingredientes WHERE nombre='Pimiento rojo'),  1,   'unidad'),
((SELECT id FROM recetas WHERE nombre='Pisto Manchego'), (SELECT id FROM ingredientes WHERE nombre='Calabacín'),      1,   'unidad'),
((SELECT id FROM recetas WHERE nombre='Pisto Manchego'), (SELECT id FROM ingredientes WHERE nombre='Berenjena'),      1,   'unidad'),
((SELECT id FROM recetas WHERE nombre='Pisto Manchego'), (SELECT id FROM ingredientes WHERE nombre='Tomate triturado'),400, 'g'),
((SELECT id FROM recetas WHERE nombre='Pisto Manchego'), (SELECT id FROM ingredientes WHERE nombre='Perejil'),        10,  'g'),
((SELECT id FROM recetas WHERE nombre='Pisto Manchego'), (SELECT id FROM ingredientes WHERE nombre='Albahaca'),       10,  'g'),
((SELECT id FROM recetas WHERE nombre='Pisto Manchego'), (SELECT id FROM ingredientes WHERE nombre='huevo'),       1,  'unidad (opcional)')
;

/* ───────── 31. FABADA ASTURIANA – Ingredientes ───────── */
INSERT INTO ingrediente_receta (receta_id, ingrediente_id, cantidad, medida) VALUES
((SELECT id FROM recetas WHERE nombre='Fabada Asturiana'), (SELECT id FROM ingredientes WHERE nombre='Habas'),       300, 'g'),
((SELECT id FROM recetas WHERE nombre='Fabada Asturiana'), (SELECT id FROM ingredientes WHERE nombre='Panceta'),     100, 'g'),
((SELECT id FROM recetas WHERE nombre='Fabada Asturiana'), (SELECT id FROM ingredientes WHERE nombre='Chorizo'),      2, 'unidad'),
((SELECT id FROM recetas WHERE nombre='Fabada Asturiana'), (SELECT id FROM ingredientes WHERE nombre='Morcilla'),     2, 'unidad'),
((SELECT id FROM recetas WHERE nombre='Fabada Asturiana'), (SELECT id FROM ingredientes WHERE nombre='Pimentón dulce'),     1, 'cucharada'),
((SELECT id FROM recetas WHERE nombre='Fabada Asturiana'), (SELECT id FROM ingredientes WHERE nombre='Laurel'),       2, 'hoja');


/* ───────── 32. POTE ASTURIANO – Ingredientes ───────── */
INSERT INTO ingrediente_receta (receta_id, ingrediente_id, cantidad, medida) VALUES
((SELECT id FROM recetas WHERE nombre='Pote Asturiano'), (SELECT id FROM ingredientes WHERE nombre='Berzas'),         200, 'g'),
((SELECT id FROM recetas WHERE nombre='Pote Asturiano'), (SELECT id FROM ingredientes WHERE nombre='Nabo'),         150, 'g'),
((SELECT id FROM recetas WHERE nombre='Pote Asturiano'), (SELECT id FROM ingredientes WHERE nombre='Patatas'),        200, 'g'),
((SELECT id FROM recetas WHERE nombre='Pote Asturiano'), (SELECT id FROM ingredientes WHERE nombre='Chorizo'),       1,   'unidad'),
((SELECT id FROM recetas WHERE nombre='Pote Asturiano'), (SELECT id FROM ingredientes WHERE nombre='Morcilla'),      1,   'unidad'),
((SELECT id FROM recetas WHERE nombre='Pote Asturiano'), (SELECT id FROM ingredientes WHERE nombre='Tocino'),       100, 'g');







-- INSERT favoritos
INSERT INTO favoritos (user_id, receta_id) VALUES
(1, 1), (1, 5), (1, 10),
(2, 2), (2, 6),
(3, 3), (3, 7),
(4, 4), (4, 8),
(5, 9);


-- INSERT food_restrictions
INSERT INTO food_restrictions (nombre, descripcion, imagen) VALUES
  ('Huevo',   'Sin huevo de origen animal','huevo'),
  ('Vegano',        'Sin ningún producto de origen animal', 'vegano'),
  ('Gluten',        'Libre de gluten (trigo, cebada, centeno, avena)','gluten'),
  ('Lactosa',       'Sin lactosa ni derivados lácteos', 'lactosa'),
  ('Frutos secos',  'Sin frutos secos como nueces, almendras, avellanas, pistachos','frutos-secos'),
  ('Marisco',       'Sin crustáceos ni moluscos; tampoco calamares ni pulpo', 'marisco'),
  ('Pescado',       'Sin pescado', 'pescado'),
  ('Soja',          'Sin ningún producto que contenga soja ni derivados', 'soja'),
  ('Sésamo',        'Sin semillas de sésamo ni derivados', 'sesamo');

  -- INSERT en food_restriction_receta (receta_id, restriction_id)
INSERT INTO food_restriction_receta (receta_id, restriction_id) VALUES
    ((SELECT id FROM recetas WHERE nombre='Albóndigas de garbanzos y quinoa'), 2),
    ((SELECT id FROM recetas WHERE nombre='Rollitos de calabacín rellenos'), 2),
    ((SELECT id FROM recetas WHERE nombre='Ensalada de calabacín con salsa de cacahuete'), 5),
    ((SELECT id FROM recetas WHERE nombre='Ensalada de calabacín con salsa de cacahuete'), 2),
    ((SELECT id FROM recetas WHERE nombre='Batido proteico de chocolate y plátano'), 5),
    ((SELECT id FROM recetas WHERE nombre='Batido proteico de chocolate y plátano'), 2),
    ((SELECT id FROM recetas WHERE nombre='Barritas energéticas de avena y bayas de Goji'), 3),
    ((SELECT id FROM recetas WHERE nombre='Barritas energéticas de avena y bayas de Goji'), 2),
    ((SELECT id FROM recetas WHERE nombre='Lasaña de berenjena'), 8),
    ((SELECT id FROM recetas WHERE nombre='Lasaña de berenjena'), 2),
    ((SELECT id FROM recetas WHERE nombre='Galletas de almendra y chocolate'), 5),
    ((SELECT id FROM recetas WHERE nombre='Galletas de almendra y chocolate'), 2),
    ((SELECT id FROM recetas WHERE nombre='Ensalada tibia de calabaza y hummus'), 2),
    ((SELECT id FROM recetas WHERE nombre='Crema de lentejas y zanahoria'), 2),
    ((SELECT id FROM recetas WHERE nombre='Calabacines rellenos de garbanzos'), 2),
    ((SELECT id FROM recetas WHERE nombre = 'Albóndigas en salsa'),1),
    ((SELECT id FROM recetas WHERE nombre = 'Beef Stroganoff'), 4),
    ((SELECT id FROM recetas WHERE nombre = 'Camarones al Ajillo'), 6),
    ((SELECT id FROM recetas WHERE nombre = 'Camembert al Horno'), 4),
    ((SELECT id FROM recetas WHERE nombre = 'Fish and Chips'), 3),
    ((SELECT id FROM recetas WHERE nombre = 'Fish and Chips'), 7),
    ((SELECT id FROM recetas WHERE nombre = 'Fish and Chips'), 1),
    ((SELECT id FROM recetas WHERE nombre = 'Risotto de Marisco'), 6),
    ((SELECT id FROM recetas WHERE nombre = 'Risotto de Marisco'), 4),
    ((SELECT id FROM recetas WHERE nombre = 'Risotto de Marisco'), 7),
    ((SELECT id FROM recetas WHERE nombre = 'Salmón a la Parrilla'), 7),
    ((SELECT id FROM recetas WHERE nombre = 'Spaghetti Carbonara'), 4),
    ((SELECT id FROM recetas WHERE nombre = 'Spaghetti Carbonara'), 1),
    ((SELECT id FROM recetas WHERE nombre = 'Tacos de Carnitas'), 3),
    ((SELECT id FROM recetas WHERE nombre = 'Gazpacho Andaluz'), 2),
    ((SELECT id FROM recetas WHERE nombre = 'Tortilla de Patatas'), 1),
    ((SELECT id FROM recetas WHERE nombre = 'Croquetas de Jamón'), 3),
    ((SELECT id FROM recetas WHERE nombre = 'Croquetas de Jamón'), 1),
    ((SELECT id FROM recetas WHERE nombre = 'Croquetas de Jamón'), 4),
    ((SELECT id FROM recetas WHERE nombre='Shakshuka con espinacas y queso feta'), 1),
    ((SELECT id FROM recetas WHERE nombre='Shakshuka con espinacas y queso feta'), 4),
    ((SELECT id FROM recetas WHERE nombre='Japchae de fideos'), 8),
    ((SELECT id FROM recetas WHERE nombre='Japchae de fideos'), 9),
    ((SELECT id FROM recetas WHERE nombre='Pisto manchego'), 2);



 
  
  
 






