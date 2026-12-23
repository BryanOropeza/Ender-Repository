// Datos de los planes: aquí se cambian precios y coberturas
const O="Odontología",M="Maternidad",C="Chequeo preventivo",I="Cobertura internacional",ONCO="Solo cáncer";
const P=[
["Esencial",5.82,[O],"S/ 1,000,000 al año","Amplia red","esencial/esencial-plus"],
["Esencial Plus",6.81,[O,M],"S/ 2,000,000 al año","Amplia red","esencial/esencial-plus"],
["Multisalud Base",9.82,[O],"S/ 2,000,000 al año","84+ en Lima","multisalud"],
["Red Preferente",10.6,[O,M,C],"Según póliza","120+ en el país","red-preferente"],
["Multisalud",11.99,[O,M,C],"S/ 5,000,000 al año","220+ en el país","multisalud"],
["Medicvida Nacional",14.86,[M,C],"S/ 9,600,000 al año","230+ en el país","medicvida-nacional"],
["Internacional MINT",34.34,[O,M,C,I],"US$ 4,000,000 al año","230+ en el país y 5,000 en el extranjero","mint"],
["Salud Global",10.93,[I],"US$ 4,000,000 al año","230+ en el país y 4,000+ en el extranjero","salud-global"],
["Oncológico Nacional",38.50,[C,ONCO],"S/ 3,000,000 al año","30+ clínicas y centros oncológicos","oncologicos"],
["Oncológico Internacional",85.50,[C,I,ONCO],"US$ 1,125,000 al año","30+ clínicas y centros oncológicos","oncologicos"]];
