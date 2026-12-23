// Datos de los planes: aquí se cambian precios y coberturas
const O="Odontología",M="Maternidad",C="Chequeo preventivo",I="Cobertura internacional",ONCO="Solo cáncer";

// nombre, precio al día, filtros, cobertura máxima, red de clínicas, PDF
const P=[
["Esencial",5.82,[O,M,C],"S/ 1,000,000 al año","Hasta la red 3","esencial"],
["Esencial Plus",6.81,[O,M,C],"S/ 2,000,000 al año","Hasta la red 3","esencial-plus"],
["Multisalud Base",9.82,[O,M,C],"S/ 2,000,000 al año","Hasta la red 5","multisalud-base"],
["Red Preferente",10.60,[O,M,C],"S/ 3,200,000 al año","Hasta la red 4","red-preferente"],
["Multisalud",11.99,[O,M,C],"S/ 5,000,000 al año","Hasta la red 8","multisalud"],
["Medicvida Nacional",14.86,[M,C],"S/ 9,600,000 al año","Hasta la red 8","medicvida-nacional"],
["Oncológico Nacional",38.50,[C,ONCO],"S/ 3,000,000 al año","30+ clínicas y centros oncológicos","oncologico-nacional"],
["Oncológico Internacional",85.50,[C,I,ONCO],"S/ 1,125,000 al año","30+ clínicas y centros oncológicos","oncologico-internacional"]];

// Filas 3 a 17 del comparador, en este orden
const CAMPOS=["Atención ambulatoria","Atención hospitalaria","Renta hospitalaria","Emergencia accidental","Chequeo preventivo anual","Médicos a domicilio","Dr. Online","Programa de maternidad","Tratamiento oncológico","Indemnización por cáncer","Gastos de sepelio","Asistencia al viajero (Assist Card)","Reembolso","Atención médica internacional","Atención en red preferencial"];
const NA="No aplica",T="Al 100%",AL="Al 100% en Aliada";
const DOM="Lima: S/55 (medicina general, interna y pediatría)<br>Provincia: S/40 (medicina general)";
const ESP=s=>DOM+"<br>Lima: S/"+s+" (cardiología, geriatría, dermatología, gastroenterología)<br>Provincia: cardiología, dermatología, endocrinología, medicina interna y neumología";
const DETALLE={
"Esencial":["Desde S/35","Hasta 80%","S/300 por día de hospitalización",T,T,"S/50 al 100%","S/20","S/4,000 pago por parto",NA,"Hasta S/50,000","Indemnización S/5,000",NA,NA,NA,NA],
"Esencial Plus":["Desde S/35","Hasta 90%","S/100 por día de hospitalización",T,T,"S/40 al 100%",T,"Hasta S/4,500","Al 90%",NA,"Indemnización S/6,500",NA,NA,NA,NA],
"Multisalud Base":["Desde S/30","Hasta 90%",NA,T,T,"Medicina general<br>Lima: S/40 al 100%<br>Provincia: S/50 al 100%",T,"Hasta S/5,500","Al 90%",NA,"Aplica",NA,NA,NA,NA],
"Red Preferente":["Desde S/50","Hasta 85%",NA,T,T,DOM,"S/20","Hasta S/4,000",AL,NA,"Aplica",NA,NA,NA,NA],
"Multisalud":["Desde S/45","Hasta 95%",NA,T,T,ESP(90),"S/20","Hasta S/8,000",AL,NA,"Aplica","Hasta US$15,000 en países no Schengen<br>Hasta US$30,000 en países Schengen",NA,NA,NA],
"Medicvida Nacional":["Desde S/40","Hasta 95%",NA,T,T,ESP(80),"S/20","Hasta S/13,000",AL,NA,"Aplica","Hasta US$50,000 en países no Schengen<br>Hasta € 30,000 en países Schengen","Aplica",NA,"Red preferencial en Chile"],
"Oncológico Nacional":[
  "Al 100% al crédito",
  "Al 100% al crédito<br>Al 70% al reembolso",
  NA,
  NA,
  NA,
  NA,
  NA,
  NA,
  "Cirugía oncológica<br>Quimioterapia<br>Radioterapia<br>Terapia biológica",
  NA,
  NA,
  NA,
  NA,
  NA,
  NA
],

"Oncológico Internacional":[
  "Nacional: Al 100% al crédito y al 70% al reembolso<br><br>En el extranjero: Copago por consulta US$ 200<br>Cubierto al 70% al crédito y reembolso",
  "Nacional: Al 100% al crédito y al 70% al reembolso<br><br>En el extranjero: Copago US$ 2,500<br>Cubierto al 80% hasta US$ 50,000; exceso al 100% al crédito<br>Copago US$ 2,500 cubierto al 70% por reembolso",
  NA,
  NA,
  NA,
  NA,
  NA,
  NA,
  "Cirugía oncológica<br>Quimioterapia<br>Radioterapia<br>Terapia biológica",
  NA,
  NA,
  NA,
  NA,
  NA,
  NA
]};