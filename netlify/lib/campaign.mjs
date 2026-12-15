// Original campaign material. This module is bundled into the server function, not the published site.
const E=(id,name,x,y,hp,ac,attack,damage,speed,note,hidden=true)=>({id,name,x,y,hp,maxHp:hp,ac,attack,damage,speed,note,hidden,kind:'enemy'});
const N=(id,name,x,y,note,hidden=false)=>({id,name,x,y,kind:'npc',note,hidden});
const scenes=[
{title:'La posada del Ciervo Dorado',w:18,h:13,theme:'inn',start:[9,11],xp:25,
intro:'Amanece en Valdoria. Después de un largo viaje y una noche de descanso, bajas a la planta baja. Huele a pan caliente y leña. La posadera te saluda: «Buenos días, viajera. ¿Has conseguido descansar?»',
guide:'Deja que responda. Puede pagar la habitación (5 pp individual), desayunar, conversar, investigar o salir. Después de conversar, pulsa el evento Llegada de los aventureros. No obligues a recoger el mapa.',
choices:['Hablar con Martha','Pagar y desayunar','Examinar al aventurero','Preguntar por el mapa','Ir al gremio','Salir al bosque'],
checks:'Medicina CD 10: no hay heridas graves. Arcanos CD 12: energía necromántica. Escuchar de cerca: oye «Perdóname… Elyndra» sin tirada. Si ignora el mapa, el gremio le da un aviso.',
features:[[2,2,'Mostrador'],[13,2,'Chimenea'],[9,12,'Salida al pueblo']],
tokens:[N('martha','Martha Roble',3,2,'Dueña amable, conoce rumores.'),N('dorian','Dorian',9,10,'Cuenta que hallaron un pasadizo y un tesoro. Deja caer el mapa.',true),N('bram','Bram',8,10,'No volverá por ninguna cantidad de oro.',true),N('edric','Edric',10,10,'En trance, mirada perdida, susurra el nombre de Elyndra.',true),N('leon','Leon',11,10,'Informará al gremio.',true)],
events:[['Llegada de los aventureros','La puerta se abre violentamente. Tres viajeros sostienen a un compañero de mirada perdida. Dicen haber encontrado un pasadizo, un tesoro enorme y una niebla verde. Apenas recuerdan cómo escaparon.','dorian,bram,edric,leon'],['El mapa caído','Al retirarse el grupo, queda un mapa dibujado a mano junto a la puerta. Señala una mazmorra de entrenamiento, a una hora del pueblo.','']]},
{title:'Bosque de los susurros',w:22,h:16,theme:'forest',start:[10,14],xp:50,fog:true,
intro:'El camino se interna entre árboles centenarios. El bosque parece tranquilo, aunque se rumorea que hay bandidos. Algunas raíces tienen un extraño brillo verdoso.',
guide:'El brote está oculto entre arbustos. Deja que se acerque o que observe. Percepción pasiva 12 permite advertir el movimiento cuando esté a 4 casillas; puedes revelarlo manualmente. Si evita la criatura, concede igual XP.',
choices:['Seguir el sendero','Buscar huellas','Esconderme','Examinar el brillo verde','Disparar si veo una amenaza','Retirarme'],
checks:'Percepción CD 10 / Supervivencia CD 11 para descubrir huellas. Sigilo CD 11 para evitar al brote. Una piedra verde queda tras superar el encuentro.',
features:[[10,0,'Camino a la torre'],[10,15,'Camino al pueblo'],[13,5,'Raíces verdes']],
tokens:[E('brote','Brote corrompido',13,5,5,11,3,'1d4+1 cortante',20,'Se acerca y ataca una vez. Iniciativa +1. Evitable; no persigue fuera del bosque.')],
events:[['Piedra verde','Encuentras una piedrecilla impregnada de energía verde. Parece provenir de las ruinas.','']]},
{title:'La torre de los bandidos',w:20,h:16,theme:'camp',start:[9,14],xp:50,fog:true,
intro:'Entre los árboles aparece una vieja torre de vigilancia. Hay cajas, una fogata y un hombre armado. «¡Alto! Este camino tiene dueño. Paga una moneda de oro».',
guide:'Rulf es el único vigía presente. No es obligatorio pelear: puede pagar 1 po, negociar, intimidar o rodearlo. Revela al vigía si sale de su cobertura. A 3 PG o menos intenta rendirse. Entrega la orden de misión aunque negocie con éxito.',
choices:['Negociar','Pagar 1 po','Rodear la torre','Preguntar por la mazmorra','Atacar','Aceptar una rendición'],
checks:'Persuasión CD 10, Intimidación CD 12 o Sigilo CD 11. Rulf ofrece una orden antigua con un sello noble. Botín opcional: 1d6 pp y una tirada de cofre.',
features:[[10,2,'Torre'],[13,8,'Fogata'],[5,6,'Cajas'],[19,8,'Sendero a la mazmorra']],
tokens:[E('rulf','Rulf, vigía',10,7,8,12,3,'1d4+1 cortante',30,'Iniciativa +1. Rinde o huye a 3 PG. Puede hablar antes y durante el combate.',false)],
events:[['Orden de misión','Rulf te entrega un pergamino con el sello de una familia noble. La orden manda a un joven mago a buscar una reliquia en estas ruinas.','']]},
{title:'Entrada de los iniciados',w:18,h:14,theme:'stone',start:[8,12],xp:0,fog:true,
intro:'Un arco de piedra cubierto de musgo conduce a una mazmorra de entrenamiento del gremio. El letrero prohíbe entrar en zonas clausuradas. La cerradura está rota desde dentro.',
guide:'No hay enemigos. Explica que la exploración no requiere iniciativa. Los primeros pasillos eran seguros. Puede inspeccionar paredes, escuchar o seguir adelante.',
choices:['Leer el cartel','Examinar la cerradura','Escuchar','Avanzar hacia la sala de entrenamiento'],
checks:'Investigación CD 10: la cerradura se rompió desde dentro. No bloquees el avance por un fallo.',
features:[[8,2,'Paso a entrenamiento'],[8,13,'Salida'],[3,9,'Cartel del gremio']],
tokens:[],events:[]},
{title:'Sala de entrenamiento',w:20,h:15,theme:'stone',start:[9,13],xp:50,fog:true,
intro:'Viejos muñecos de práctica y armas oxidadas ocupan la sala. Algo se mueve detrás de una pila de cajas.',
guide:'Revela al esqueleto cuando lo ve o si se aproxima. Recuerda que el daño contundente del bastón se duplica contra este enemigo; no obligues a cambiar arma. Puede esquivarlo o encerrarlo.',
choices:['Observar las cajas','Preparar el arco','Usar mi bastón','Esconderme','Correr al otro lado','Retirarme'],
checks:'Percepción CD 10: oye huesos. Sigilo CD 11 para eludirlo. El esqueleto tiene vulnerabilidad contundente.',
features:[[9,0,'Salida al almacén'],[4,4,'Muñecos'],[15,5,'Cajas']],
tokens:[E('skeleton','Esqueleto debilitado',15,6,9,12,3,'1d6 cortante',25,'Iniciativa +1. Vulnerable al daño contundente: duplica el daño después de modificadores.')],
events:[]},
{title:'Almacén del gremio',w:16,h:12,theme:'storage',start:[7,10],xp:0,fog:true,
intro:'Cajas, barriles y estanterías llenan un almacén. Hay un cofre sin cerrar y una pequeña zona libre para sentarse.',
guide:'Sin enemigos. Entrega una poción de curación, 5 flechas y 1 antorcha al abrir el cofre usando el botón de botín fijo. Puede descansar aquí una hora si asegura el lugar. Permite una tirada de botín aleatorio adicional.',
choices:['Abrir el cofre','Revisar las cajas','Descansar una hora','Ordenar mi equipo','Seguir al archivo'],
checks:'No requiere tirada para abrir el cofre. Descanso corto: puede gastar 1d10+2 PG por dado disponible. La poción se bebe como acción adicional en combate.',
features:[[12,3,'Cofre'],[3,4,'Provisiones'],[7,0,'Salida al archivo']],
tokens:[],events:[['Cofre abierto','Dentro del cofre hay una poción de curación, cinco flechas y una antorcha.','']]},
{title:'Archivo de la familia noble',w:18,h:14,theme:'archive',start:[8,12],xp:40,fog:true,
intro:'Estanterías polvorientas y retratos antiguos rodean una mesa. Un libro lleva por título «Crónicas de la Casa Valtheris».',
guide:'Lee el retrato cuando ella lo examina. El libro revela que Elyndra, hija de un noble, amaba a un mago sin título. Su padre se oponía. El parecido con Andromeda no confirma parentesco ni reencarnación.',
choices:['Leer las crónicas','Examinar el retrato','Buscar cartas','Comparar el sello','Continuar al santuario'],
checks:'La pista esencial es automática si examina el retrato o el libro. Investigación CD 10 revela el vínculo con el sello.',
features:[[8,4,'Retrato'],[8,6,'Mesa de crónicas'],[8,0,'Paso al santuario']],
tokens:[],events:[['El retrato','Retiras el polvo del cuadro. El rostro de una joven elfa te resulta inquietantemente familiar. Su nombre era Elyndra, y se enamoró de un mago sin fortuna ni título.','']]},
{title:'Santuario de los lirios',w:18,h:14,theme:'shrine',start:[8,12],xp:85,fog:true,
intro:'Un pequeño santuario resiste la niebla. Sobre un altar descansan lirios blancos secos y una carta antigua.',
guide:'La carta desencadena una visión de Valerian despidiéndose de Elyndra. La entrada secreta está detrás del altar; al examinarla se puede abrir. Concede 35 XP por carta y 50 por acceso (85 juntos). Si completó las escenas previas alcanza 300 XP. Ofrece nivel 2 antes de la cripta y un descanso si lo desea.',
choices:['Leer la carta','Tocar el altar','Buscar el pasadizo','Descansar','Abrir la puerta de piedra'],
checks:'Investigación CD 10 abre el acceso más rápido; el fallo solo retrasa. Si omitió XP, puedes conceder experiencia de exploración o usar hito narrativo (regla de mesa) para llegar a nivel 2.',
features:[[8,4,'Altar con lirios'],[8,0,'Puerta de piedra']],
tokens:[],events:[['Carta de Valerian','Mi amada Elyndra: tu padre me ha concedido la oportunidad de demostrar que soy digno de estar a tu lado. Partiré al amanecer. Espérame donde florecen los lirios blancos. Tuyo, incluso cuando las estrellas se apaguen. —Valerian.',''],['La puerta secreta','«Ni la riqueza ni el poder perduran cuando el corazón ha olvidado por qué late». Una sección del muro se abre y deja ver una escalera.','']]},
{title:'La cripta olvidada',w:22,h:18,theme:'crypt',start:[10,16],xp:100,fog:true,
intro:'Columnas rotas y montones de monedas rodean un trono. Un hombre de aspecto marchito sostiene un medallón. Una voz apenas audible pregunta: «¿Has regresado…?»',
guide:'Valerian es un liche personalizado, no un liche CR 21 oficial. No empieza a luchar salvo provocación. Si ella se comunica o presenta la carta, dale ocasión de resolverlo sin combate. Revela al liche cuando vea el trono. 16 PG si sigue nivel 1; 22 nivel 2. Una acción por turno. Niebla una vez: marca zona 3×3 y resuelve en su siguiente turno: salvación CON CD 10, 2d4 necrótico, mitad si éxito. Puede abandonar la cripta. No fuerces romance con Andromeda.',
choices:['Hablar con la figura','Mostrar la carta','Examinar el medallón','Investigar el tesoro','Atacar','Retirarme','Intentar romper la maldición'],
checks:'No necesitas Persuasión si aporta las pistas y actúa con empatía. Medallón: visión automática de la emboscada contratada por el padre. Si toma el oro, la figura puede despertar hostil.',
features:[[10,2,'Trono'],[15,5,'Altar del medallón'],[2,3,'Tesoros'],[19,3,'Tesoros'],[10,17,'Escalera de salida']],
tokens:[E('lich','Valerian, el olvidado',10,3,22,13,3,'1d6+1 necrótico / 1d4+1 fuerza',20,'Iniciativa +1. Toque a 5 pies; proyectil a 60 pies. Una niebla anunciada por combate. Sin acciones legendarias. Puede dejar de combatir.',true)],
events:[['El medallón','Al tocarlo ves a un joven mago bajo la lluvia. Los mercenarios se alejan: «El señor de Valtheris pagará bien por esto». Valerian susurra: «Elyndra… te prometí que regresaría».',''],['Un alma liberada','Sus ojos pierden el brillo verde. «Ella nunca supo que intenté regresar». Por primera vez en siglos, el rostro del mago recupera su serenidad y la niebla se desvanece.',''],['Una promesa cumplida','Una figura élfica aparece entre lirios blancos. «Pero finalmente has regresado». Ambos desaparecen en un destello. En el suelo queda el medallón, libre de corrupción.',''],['La última batalla','El cuerpo cae y se convierte en cenizas. Su mano se extiende hacia el medallón. La niebla se dispersa, aunque algo parece seguir sin resolver.',''],['El precio de la codicia','El tesoro se desdibuja. El aire se enfría y los ojos del mago se encienden. Todavía puedes cambiar de opinión.','lich']]},
];
function makeMap(s){
 const {w,h,theme}=s, a=Array.from({length:h},()=>Array(w).fill(theme==='forest'||theme==='camp'?'grass':theme==='inn'?'wood':'floor'));
 const tile=(x,y,v)=>{if(x>=0&&y>=0&&x<w&&y<h)a[y][x]=v};
 const rect=(x,y,ww,hh,v)=>{for(let j=y;j<y+hh;j++)for(let i=x;i<x+ww;i++)tile(i,j,v)};
 const border=()=>{rect(0,0,w,1,'wall');rect(0,h-1,w,1,'wall');rect(0,0,1,h,'wall');rect(w-1,0,1,h,'wall');tile(Math.floor((w-1)/2),0,'door');tile(Math.floor((w-1)/2),h-1,'door')};
 if(theme==='forest'||theme==='camp'){
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){let k=(x*31+y*53+x*y*7)%23;if(k<3)tile(x,y,'tree');else if(k<7)tile(x,y,'bush');else if(k===8)tile(x,y,'rock');}
  for(let y=0;y<h;y++){let mid=theme==='forest'?10+Math.round(Math.sin(y/3)*2):9;rect(mid-1,y,3,1,'path')}
  if(theme==='forest'){rect(12,4,3,3,'bush');tile(13,5,'bush');rect(9,13,3,3,'path');}
  else{rect(6,1,8,6,'floor');rect(6,1,8,1,'wall');rect(6,1,1,6,'wall');rect(13,1,1,6,'wall');rect(6,6,3,1,'wall');rect(11,6,3,1,'wall');rect(9,6,2,1,'door');rect(7,7,8,4,'path');tile(13,8,'fire');tile(5,6,'crate');tile(5,7,'crate');rect(14,8,6,1,'path');rect(8,13,3,3,'path')}
 }else{
  border();
  if(theme==='inn'){rect(1,1,5,1,'counter');rect(1,3,4,1,'counter');tile(13,2,'fire');for(const [x,y] of [[5,5],[12,5],[5,9],[12,9]])rect(x,y,2,1,'table');tile(15,7,'crate');tile(9,12,'door');tile(8,12,'wood')}
  if(theme==='stone'&&s.title.startsWith('Entrada')){rect(2,4,2,1,'pillar');rect(14,4,2,1,'pillar');tile(3,9,'table');tile(8,2,'door');rect(5,7,2,2,'rubble');rect(12,8,2,1,'rubble')}
  if(theme==='stone'&&s.title.startsWith('Sala')){for(const [x,y] of [[4,4],[4,7],[7,4],[15,5],[16,5],[16,6]])tile(x,y,x<8?'dummy':'crate');tile(14,8,'pillar');tile(5,10,'pillar');rect(9,6,2,2,'rubble')}
  if(theme==='storage'){for(let y=2;y<9;y+=2){rect(2,y,3,1,'shelf');rect(10,y,3,1,'crate')}tile(12,3,'chest');tile(7,0,'door')}
  if(theme==='archive'){for(let y=2;y<10;y+=2){rect(2,y,4,1,'shelf');rect(12,y,4,1,'shelf')}rect(7,6,3,1,'table');tile(8,4,'portrait')}
  if(theme==='shrine'){rect(7,3,3,2,'altar');tile(8,0,'door');for(const [x,y] of [[4,4],[13,4],[4,9],[13,9]])tile(x,y,'pillar');rect(5,5,1,3,'flower');rect(12,5,1,3,'flower')}
  if(theme==='crypt'){rect(9,1,3,1,'throne');rect(1,2,3,2,'gold');rect(18,2,3,2,'gold');rect(14,5,2,1,'altar');for(const [x,y] of [[4,4],[17,4],[4,9],[17,9],[4,13],[17,13]])rect(x,y,2,2,'pillar');rect(7,7,2,2,'rubble');rect(12,10,2,2,'rubble')}
 }
 for(const t of s.tokens)if(!['bush','grass','path','wood','floor'].includes(a[t.y][t.x]))tile(t.x,t.y,theme==='forest'||theme==='camp'?'grass':theme==='inn'?'wood':'floor');
 tile(s.start[0],s.start[1],theme==='forest'||theme==='camp'?'path':theme==='inn'?'wood':'floor');
 return a;
}
export const SCENES=scenes.map((s,i)=>({...s,id:i,map:makeMap(s)}));
export const CLUES=[['orden','Orden de misión','El padre de Elyndra envió a Valerian a las ruinas.'],['retrato','Retrato de Elyndra','Una joven elfa de rostro familiar amaba a un mago sin título.'],['carta','Última carta','Valerian prometió regresar junto a los lirios blancos.'],['medallon','Medallón','La visión revela la emboscada contratada por el padre.']];
export const MENU=[['Habitación compartida',10],['Habitación individual',50],['Habitación confortable',80],['Pan con mantequilla',3],['Avena con miel',4],['Huevos, pan y queso',8],['Desayuno del aventurero',10],['Sopa de verduras',5],['Estofado de carne',10],['Pollo con patatas',20],['Agua',0],['Infusión',2],['Cerveza',4]];
export const SPELLS=[['Druidcraft','Acción · 30 pies · V,S · instantáneo','Truco ilimitado: predice el clima, hace florecer una planta, crea un efecto sensorial pequeño o enciende/apaga una llama pequeña. No causa daño.'],["Hunter's Mark",'Acción adicional · 90 pies · V · concentración hasta 1 hora','Marca a una criatura visible. Al acertarle con un ataque, +1d6 de fuerza. Ventaja para encontrarla. Si cae a 0 PG, puedes mover la marca con acción adicional. Dos usos gratuitos por descanso largo; luego gasta espacios.'],['Cure Wounds','Acción · toque · V,S · instantáneo','Gasta un espacio de nivel 1; recupera 2d8 PG (SAB +0). No excede PG máximos.'],['Hail of Thorns','Acción adicional inmediatamente tras acertar con arma a distancia · V · instantáneo','Gasta espacio. Objetivo y criaturas a 5 pies hacen salvación DES CD 10: 1d10 perforante o mitad si éxito. No requiere concentración en 2024.']];
export const GUIDE=[
['Moverte','35 pies = 7 casillas. Puedes repartir el movimiento antes y después de la acción. En terreno difícil cada casilla cuesta 2.'],
['Atacar','Una acción. 1d20+4 con arco largo o espada corta; igualar o superar CA. Arco 1d8+2, espada 1d6+2; bastón 1d6+2 o 1d8+2 a dos manos.'],
['Arco largo · Slow','Al hacer daño reduce 10 pies la velocidad del enemigo hasta el inicio de tu siguiente turno; no se acumula consigo misma. Alcance normal 150 pies, máximo 600 con desventaja.'],
['Espada corta · Vex','Si aciertas y haces daño, ventaja en el próximo ataque a ese objetivo antes del final de tu siguiente turno.'],
['Correr','Acción: añade 35 pies de movimiento (14 casillas totales sin terreno difícil).'],
['Retirarse','Acción: tu movimiento no provoca ataques de oportunidad durante el resto del turno.'],
['Esquivar','Acción: ataques que puedas ver tienen desventaja contra ti; ventaja en salvaciones DES hasta tu siguiente turno.'],
['Esconderse','Acción: Sigilo CD 15 si estás muy oculto o tras cobertura de tres cuartos/total y fuera de la visión enemiga. El DM decide condiciones.'],
['Buscar / estudiar / influir','Acciones para investigar, recordar o conversar cuando hay presión. Fuera de combate, describe libremente lo que haces.'],
['Reacción','Una entre tus turnos; se recupera al empezar tu turno. Ataque de oportunidad si una criatura visible sale de tu alcance voluntariamente.'],
['Sanador','Con equipo de sanador, acción Utilizar: una criatura gasta un dado de golpe y recupera su tirada +2 (competencia); la dote permite repetir 1 en dados de curación correspondientes. Cada uso del kit se gasta. También sirve para estabilizar.'],
['Descansos','Corto: al menos 1 hora; gasta dados de golpe disponibles (1d10+2). Largo: normalmente 8 horas, recupera PG, dados, espacios y marcas gratis. Trance élfico: 4 horas de meditación para completar descanso largo.'],
['Concentración','Solo un conjuro de concentración a la vez. Si recibes daño, salvación CON +2, CD 10 o mitad del daño, lo mayor (máx. 30).'],
['Caer a 0 PG','Inconsciente; al empezar turno, 1d20: 10+ éxito, menos fallo. Tres éxitos estabilizan, tres fallos mueres; 1 natural dos fallos, 20 natural recuperas 1 PG. Acuerda una alternativa narrativa con el DM.']
];
export const LOOT=[['Ordinario',65,['1d6 po','10 flechas','2 raciones y antorcha','Gema de 5 po','Cuerda y odre','1d6 pp']],['Común',25,['Poción de curación','Poción de escalada','Poción de curación']],['Poco común',9,['Poción de curación mayor','Flecha +1','Poción de resistencia necrótica']],['Raro',1,['Poción de curación superior']]];
export const LEVEL2={styles:['Arquería','Defensa','Duelo','Dos armas','Guerrera druídica','Combate a ciegas','Armas arrojadizas','Armas a dos manos','Protección','Intercepción','Sin armas'].filter(x=>!['Protección','Intercepción','Armas a dos manos','Sin armas'].includes(x)),expertise:['Sigilo','Naturaleza','Religión','Perspicacia','Medicina','Percepción'],spells:['Alarm','Animal Friendship','Detect Magic','Detect Poison and Disease','Ensnaring Strike','Entangle','Fog Cloud','Goodberry','Jump','Longstrider','Speak with Animals'],languages:['Élfico','Enano','Gigante','Gnómico','Mediano','Orco','Lengua de señas común'],cantrips:['Druidcraft','Elementalism','Guidance','Mending','Message','Poison Spray','Produce Flame','Resistance','Shillelagh','Spare the Dying','Starry Wisp','Thorn Whip','Thunderclap'].filter(x=>x!=='Druidcraft')};
