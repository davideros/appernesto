

function calcular() {
  var num1 = parseInt(document.getElementById("peso").value);
  var num2 = parseInt(document.getElementById("sca").value);

  var msc1;
  /*LEYENDA Variables
  msc1 = MSC
  sca = escala
  sca1= ml

  */
var msc1 = Math.trunc((((num1*4)+7)/(num1+90))*10)/10;

var hid1 = Math.ceil(msc1*2000);

let truncado =Math.floor(msc1*10)/10;

 var dextrosa = "500 ml";
var polisal = (((50*msc1/1.25)/num2)).toPrecision(2);


 var naCl = Math.trunc((((50*msc1)/3.45)/num2)*10)/10;
 var ca = Math.floor((num1/num2));
 var sca = Math.floor(hid1/num2);
 var sca1 = Math.round(24/num2);
 var sca2 = (24/num2);
 
      var  mg = ca/10;
      var  goteo = Math.floor(hid1/72);
      var  cefa = (((40*num1)*10)/1000);
      var  cefri = ((((100*num1)*10)/1000)/2);
      var  metro = 3*num1;
      var  nose = metro/2;
       var gen = (((3*num1)*2)/80);




document.getElementById("resultado").innerText = "Resultado: " +"\n"+ "MSC= "+ msc1 +"\n"+"Hidratacion 24 ml: " +hid1 +"\n" +"Dextrosa 5%: "+ dextrosa +"\n"+"Polisal: "+ polisal+"\n"+"NaCl: "+naCl+"\n"+"Gluconato de Ca: "+ca+"\n"+"Sulfato de Mg: "+mg+"\n"+"Escala: "+ num2+"  --- "+sca +" "+"ml cada"+" "+sca1+ "\n"+"Goteo: "+goteo+"\n"+"Cefalozina Bbo 1g: "+cefa+"ml (antibio)"+"\n"+"Cefriaxona: "+cefri+" dosis c12h"+"\n"+"Metronidazol: "+metro+" dosis inicial"+"\n"+"MANTENIMIENTO: "+nose+" dosis c8h"+"\n"+"Gentamicina amp 80mg: "+gen+"ml x dia";
  }


