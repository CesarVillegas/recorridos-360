function goEscena(escena){
    var scene = document.querySelector("a-scene");
    var sky = document.getElementById('sky_escena');
    var cameraWra = document.querySelector('#cameraWrapper');

    eliminarBotones();
    ocultarMapas();
    // document.getElementById('ficha').style.display = "none";
    document.getElementById('btn_placa').setAttribute('visible',false);


    if (escena == 'sky_escena_1'){
        sky.setAttribute("src",'#img_1');
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro1");
        crearBoton(scene, 'btn_escena_1', "#enter", 'sky_escena_3', -2.5, 1.6, 0.25, 0, 90, 0);
        crearBoton(scene, 'btn_escena1_pano', "#arrow", 'sky_escena_pano1', -2.5, 3.2, 0.25, 0, 90, 0);
        document.getElementById('btn_placa').setAttribute('visible',true);
        document.getElementById('modal_placa').style.display = "block";
    }
    else if (escena == 'sky_escena_3'){
        document.getElementById('titulo').innerHTML = "Entrada Interior";
        sky.setAttribute("src","#img_3"); 
        sky.emit('fadein');
        cameraWra.setAttribute('rotation',{x:0,y:180,z:0});
        crearBoton(scene, 'btn_retorno_escena_1', "#enter", 'sky_escena_1', 0, 1.6, -2, 0, 0, 0);
        crearBoton(scene, 'btn_escena_3', "#arrow", 'sky_escena_4', -1.5, 0.5, 0, 30, 90, 0);
        habilitarmapa("mapa_depto_astro3");
    }
    else if (escena == 'sky_escena_4')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_4";
        sky.setAttribute("src","#img_4"); 
        sky.emit('fadein')
        habilitarmapa("mapa_depto_astro4");
        crearEtiqueta(scene, "tag_coordinacion", "#coordinacion", -1.2, 1.9, 2, 0, 180, 0);
        crearBoton(scene, 'btn_escena_4', "#arrow", 'sky_escena_5', -1.5, 0.5, 0, 30, 90, 0);
        crearBoton(scene, 'btn_oficina_34', "#enter", 'sky_escena_34', -1.2, 1.4, 2, 0, 135, 0);
        crearBoton(scene, 'btn_retorno_escena_3', "#arrow", 'sky_escena_3', 1.4, 0.5, 0, 30, 270, 0);
    }
    else if (escena == 'sky_escena_5')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_5";
        sky.setAttribute("src","#img_5"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro5");
        crearEtiqueta(scene, "tag_coordinacion_5", "#coordinacion", 1.6, 1.7, 1.8, 0, 180, 0);
        crearBoton(scene, 'btn_escena_5', "#arrow", 'sky_escena_6', -1.5, 0.5, 0, 30, 90, 0);
        crearBoton(scene, 'btn_retorno_escena_4', "#arrow", 'sky_escena_4', 1.4, 0.5, 0, 30, 270, 0);
        crearBoton(scene, 'btn_oficina_coordinacion', "#enter", 'sky_escena_34', 1.5, 1.3, 1.65, 0, 180, 0);
    }
    else if (escena == 'sky_escena_6')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_6";
        sky.setAttribute("src","#img_6"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro6");
        crearEtiqueta(scene, "tag_impresora", "#impresora", -0.05, 0.3, 2.4, -75, 180, 5);
        crearBoton(scene, 'btn_escena_6', "#arrow", 'sky_escena_7', -1.5, 0.5, 0.05, 30, 90, 0);
        crearBoton(scene, 'btn_oficina_35', "#enter", 'sky_escena_35', -0.15, 1.6,-2, 0, 0, 0);
        crearBoton(scene, 'btn_retorno_escena_5', "#arrow", 'sky_escena_5', 1.4, 0.5,-0.1, 30, 270, 0);
    }
    else if (escena == 'sky_escena_7')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_7";
        sky.setAttribute("src","#img_7"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro7");
        crearBoton(scene, 'btn_escena_7', "#arrow", 'sky_escena_8', -1.5, 0.5, 0.05, 30, 90, 0);
        crearBoton(scene, 'btn_oficina_36', "#enter", 'sky_escena_36', -1.5, 1.6, -1.5, 0, 45, 0);
        crearBoton(scene, 'btn_retorno_escena_6', "#arrow", 'sky_escena_6', 1.4, 0.5, -0.1, 30, 270, 0);
    }
    else if (escena == 'sky_escena_8')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_8";
        sky.setAttribute("src","#img_8"); 
        sky.emit('fadein');
        crearBoton(scene, 'btn_escena_8', "#arrow", 'sky_escena_9', -1.8, 0.5, 0, 30, 90, 0);
        crearBoton(scene, 'btn_retorno_escena_7', "#arrow", 'sky_escena_7', 1.4, 0.5, 0, 30, 270, 0);
        habilitarmapa("mapa_depto_astro8");
    }
    else if (escena == 'sky_escena_9')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_9";
        sky.setAttribute("src","#img_9"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro9");
        crearBoton(scene, 'btn_escena_9', "#arrow", 'sky_escena_10', -1.4, 0.5, 0.03, 30, 90, 0);
        crearBoton(scene, 'btn_escena_9A', "#arrow", 'sky_escena_14', 0.05, 0.8, 1, 30, 180, 0);
        crearBoton(scene, 'btn_retorno_escena_8', "#arrow", 'sky_escena_8', 2.2, 1.15, -0.1, 45, 270, 0);
    }
    else if (escena == 'sky_escena_10')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_10";
        sky.setAttribute("src","#img_10"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro10");
        crearBoton(scene, 'btn_escena_10', "#arrow", 'sky_escena_11', -1.4, 0.55, 0.1, 30, 90, 0);
        crearBoton(scene, 'btn_oficina_37', "#arrow", 'sky_escena_37',0, 1.6, -2, 0, 0, 0);
        crearBoton(scene, 'btn_retorno_escena_9', "#arrow", 'sky_escena_9', 1.4, 0.45, -0.1, 30, 270, 0);
    }
    else if (escena == 'sky_escena_11')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_11";
        sky.setAttribute("src","#img_11"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro11");
        crearBoton(scene, 'btn_escena_11', "#arrow", 'sky_escena_12', -1.4, 0.55, 0.1, 30, 90, 0);
        crearBoton(scene, 'btn_retorno_escena_10', "#arrow", 'sky_escena_10', 1.4, 0.5, -0.1, 30, 270, 0);
    }
    else if (escena == 'sky_escena_12')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_12";
        sky.setAttribute("src","#img_12"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro12");
        crearBoton(scene, 'btn_escena_12', "#arrow", 'sky_escena_13', -1.45, 0.5, 0.2, 30, 90, 0);
        crearBoton(scene, 'btn_retorno_escena_11', "#arrow", 'sky_escena_11', 1.4, 0.46, -0.2, 30, 270, -1);
    }
    else if (escena == 'sky_escena_13')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_13";
        sky.setAttribute("src","#img_13"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro13");
        crearBoton(scene, 'btn_oficina_38', "#enter", 'sky_escena_38', 0.1, 1.6, -1.6, 0, 0, 0);
        crearBoton(scene, 'btn_retorno_escena_12', "#arrow", 'sky_escena_12', 1.3, 0.46, -0.2, 30, 270, -1);
    }
    else if (escena == 'sky_escena_14')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_14";
        sky.setAttribute("src","#img_14"); 
        sky.emit('fadein');
        // cameraWra.setAttribute('rotation',{x:0,y:90,z:0});
        habilitarmapa("mapa_depto_astro14");
        crearBoton(scene, 'btn_escena_14', "#arrow", 'sky_escena_15', -1.4, 0.6, 0, 30, 90, 1);
        crearBoton(scene, 'btn_oficina_39', "#enter", 'sky_escena_39', 0.1, 1.8, -1.9, 0, 0, 0);
        crearBoton(scene, 'btn_retorno_escena_9a', "#arrow", 'sky_escena_9', 1.7, 0.2, -0.1, 20, 270, 0);
    }
    else if (escena == 'sky_escena_15')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_15";
        sky.setAttribute("src","#img_15"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro15");
        crearBoton(scene, 'btn_escena_15', "#arrow", 'sky_escena_16', -1.4, 0.55, 0.1, 30, 90, 1);
        crearBoton(scene, 'btn_telescopio_33', "#arrow", 'sky_escena_33', -1.05, 0, 2.4, 270, 0, 160);
        crearBoton(scene, 'btn_oficina_40', "#enter", 'sky_escena_40', -1.5, 1.8, -1.5, 0, 0, 0);
        crearBoton(scene, 'btn_retorno_escena_14', "#arrow", 'sky_escena_14', 1.7, 0.3, -0.1, 20, 270, 0);
    }
    else if (escena == 'sky_escena_16')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_16";
        sky.setAttribute("src","#img_16"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro16");
        crearBoton(scene, 'btn_escena_16', "#arrow", 'sky_escena_17', -1.4, 0.6, 0, 30, 90, 0.05);
        crearBoton(scene, 'btn_retorno_escena_15', "#arrow", 'sky_escena_15', 1.7, 0.3, -0.1, 20, 270, 0);
    }
    else if (escena == 'sky_escena_17')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_17";
        sky.setAttribute("src","#img_17"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro17");

        crearBoton(scene, 'btn_escena_17', "#arrow", 'sky_escena_18', -1.4, 0.6, 0.1, 30, 90, 0);
        crearBoton(scene, 'btn_oficina_41', "#enter", 'sky_escena_41', -0.4, 1.8, -1.9, 0, 0, 0);
        crearBoton(scene, 'btn_retorno_escena_16', "#arrow", 'sky_escena_16', 1.7, 0.3, -0.1, 20, 270, 0);
        crearBoton(scene, 'btn_retorno_30', "#arrow", 'sky_escena_30',0.1, 0.2, 1.8, 20, 180, 0);
    }
    else if (escena == 'sky_escena_18')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_18";
        sky.setAttribute("src","#img_18"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro18");
        crearBoton(scene, 'btn_escena_18', "#arrow", 'sky_escena_19',-1.4, 0.6, 0.1, 30, 90, 0);
        crearBoton(scene, 'btn_retorno_escena_17', "#arrow", 'sky_escena_17',1.7, 0.3, -0.1, 20, 270, 0);
    }
    else if (escena == 'sky_escena_19')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_19";
        sky.setAttribute("src","#img_19"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro19");
        crearBoton(scene, 'btn_escena_19', "#arrow", 'sky_escena_20',-1.4, 0.6, 0, 30, 90, -1);
        crearBoton(scene, 'btn_oficina_42', "#enter", 'sky_escena_42',-1.6, 1.8, -1.4, 0, 0, 0);
        crearBoton(scene, 'btn_oficina_43', "#enter", 'sky_escena_43',-0.7, 1.7, 1.3, 0, 180, 0);
        crearBoton(scene, 'btn_retorno_escena_18', "#arrow", 'sky_escena_18',1.7, 0.3, 0, 20, 270, 0);
    }
    else if (escena == 'sky_escena_20')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_20";
        sky.setAttribute("src","#img_20"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro20");
        crearEtiqueta(scene, "tag_bodega", "#bodega", -1.75, 1.8, 1.25, 0, 180, 0);
        crearBoton(scene, 'btn_escena_20', "#arrow", 'sky_escena_21',-1.4, 0.6, 0, 30, 90, 0);
        crearBoton(scene, 'btn_retorno_escena_19', "#arrow", 'sky_escena_19',1.7, 0.3, -0.1, 20, 270, 0);
        // crearBoton(scene, 'btn_oficina_21', "#enter", '#',-1.6, 1.9, 1.3, 0, 180, 0);

    }
    else if (escena == 'sky_escena_21')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_21";
        sky.setAttribute("src","#img_21"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro21");
        crearEtiqueta(scene, "tag_bodega_21", "#bodega",0.2, 1.7, 1.4, 0, 180, 0);
        crearBoton(scene, 'btn_escena_21', "#arrow", 'sky_escena_22',-1.4, 0.45, 0, 30, 90, 0);
        crearBoton(scene, 'btn_retorno_escena_20', "#arrow", 'sky_escena_20',1.7, 0.3, -0.1, 20, 270, 0);
    }
    else if (escena == 'sky_escena_22')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_22";
        sky.setAttribute("src","#img_22"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro22");
        crearBoton(scene, 'btn_escena_22', "#arrow", 'sky_escena_23',-1.4, 0.6, 0, 30, 90, 0);
        crearBoton(scene, 'btn_escena_22a', "#arrow", 'sky_escena_25',-0.02, 0.5, 1.45, 20, 180, 0);
        crearBoton(scene, 'btn_retorno_escena_21', "#arrow", 'sky_escena_21',1.6, 0.2, 0, 20, 270, 0);
    }
    else if (escena == 'sky_escena_23')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_23";
        sky.setAttribute("src","#img_23"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro23");
        crearBoton(scene, 'btn_escena_23', "#arrow", 'sky_escena_24',-1.3, 0.6, 0.1, 30, 90, 0);
        crearBoton(scene, 'btn_retorno_escena_22', "#arrow", 'sky_escena_22',1.7, 0.2, -0.1, 20, 270, 0);
    }
    else if (escena == 'sky_escena_24')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_24";
        sky.setAttribute("src","#img_24"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro24");
        crearBoton(scene, 'btn_retorno_escena_23', "#arrow", 'sky_escena_23',1.4, 0.4, -0.3, 20, 270, -0.1);
    }
    else if (escena == 'sky_escena_25')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_25";
        sky.setAttribute("src","#img_25"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro25");
        crearBoton(scene, 'btn_escena_25', "#arrow", 'sky_escena_26',-1.5, 0.5, 0, 20, 90, 0);
        crearBoton(scene, 'btn_oficina_44', "#enter", 'sky_escena_44',-1.1, 1.6, -0.6, 0, 0, 0);
        crearBoton(scene, 'btn_retorno_escena_22a', "#arrow", 'sky_escena_22',1.8, 0.2, 0, 20, 270, -5);
    }
    else if (escena == 'sky_escena_26')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_26";
        sky.setAttribute("src","#img_26"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro26");
        crearBoton(scene, 'btn_escena_26', "#arrow", 'sky_escena_27',-1.4, 0.5, 0, 20, 90, 0);
        crearBoton(scene, 'btn_retorno_escena_25a', "#arrow", 'sky_escena_25',1.8, 0.2, -0.2, 20, 270, -4);
    }
    else if (escena == 'sky_escena_27')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_27";
        sky.setAttribute("src","#img_27"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro27");
        crearBoton(scene, 'btn_escena_27', "#arrow", 'sky_escena_28',-1.4, 0.5, 0.1, 20, 90, 0);
        crearBoton(scene, 'btn_oficina_45', "#enter", 'sky_escena_45',-1.7, 1.5, -1.2, 0, 25, 0);
        crearBoton(scene, 'btn_oficina_46', "#enter", 'sky_escena_46',-2.7, 1.6, -1, 0, 25, 0);
        crearBoton(scene, 'btn_retorno_escena_26', "#arrow", 'sky_escena_26',1.7, 0.2, -0.05, 20, 270, -5);

    }
    else if (escena == 'sky_escena_28')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_28";
        sky.setAttribute("src","#img_28"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro28");
        crearBoton(scene, 'btn_escena_28', "#arrow", 'sky_escena_29',-1.4, 0.4, 0.5, 20, 90, 10);
        crearBoton(scene, 'btn_retorno_escena_27', "#arrow", 'sky_escena_27',1.6, 0.2, -0.15, 20, 270, -5);
    }
    else if (escena == 'sky_escena_29')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_29";
        sky.setAttribute("src","#img_29"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro29");
        crearBoton(scene, 'btn_escena_29', "#enter", 'sky_escena_49',-2, 1.6, 1.3, 0, 90, 0);
        crearBoton(scene, 'btn_retorno_escena_28', "#arrow", 'sky_escena_28',1.6, 0.2, -0.7, 20, 270, -15);
    }
    else if (escena == 'sky_escena_30')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_30";
        sky.setAttribute("src","#img_30"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro30");
        crearEtiqueta(scene, "tag_salon_30", "#salon", -3, 2.2, -0.1, 0, 90, 0);
        crearBoton(scene, 'btn_escena_30', "#arrow", 'sky_escena_31',-1.6, 0.2, -0.1, 20, 90, 0);
        crearBoton(scene, 'btn_retorno_escena_17a', "#arrow", 'sky_escena_17',1.5, 0.5, 0, 20, 270, 0);
    }
    else if (escena == 'sky_escena_31')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_31";
        sky.setAttribute("src","#img_31"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro31");
        crearEtiqueta(scene, "tag_salon_31", "#salon", -2.2, 2.2, 0.1, 0, 90, 0);
        crearBoton(scene, 'btn_escena_31', "#arrow", 'sky_escena_32',-1.5, 0.2, 0, 20, 90, 0);
        crearBoton(scene, 'btn_oficina_48', "#enter", 'sky_escena_48',-1.4, 1.6, -0.7, 0, 0, 0);
        crearBoton(scene, 'btn_retorno_escena_30', "#arrow", 'sky_escena_30',1.4, 0.4, -0.1, 20, 270, 0);
    }
    else if (escena == 'sky_escena_32')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_32";
        sky.setAttribute("src","#img_32"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro32");
        crearEtiqueta(scene, "tag_salon", "#salon", -1.7, 2.3, 0.1, 0, 90, -1);
        crearBoton(scene, 'btn_oficina_47', "#enter", 'sky_escena_47',-1.8, 1.6, 0.15, 30, 90, 0);
        crearBoton(scene, 'btn_oficina_48a', "#enter", 'sky_escena_48',-0.1, 1.6, -1.4, 0, 0, 0);
        crearBoton(scene, 'btn_retorno_escena_31', "#arrow", 'sky_escena_31',1.3, 0.4, -0.2, 20, 270, 0.1);

    }
    else if (escena == 'sky_escena_33')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_33";
        sky.setAttribute("src","#img_33"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro33");
        crearBoton(scene, 'btn_retorno_33', "#arrow", 'sky_escena_15',-1.3, 0.3, 2.6, 20, 120, 0);
    }
    else if (escena == 'sky_escena_34')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_34";
        sky.setAttribute("src","#img_34"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro34");
        crearBoton(scene, 'btn_retorno_oficina_34', "#enter", 'sky_escena_4',2, 1.4, 0.15, 0, 270, 0);
    }
    else if (escena == 'sky_escena_35')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_35";
        sky.setAttribute("src","#img_35"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro35");
        crearBoton(scene, 'btn_retorno_oficina_35', "#enter", 'sky_escena_6',-2, 1.6, 0, 0, 70, 0);
    }
    else if (escena == 'sky_escena_36')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_36";
        sky.setAttribute("src","#img_36"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro36");
        crearBoton(scene, 'btn_retorno_oficina_36', "#enter", 'sky_escena_7',-2, 1.6, 0.1, 0, 75, 0);
    }
    else if (escena == 'sky_escena_37')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_37";
        sky.setAttribute("src","#img_37"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro37");
        crearBoton(scene, 'btn_retorno_oficina_37', "#enter", 'sky_escena_10',-2, 1.6, 0, 0, 70, 0);
    }
    else if (escena == 'sky_escena_38')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_38";
        sky.setAttribute("src","#img_38"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro38");
        crearBoton(scene, 'btn_retorno_oficina_38', "#enter", 'sky_escena_13',-1.6, 1.6, 0.1, 0, 75, 0);
    }
    else if (escena == 'sky_escena_39')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_39";
        sky.setAttribute("src","#img_39"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro39");
        crearBoton(scene, 'btn_retorno_oficina_39', "#enter", 'sky_escena_14',-2, 1.6, -0.05, 0, 75, 0);
    }
    else if (escena == 'sky_escena_40')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_40";
        sky.setAttribute("src","#img_40"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro40");
        crearBoton(scene, 'btn_retorno_oficina_40', "#enter", 'sky_escena_15',-2, 1.6, -0.55, 0, 75, 0);
    }
    else if (escena == 'sky_escena_41')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_41";
        sky.setAttribute("src","#img_41"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro41");
        crearBoton(scene, 'btn_retorno_oficina_41', "#enter", 'sky_escena_17',-2, 1.6, 0, 0, 75, 0);
    }
    else if (escena == 'sky_escena_42')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_42";
        sky.setAttribute("src","#img_42"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro42");
        crearBoton(scene, 'btn_retorno_oficina_42', "#enter", 'sky_escena_19',-1.7, 1.6, 0.5, 0, 75, 0);
    }
    else if (escena == 'sky_escena_43')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_43";
        sky.setAttribute("src","#img_43"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro43");
        crearBoton(scene, 'btn_retorno_oficina_43', "#enter", 'sky_escena_19',-2, 1.6, 0, 0, 70, 0);
    }
    else if (escena == 'sky_escena_44')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_44";
        sky.setAttribute("src","#img_44"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro44");
        crearBoton(scene, 'btn_retorno_oficina_44', "#enter", 'sky_escena_25',-2, 1.6, 0.2, 0, 70, 0);
    }
    else if (escena == 'sky_escena_45')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_45";
        sky.setAttribute("src","#img_45"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro45");
        crearBoton(scene, 'btn_retorno_oficina_45', "#enter", 'sky_escena_27',-2, 1.6, 0.4, 0, 70, 0);
    }
    else if (escena == 'sky_escena_46')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_46"; 
        sky.setAttribute("src","#img_46"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro46");
        crearBoton(scene, 'btn_retorno_oficina_46', "#enter", 'sky_escena_27',-2, 1.6, -0.1, 0, 70, 0);
    }
    else if (escena == 'sky_escena_47')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_47";
        sky.setAttribute("src","#img_47"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro47");
        crearBoton(scene, 'btn_retorno_oficina_47', "#enter", 'sky_escena_32',-2, 1.6, 0.15, 0, 70, 0);
    }
    else if (escena == 'sky_escena_48')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_48";
        sky.setAttribute("src","#img_48"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro48");
        crearBoton(scene, 'btn_retorno_oficina_48', "#enter", 'sky_escena_31',2, 1.6, 0.4, 0, 250, 0);
    }
    else if (escena == 'sky_escena_49')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_49";
        sky.setAttribute("src","#img_49"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro49");
        crearBoton(scene, 'btn_retorno_oficina_49', "#enter", 'sky_escena_29',2, 1.2, 2.3, 0, 180, 0);
    }
    else if (escena == 'sky_escena_pano1')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_pano1";
        sky.setAttribute("src","#img_pano1"); 
        sky.emit('fadein');
        crearBoton(scene, 'btn_escena_pano1N', "#arrow", 'sky_escena_pano2', -1.65, 0.3, -2, 300, 45, 0);
        crearBoton(scene, 'btn_escena_pano1S', "#arrow", 'sky_escena_pano3',  3, 0.1, 0.4, 280, 270, 0);
        crearBoton(scene, 'btn_retorno_pano1', "#arrow", 'sky_escena_1', -2.8, -0.9, 1.3, 0, 120, 280);
    }
    else if (escena == 'sky_escena_pano2')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_pano2";
        sky.setAttribute("src","#img_pano2"); 
        sky.emit('fadein');
        crearBoton(scene, 'btn_escena_pano2', "#arrow", 'sky_escena_pano3', -0.8, 1.2, 3, 320, 150, 5);
        crearBoton(scene, 'btn_retorno_pano2', "#arrow", 'sky_escena_pano1', -1.1, 0.9, 2.4, 310, 150, 0);
    }
    else if (escena == 'sky_escena_pano3')
    { 
        document.getElementById('titulo').innerHTML = "sky_escena_pano3";
        sky.setAttribute("src","#img_pano3"); 
        sky.emit('fadein');
        crearBoton(scene, 'btn_retorno_pano3_1', "#arrow", 'sky_escena_pano1', -2.6, -0.3, -0.5, 320, 90, -5);
        crearBoton(scene, 'btn_retorno_pano3_2', "#arrow", 'sky_escena_pano2', -3.8, 0.2, -1.4, 320, 90, -5);
    }
    else{
        console.log('No definida Escena');
    }
}

function crearEtiqueta(scene, id, icono, posx, posy, posz, rotx, roty, rotz ){

    const etiqueta = document.createElement("a-plane");
    etiqueta.setAttribute("id", id);
    etiqueta.setAttribute("visible", true);
    etiqueta.setAttribute('position',{x:posx,y:posy,z:posz});
    etiqueta.setAttribute('rotation',{x:rotx,y:roty,z:rotz});
    etiqueta.setAttribute("src", icono);
    etiqueta.setAttribute("transparent", "true");
    etiqueta.setAttribute("width", "0.7");
    etiqueta.setAttribute("height", "0.7");
    scene.appendChild(etiqueta);
}


function crearBoton(scene, id, icono, to,  posx, posy, posz, rotx, roty, rotz){
    // var btn = document.getElementById('btn_escena'); // let clone = btn.cloneNode(true);
    var clone = document.createElement("a-plane");
    clone.setAttribute('id', id);
    clone.setAttribute("src", icono);
    clone.setAttribute('position',{x:posx,y:posy,z:posz});
    clone.setAttribute('rotation',{x:rotx,y:roty,z:rotz});
    clone.setAttribute('transparent',true);
    clone.setAttribute('animation', {'property': 'scale', 'from': {x: 0.2, y: 0.2, z: 0}, 'to': {x: 0.3, y: 0.3, z: 0}, 'easing':'linear', 'dir':'alternate', 'dur': 2000, 'loop': true});
    clone.addEventListener("click", function(){
        goEscena(to);
    });
    clone.setAttribute('visible',true);
    clone.setAttribute("class","click_mouse");
    clone.emit('fadein');
    scene.appendChild(clone);
}


function habilitarmapa(escena) {
    var img = document.getElementById(escena);
    img.style.display = "block";
}

function ocultarMapas(){
    var imgs = document.querySelectorAll('img');
    for (let img of imgs) {
        img.style.display = "none";
    }
}

function eliminarBotones(){
    const botones = document.querySelectorAll('a-plane');
    var e = 0;

    // Se eliminar todos los botones de la escena excepto boton placa
    for (var i = 0, len = botones.length; i < len; i++) {
        e = botones[i];
        if (e.id != "btn_placa"){
            e.remove();
        }
    }
}