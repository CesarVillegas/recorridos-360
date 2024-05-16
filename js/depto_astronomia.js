var previous_scene = 0;

function goEscena(escena){
    var scene = document.querySelector("a-scene");
    var sky = document.getElementById('sky_escena');
    var titulo = document.getElementById('titulo');
    var ficha = document.getElementById('ficha');
    var src_ficha = document.getElementById('src_ficha');
    var placa = document.getElementById('btn_placa');
    var src_placa = document.getElementById('src_placa');
    var cameraWra = document.querySelector('#cameraWrapper');

    var rot = document.querySelector('#cameraWrapper').getAttribute('rotation');
    // console.log("rot.x: "+rot.x+", rot.y: "+rot.y+", rot.z: "+rot.z);

    eliminarBotones();
    ocultarMapas();
    ficha.style.display = "none";
    placa.setAttribute('visible',false);

    if (escena == 'sky_escena_1'){
        titulo.innerHTML = "Departamento Astronomía";
        sky.setAttribute("src",'#img_1');
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro1");
        crearBoton(scene, 'btn_escena_1', "#enter", 'sky_escena_3', -2.5, 1.6, 0.25, 0, 90, 0);
        crearBoton(scene, 'btn_escena1_pano', "#arrow", 'sky_escena_pano1', -2.5, 3.2, 0.25, 0, 90, 0);
        src_placa.setAttribute("src",'images/astronomia/nuevas/placa.jpeg');
        src_placa.style.display = "block";
        placa.setAttribute('visible',true);
    }
    else if (escena == 'sky_escena_3'){
        titulo.innerHTML = "Entrada";
        sky.setAttribute("src","#img_3"); 
        sky.emit('fadein');
        cameraWra.setAttribute('rotation',{x:0,y:180,z:0});
        crearBoton(scene, 'btn_retorno_escena_1', "#enter", 'sky_escena_1', 0, 1.6, -2, 0, 0, 0);
        crearBoton(scene, 'btn_escena_3', "#arrow", 'sky_escena_4', -1.5, 0.5, 0, 30, 90, 0);
        habilitarmapa("mapa_depto_astro3");
    }
    else if (escena == 'sky_escena_4')
    { 
        titulo.innerHTML = "Pasillo";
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
        titulo.innerHTML = "Pasillo";
        sky.setAttribute("src","#img_5"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro5");
        crearBoton(scene, 'btn_escena_5', "#arrow", 'sky_escena_6', -1.5, 0.5, 0, 30, 90, 0);
        crearBoton(scene, 'btn_retorno_escena_4', "#arrow", 'sky_escena_4', 1.4, 0.5, 0, 30, 270, 0);
        crearEtiqueta(scene, "tag_profesor_claustro", "#profesor_claustro", -3.65, 2.1,-2.2, 0, 0, -1);
        crearBoton(scene, 'btn_oficina_35', "#enter", 'sky_escena_35', -3.65, 1.6,-2.2, 0, 0, -1);
        crearEtiqueta(scene, "tag_coordinacion_5", "#coordinacion", 1.82, 1.9, 2, 0, 180, 0);
        crearBoton(scene, 'btn_oficina_coordinacion', "#enter", 'sky_escena_34', 1.82, 1.5, 2, 0, 180, 0);
    }
    else if (escena == 'sky_escena_6')
    { 
        titulo.innerHTML = "Pasillo";
        sky.setAttribute("src","#img_6"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro6");
        crearEtiqueta(scene, "tag_impresora", "#impresora", -0.05, 0.3, 2.4, -75, 180, 5);
        crearBoton(scene, 'btn_escena_6', "#arrow", 'sky_escena_7', -1.5, 0.5, 0.05, 30, 90, 0);
        crearEtiqueta(scene, "tag_profesor_claustro", "#profesor_claustro", -0.15, 2.1,-2, 0, 0, -2);
        crearBoton(scene, 'btn_oficina_35', "#enter", 'sky_escena_35', -0.15, 1.6,-2, 0, 0, 0);
        crearBoton(scene, 'btn_retorno_escena_5', "#arrow", 'sky_escena_5', 1.4, 0.5,-0.1, 30, 270, 0);
    }
    else if (escena == 'sky_escena_7')
    { 
        titulo.innerHTML = "Pasillo";
        sky.setAttribute("src","#img_7"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro7");
        crearEtiqueta(scene, "tag_oficina_directora", "#oficina_directora",  -1.95, 2.1, -1.85, 0, 0, -1);
        crearBoton(scene, 'btn_oficina_36', "#enter", 'sky_escena_36', -1.95, 1.6, -1.85, 0, 0, -1);
        crearEtiqueta(scene, "tag_profesor_claustro", "#profesor_claustro", 2.95, 2,-2, 0, 0, -1);
        crearBoton(scene, 'btn_oficina_35', "#enter", 'sky_escena_35', 2.95, 1.5,-2, 0, 0, -1);
        crearBoton(scene, 'btn_escena_7', "#arrow", 'sky_escena_8', -1.5, 0.5, 0.05, 30, 90, 0);
        crearBoton(scene, 'btn_retorno_escena_6', "#arrow", 'sky_escena_6', 1.4, 0.5, -0.1, 30, 270, 0);
    }
    else if (escena == 'sky_escena_8')
    { 
        titulo.innerHTML = "Pasillo 8";
        sky.setAttribute("src","#img_8"); 
        sky.emit('fadein');
        crearEtiqueta(scene, "tag_oficina_directora", "#oficina_directora",  1.4, 2.1,-2, 0, 0, -2);
        crearBoton(scene, 'btn_oficina_36', "#enter", 'sky_escena_36', 1.4, 1.6,-2, 0, 0, -2);
        crearBoton(scene, 'btn_escena_8', "#arrow", 'sky_escena_9', -1.8, 0.5, 0, 30, 90, 0);
        crearBoton(scene, 'btn_retorno_escena_7', "#arrow", 'sky_escena_7', 1.4, 0.5, 0, 30, 270, 0);
        habilitarmapa("mapa_depto_astro8");
    }
    else if (escena == 'sky_escena_9')
    { 
        titulo.innerHTML = "Pasillo 9";
        sky.setAttribute("src","#img_9"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro9");
        crearEtiqueta(scene, "tag_sala_academicos", "#sala_academicos",  -2.3, 2.1, 4, 0, 90, 0);
        crearBoton(scene, 'btn_oficina_39', "#enter", 'sky_escena_39', -2.3, 1.6, 4, 0, 90, 0);
        crearEtiqueta(scene, "tag_profesor_claustro", "#profesor_claustro",  -3.42, 2.2, -1.9, 0, 5, -1);
        crearBoton(scene, 'btn_oficina_37', "#enter", 'sky_escena_37',-3.42, 1.6, -1.9, 0, 10, 0);
        crearBoton(scene, 'btn_escena_9', "#arrow", 'sky_escena_10', -1.4, 0.5, 0.03, 30, 90, 0);
        crearBoton(scene, 'btn_escena_9A', "#arrow", 'sky_escena_14', 0.05, 0.8, 1, 30, 180, 0);
        crearBoton(scene, 'btn_retorno_escena_8', "#arrow", 'sky_escena_8', 2.2, 1.15, -0.1, 45, 270, 0);
        previous_scene = 9;
    }
    else if (escena == 'sky_escena_10')
    { 
        titulo.innerHTML = "Pasillo 10";
        sky.setAttribute("src","#img_10"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro10");
        crearEtiqueta(scene, "tag_profesor_claustro", "#profesor_claustro",  0, 2.1, -2, 0, 0, -1);
        crearBoton(scene, 'btn_oficina_37', "#enter", 'sky_escena_37',0, 1.6, -2, 0, 0, 0);
        crearBoton(scene, 'btn_escena_10', "#arrow", 'sky_escena_11', -1.4, 0.55, 0.1, 30, 90, 0);
        crearBoton(scene, 'btn_retorno_escena_9', "#arrow", 'sky_escena_9', 1.4, 0.45, -0.1, 30, 270, 0);
    }
    else if (escena == 'sky_escena_11')
    { 
        titulo.innerHTML = "Pasillo 11";
        sky.setAttribute("src","#img_11"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro11");
        crearBoton(scene, 'btn_escena_11', "#arrow", 'sky_escena_12', -1.4, 0.55, 0.1, 30, 90, 0);
        crearBoton(scene, 'btn_retorno_escena_10', "#arrow", 'sky_escena_10', 1.4, 0.5, -0.1, 30, 270, 0);
    }
    else if (escena == 'sky_escena_12')
    { 
        titulo.innerHTML = "Pasillo";
        sky.setAttribute("src","#img_12"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro12");
        crearEtiqueta(scene, "tag_profesor_claustro", "#profesor_claustro",  -2.4, 2.1, -1.3, 0, 0, 0);
        crearBoton(scene, 'btn_oficina_38', "#enter", 'sky_escena_38',-2.2, 1.6, -1.2, 0, 0, 0);
        crearBoton(scene, 'btn_escena_12', "#arrow", 'sky_escena_13', -1.45, 0.5, 0.2, 30, 90, 0);
        crearBoton(scene, 'btn_retorno_escena_11', "#arrow", 'sky_escena_11', 1.4, 0.46, -0.2, 30, 270, -1);
    }
    else if (escena == 'sky_escena_13')
    { 
        titulo.innerHTML = "Pasillo 13";
        sky.setAttribute("src","#img_13"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro13");
        crearEtiqueta(scene, "tag_profesor_claustro", "#profesor_claustro",   0.1, 2, -2, 0, 0, -2);
        crearBoton(scene, 'btn_oficina_38', "#enter", 'sky_escena_38', 0.1, 1.7, -2, 0, 0, 0);
        crearBoton(scene, 'btn_retorno_escena_12', "#arrow", 'sky_escena_12', 1.3, 0.46, -0.2, 30, 270, -1);
    }
    else if (escena == 'sky_escena_14')
    { 
        titulo.innerHTML = "Pasillo 14";
        sky.setAttribute("src","#img_14"); 
        sky.emit('fadein');
        if (rot.y == 180  && previous_scene == 9){ 
            cameraWra.setAttribute('rotation',{x:0,y:90,z:0});
            // rot = document.querySelector('#cameraWrapper').getAttribute('rotation');
            // console.log("(rot.y == 180  && previous_scene == 9) ==> rot.y: "+rot.y);
        }
        else if (rot.y == 90 && previous_scene == 9){
            cameraWra.setAttribute('rotation',{x:0,y:0,z:0});
            // rot = document.querySelector('#cameraWrapper').getAttribute('rotation');
            // console.log("rot.y == 90 && previous_scene == 9  rot.y: "+rot.y);
        }
        else if (rot.y == 0 && previous_scene == 9){
            cameraWra.setAttribute('rotation',{x:0,y:270,z:0});
            // rot = document.querySelector('#cameraWrapper').getAttribute('rotation');
            // console.log("(rot.y == 0 && previous_scene == 15), rot.y: "+rot.y);
        }
        else if (rot.y == 270 && previous_scene == 9){
            cameraWra.setAttribute('rotation',{x:0,y:180,z:0});
            // rot = document.querySelector('#cameraWrapper').getAttribute('rotation');
            // console.log("(rot.y == 0 && previous_scene == 15), rot.y: "+rot.y);
        }

        habilitarmapa("mapa_depto_astro14");
        crearEtiqueta(scene, "tag_sala_academicos", "#sala_academicos", 0.1, 2.1, -2.6, 0, 0, -1);
        crearBoton(scene, 'btn_oficina_39', "#enter", 'sky_escena_39', 0.1, 1.6, -2.6, 0, 0, -1);
        crearBoton(scene, 'btn_escena_14', "#arrow", 'sky_escena_15', -1.4, 0.6, 0, 30, 90, 1);
        crearBoton(scene, 'btn_retorno_escena_9a', "#arrow", 'sky_escena_9', 1.7, 0.2, -0.1, 20, 270, 0);
        crearEtiqueta(scene, "tag_cowork", "#cowork", -1.5, 0.7, 1.1, 270, 180, 310);
        previous_scene = 14;
    }
    else if (escena == 'sky_escena_15')
    { 
        titulo.innerHTML = "Pasillo 15";
        sky.setAttribute("src","#img_15"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro15");
        crearEtiqueta(scene, "tag_estudiante", "#estudiante_doctorado",  -2.24, 2.1, -2.2, 0, 0, -1.5);
        crearBoton(scene, 'btn_oficina_40', "#enter", 'sky_escena_40', -2.24, 1.6, -2.2, 0, 0, -1.5);
        crearBoton(scene, 'btn_escena_15', "#arrow", 'sky_escena_16', -1.4, 0.55, 0.1, 30, 90, 1);
        crearBoton(scene, 'btn_telescopio_33', "#arrow", 'sky_escena_33', -1.05, 0, 2.4, 270, 0, 160);
        crearBoton(scene, 'btn_retorno_escena_14', "#arrow", 'sky_escena_14', 1.7, 0.3, -0.1, 20, 270, 0);
        crearEtiqueta(scene, "tag_cowork", "#cowork", -0.7, 0.34, 1.3, 270, 180, 340);
        previous_scene = 15;
    }
    else if (escena == 'sky_escena_16')
    { 
        titulo.innerHTML = "Pasillo 16";
        sky.setAttribute("src","#img_16"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro16");
        crearBoton(scene, 'btn_escena_16', "#arrow", 'sky_escena_17', -1.4, 0.6, 0, 30, 90, 0.05);
        crearBoton(scene, 'btn_telescopio_33a', "#arrow", 'sky_escena_33', 0.75, 0, 1.8, 270, 0, 200);
        crearEtiqueta(scene, "tag_estudiante_40", "#estudiante_doctorado", 1.6, 1.9, -2.2, 0, 0, -1);
        crearBoton(scene, 'btn_oficina_40', "#enter", 'sky_escena_40', 1.6, 1.5, -2.2, 0, 0, -1);
        crearEtiqueta(scene, "tag_sala_academicos", "#sala_academicos", -4.12, 2.1, -2.4, 0, 0, 0);
        crearBoton(scene, 'btn_oficina_41', "#enter", 'sky_escena_41', -4.12, 1.7, -2.4, 0, 0, 0);
        crearBoton(scene, 'btn_retorno_escena_15', "#arrow", 'sky_escena_15', 1.7, 0.3, -0.1, 20, 270, 0);
        crearEtiqueta(scene, "tag_cowork", "#cowork", 0.5, 0.3, 1.14, 270, 180, 15);
    }
    else if (escena == 'sky_escena_17')
    { 
        titulo.innerHTML = "Pasillo 17";
        sky.setAttribute("src","#img_17"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro17");
        crearEtiqueta(scene, "tag_estudiante_40", "#estudiante_doctorado", 4.75, 1.9, -2.6, 0, 0, -1.5);
        crearBoton(scene, 'btn_oficina_40', "#enter", 'sky_escena_40', 4.75, 1.5, -2.6, 0, 0, -1.5);
        crearEtiqueta(scene, "tag_sala_academicos", "#sala_academicos",  -0.55, 2, -2.3, 0, 0, -1);
        crearBoton(scene, 'btn_oficina_41', "#enter", 'sky_escena_41', -0.55, 1.6, -2.3, 0, 0, -1);
        crearBoton(scene, 'btn_escena_17', "#arrow", 'sky_escena_18', -1.4, 0.6, 0.1, 30, 90, 0);
        crearBoton(scene, 'btn_retorno_escena_16', "#arrow", 'sky_escena_16', 1.7, 0.3, -0.1, 20, 270, 0);
        crearBoton(scene, 'btn_retorno_30', "#arrow", 'sky_escena_30',0.1, 0.2, 1.8, 20, 180, 0);
        crearEtiqueta(scene, "tag_salon_30", "#salon", 0.35, 2.16, 5.2, 0, 180, 1);
        crearEtiqueta(scene, "tag_cowork", "#cowork", 1.8, 0.5, 1, 270, 180, 45);
        previous_scene = 17;
        // rot = document.querySelector('#cameraWrapper').getAttribute('rotation');
        // console.log("Pasillo 17 ==> rot.y: "+rot.y);
    }
    else if (escena == 'sky_escena_18')
    { 
        titulo.innerHTML = "Pasillo 18";
        sky.setAttribute("src","#img_18"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro18");
        crearBoton(scene, 'btn_escena_18', "#arrow", 'sky_escena_19',-1.4, 0.6, 0.1, 30, 90, 0);
        crearBoton(scene, 'btn_retorno_escena_17', "#arrow", 'sky_escena_17',1.7, 0.3, -0.1, 20, 270, 0);
        crearEtiqueta(scene, "tag_estudiante_43", "#estudiante_doctorado", -4.2, 1.9, 2.3, 0, 175, 0);  // crearBoton(scene, 'btn_oficina_43', "#enter", 'sky_escena_43',-4.2, 1.5, 2.3, 0, 180, 0);
        crearEtiqueta(scene, "tag_sala_academicos", "#sala_academicos", 2.7, 2, -2.3, 0, 0, -1.5);
        crearBoton(scene, 'btn_oficina_41', "#enter", 'sky_escena_41', 2.7, 1.6, -2.3, 0, 0, -1.5);
        crearEtiqueta(scene, "tag_estudiante_42", "#estudiante_doctorado", -4.4, 1.9, -1.3, 0, 7, 0);// crearBoton(scene, 'btn_oficina_42', "#enter", 'sky_escena_42',-2.35, 1.5, -2, 0, 0, 0);
    }
    else if (escena == 'sky_escena_19')
    { 
        titulo.innerHTML = "Pasillo 19";
        sky.setAttribute("src","#img_19"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro19");
        crearEtiqueta(scene, "tag_estudiante_42", "#estudiante_doctorado", -2.35, 1.9, -2, 0, 0, 0);
        crearBoton(scene, 'btn_oficina_42', "#enter", 'sky_escena_42',-2.35, 1.5, -2, 0, 0, 0);
        crearEtiqueta(scene, "tag_estudiante_43", "#estudiante_doctorado", -1.1, 1.9, 2, 0, 180, 0);
        crearBoton(scene, 'btn_oficina_43', "#enter", 'sky_escena_43',-1.1, 1.5, 2, 0, 180, 0);
        crearBoton(scene, 'btn_escena_19', "#arrow", 'sky_escena_20',-1.4, 0.6, 0, 30, 90, -1);
        crearBoton(scene, 'btn_retorno_escena_18', "#arrow", 'sky_escena_18',1.7, 0.3, 0, 20, 270, 0);
    }
    else if (escena == 'sky_escena_20')
    { 
        titulo.innerHTML = "Pasillo 20";
        sky.setAttribute("src","#img_20"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro20");
        crearEtiqueta(scene, "tag_estudiante_42", "#estudiante_doctorado", 0.65, 1.9, -2, 0, 0, -1);
        crearBoton(scene, 'btn_oficina_42', "#enter", 'sky_escena_42',0.65, 1.5, -2, 0, 0, -1);
        crearEtiqueta(scene, "tag_estudiante_43", "#estudiante_doctorado", 2.15, 1.9, 2, 0, 180, 0);
        crearBoton(scene, 'btn_oficina_43', "#enter", 'sky_escena_43',2.15, 1.5, 2, 0, 180, 0);
        crearEtiqueta(scene, "tag_bodega", "#bodega", -2.8, 1.8, 2, 0, 180, 0);
        crearBoton(scene, 'btn_escena_20', "#arrow", 'sky_escena_21',-1.4, 0.6, 0, 30, 90, 0);
        crearBoton(scene, 'btn_retorno_escena_19', "#arrow", 'sky_escena_19',1.7, 0.3, -0.1, 20, 270, 0);
        // crearBoton(scene, 'btn_oficina_21', "#enter", '#',-1.6, 1.9, 1.3, 0, 180, 0);
    }
    else if (escena == 'sky_escena_21')
    { 
        titulo.innerHTML = "Pasillo 21";
        sky.setAttribute("src","#img_21"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro21");
        crearEtiqueta(scene, "tag_bodega_21", "#bodega",0.28, 1.8, 2, 0, 180, 0);
        crearEtiqueta(scene, "tag_estudiante_42", "#estudiante_doctorado", 3.96, 1.9, -2.2, 0, 0, -1.5);// crearBoton(scene, 'btn_oficina_42', "#enter", 'sky_escena_42',0.65, 1.5, -2, 0, 0, -1);
        crearEtiqueta(scene, "tag_estudiante_43", "#estudiante_doctorado", 5.5, 1.7, 1.9, 0, 190, 1);// crearBoton(scene, 'btn_oficina_43', "#enter", 'sky_escena_43',2.15, 1.5, 2, 0, 180, 0);
        crearBoton(scene, 'btn_escena_21', "#arrow", 'sky_escena_22',-1.4, 0.45, 0, 30, 90, 0);
        crearBoton(scene, 'btn_retorno_escena_20', "#arrow", 'sky_escena_20',1.7, 0.3, -0.1, 20, 270, 0);
    }
    else if (escena == 'sky_escena_22')
    { 
        titulo.innerHTML = "Pasillo 22";
        sky.setAttribute("src","#img_22"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro22");
        crearEtiqueta(scene, "tag_bodega_22", "#bodega",2.5, 1.8, 1.73, 0, 180, 0);
        crearBoton(scene, 'btn_escena_22', "#arrow", 'sky_escena_23',-1.4, 0.6, 0, 30, 90, 0);
        crearBoton(scene, 'btn_escena_22a', "#arrow", 'sky_escena_25',-0.02, 0.5, 1.45, 20, 180, 0);
        crearBoton(scene, 'btn_retorno_escena_21', "#arrow", 'sky_escena_21',1.6, 0.2, 0, 20, 270, 0);
        previous_scene = 22;

        // rot = document.querySelector('#cameraWrapper').getAttribute('rotation');
        // console.log("==> rot.y: "+rot.y);
    }
    else if (escena == 'sky_escena_23')
    { 
        titulo.innerHTML = "Pasillo 23";
        sky.setAttribute("src","#img_23"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro23");
        crearBoton(scene, 'btn_escena_23', "#arrow", 'sky_escena_24',-1.3, 0.6, 0.1, 30, 90, 0);
        crearBoton(scene, 'btn_retorno_escena_22', "#arrow", 'sky_escena_22',1.7, 0.2, -0.1, 20, 270, 0);
        previous_scene = 23;

        // rot = document.querySelector('#cameraWrapper').getAttribute('rotation');
        // console.log("==> rot.y: "+rot.y);

    }
    else if (escena == 'sky_escena_24')
    { 
        titulo.innerHTML = "Pasillo 24";
        sky.setAttribute("src","#img_24"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro24");
        crearBoton(scene, 'btn_retorno_escena_23', "#arrow", 'sky_escena_23',1.4, 0.4, -0.3, 20, 270, -0.1);
        previous_scene = 24;
    }
    else if (escena == 'sky_escena_25')
    { 
        titulo.innerHTML = "Pasillo 25";
        sky.setAttribute("src","#img_25"); 
        sky.emit('fadein');

        if (rot.y == 90 && previous_scene == 22){ 
            cameraWra.setAttribute('rotation',{x:0,y:0,z:0});
            // rot = document.querySelector('#cameraWrapper').getAttribute('rotation');
            // console.log("(rot.y == 90 && previous_scene == 22 ==> rot.y: "+rot.y);
        }
        else if (rot.y == 0 && previous_scene == 22){ 
            cameraWra.setAttribute('rotation',{x:0,y:270,z:0});
            // rot = document.querySelector('#cameraWrapper').getAttribute('rotation');
            // console.log("(rot.y == 0 && previous_scene == 22 ==> rot.y: "+rot.y);
        }
        else if (rot.y == 270 && previous_scene == 22){ 
            cameraWra.setAttribute('rotation',{x:0,y:180,z:0});
            // rot = document.querySelector('#cameraWrapper').getAttribute('rotation');
            // console.log("(rot.y == 0 && previous_scene == 22 ==> rot.y: "+rot.y);
        }
        else if (rot.y == 180 && previous_scene == 22){ 
            cameraWra.setAttribute('rotation',{x:0,y:90,z:0});
            // rot = document.querySelector('#cameraWrapper').getAttribute('rotation');
            // console.log("(rot.y == 0 && previous_scene == 22 ==> rot.y: "+rot.y);
        }


        habilitarmapa("mapa_depto_astro25");
        crearEtiqueta(scene, "tag_directora_depto", "#directora_depto", -2.42, 2, -1.3, 0, 0, 0);
        crearBoton(scene, 'btn_oficina_44', "#enter", 'sky_escena_44',-2.42, 1.5, -1.3, 0, 0, 0);
        crearBoton(scene, 'btn_escena_25', "#arrow", 'sky_escena_26',-1.5, 0.5, 0, 20, 90, 0);
        crearBoton(scene, 'btn_retorno_escena_22a', "#arrow", 'sky_escena_22',1.8, 0.2, 0, 20, 270, -5);
        previous_scene = 25;
    }
    else if (escena == 'sky_escena_26')
    { 
        titulo.innerHTML = "Pasillo 26";
        sky.setAttribute("src","#img_26"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro26");
        crearBoton(scene, 'btn_escena_26', "#arrow", 'sky_escena_27',-1.4, 0.5, 0, 20, 90, 0);
        crearEtiqueta(scene, "tag_directora_depto", "#directora_depto", 0.05, 2, -1.4, 0, 0, -0.5);
        crearBoton(scene, 'btn_oficina_44', "#enter", 'sky_escena_44',0.05, 1.5, -1.4, 0, 0, 0);
        crearEtiqueta(scene, "tag_profesor_claustro_45", "#profesor_claustro", -5.5, 1.9, -1.5, 0, 10, 1);
        crearBoton(scene, 'btn_retorno_escena_25a', "#arrow", 'sky_escena_25',1.8, 0.2, -0.2, 20, 270, -4);
        previous_scene = 26;
    }
    else if (escena == 'sky_escena_27')
    { 
        titulo.innerHTML = "Pasillo";
        sky.setAttribute("src","#img_27"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro27");
        crearBoton(scene, 'btn_escena_27', "#arrow", 'sky_escena_28',-1.4, 0.5, 0.1, 20, 90, 0);
        crearEtiqueta(scene, "tag_directora_depto", "#directora_depto", 2.86, 2, -1.4, 0, 0, -1);
        crearBoton(scene, 'btn_oficina_44', "#enter", 'sky_escena_44',2.86, 1.5, -1.4, 0, 0, -1);
        crearEtiqueta(scene, "tag_profesor_claustro_45", "#profesor_claustro", -1.9, 1.9, -1.4, 0, 0, 0);
        crearBoton(scene, 'btn_oficina_45', "#enter", 'sky_escena_45',-1.9, 1.4, -1.4, 0, 0, 0);
        crearEtiqueta(scene, "tag_profesor_claustro_46", "#profesor_claustro", -3.45, 1.9, -1.3, 0, 0, 0);
        crearBoton(scene, 'btn_oficina_46', "#enter", 'sky_escena_46',-3.45, 1.4, -1.3, 0, 0, 0);
        crearBoton(scene, 'btn_retorno_escena_26', "#arrow", 'sky_escena_26',1.7, 0.2, -0.05, 20, 270, -5);
    }
    else if (escena == 'sky_escena_28')
    { 
        titulo.innerHTML = "Pasillo 28";
        sky.setAttribute("src","#img_28"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro28");
        crearBoton(scene, 'btn_escena_28', "#arrow", 'sky_escena_29',-1.4, 0.4, 0.5, 20, 90, 10);
        crearEtiqueta(scene, "tag_profesor_claustro", "#profesor_claustro", 1, 2.1, -2, 0, 0, 0);
        crearBoton(scene, 'btn_oficina_45a', "#enter", 'sky_escena_45',1, 1.55, -2, 0, 0, 0);
        crearEtiqueta(scene, "tag_profesor_claustro", "#profesor_claustro",-1.1, 2.1, -2, 0, 0, 0);
        crearBoton(scene, 'btn_oficina_46a', "#enter", 'sky_escena_46',-1.1, 1.6, -2, 0, 0, 0);
        crearBoton(scene, 'btn_retorno_escena_27', "#arrow", 'sky_escena_27',1.6, 0.2, -0.15, 20, 270, -5);
        crearEtiqueta(scene, "tag_sala_reuniones", "#sala_reuniones", -3, 2.45, 1.5, 0, 90, 0);
    }
    else if (escena == 'sky_escena_29')
    { 
        titulo.innerHTML = "Pasillo 29";
        sky.setAttribute("src","#img_29"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro29");
        crearEtiqueta(scene, "tag_profesor_claustro", "#profesor_claustro", 3.35, 1.75, -2.5, 0, 0, -1);
        crearBoton(scene, 'btn_oficina_45a', "#enter", 'sky_escena_45', 3.35, 1.35, -2.5, 0, 0, -1);
        crearEtiqueta(scene, "tag_profesor_claustro", "#profesor_claustro", 1.67, 1.8, -2.5, 0, 0, -1);
        crearBoton(scene, 'btn_oficina_46a', "#enter", 'sky_escena_46',1.67, 1.4, -2.5, 0, 0, -1);
        crearEtiqueta(scene, "tag_sala_reuniones", "#sala_reuniones", -1.5, 2.5, 0.9, 0, 90, 0);
        crearBoton(scene, 'btn_escena_29', "#enter", 'sky_escena_49',-1.5, 1.6, 0.9, 0, 90, 0);
        crearBoton(scene, 'btn_retorno_escena_28', "#arrow", 'sky_escena_28',1.6, 0.2, -0.7, 20, 270, -15);
    }
    else if (escena == 'sky_escena_30')
    { 
        if (rot.y == 90 && previous_scene == 17){ 
            cameraWra.setAttribute('rotation',{x:0,y:0,z:0});
            // rot = document.querySelector('#cameraWrapper').getAttribute('rotation');
            // console.log("(rot.y == 90 && previous_scene == 17 ==> rot.y: "+rot.y);
        }
        else if (rot.y == 0 && previous_scene == 17){ 
            cameraWra.setAttribute('rotation',{x:0,y:270,z:0});
            // rot = document.querySelector('#cameraWrapper').getAttribute('rotation');
            // console.log("(rot.y == 0 && previous_scene == 17 ==> rot.y: "+rot.y);
        }
        else if (rot.y == 270 && previous_scene == 17){ 
            cameraWra.setAttribute('rotation',{x:0,y:180,z:0});
            // rot = document.querySelector('#cameraWrapper').getAttribute('rotation');
            // console.log("(rot.y == 270 && previous_scene == 17 ==> rot.y: "+rot.y);
        }
        else if (rot.y == 180 && previous_scene == 17){ 
            cameraWra.setAttribute('rotation',{x:0,y:90,z:0});
            // rot = document.querySelector('#cameraWrapper').getAttribute('rotation');
            // console.log("(rot.y == 180 && previous_scene == 17) ==> rot.y: "+rot.y);
        }

        titulo.innerHTML = "Pasillo 30";
        sky.setAttribute("src","#img_30"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro30");
        crearEtiqueta(scene, "tag_salon_30", "#salon", -4, 2.3, -0.13, 0, 90, 1);
        crearBoton(scene, 'btn_escena_30', "#arrow", 'sky_escena_31',-1.6, 0.2, -0.1, 20, 90, 0);
        crearBoton(scene, 'btn_retorno_escena_17a', "#arrow", 'sky_escena_17',1.5, 0.5, 0, 20, 270, 0);
    }
    else if (escena == 'sky_escena_31')
    { 
        titulo.innerHTML = "Pasillo 31";
        sky.setAttribute("src","#img_31"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro31");
        crearEtiqueta(scene, "tag_salon_31", "#salon", -3, 2.3, 0.15, 0, 90, 0);
        crearBoton(scene, 'btn_oficina_47', "#enter", 'sky_escena_47', -3, 1.8, 0.15, 0, 90, 0);
        crearBoton(scene, 'btn_escena_31', "#arrow", 'sky_escena_32',-1.5, 0.2, 0, 20, 90, 0);
        crearEtiqueta(scene, "tag_cocina", "#cocina", -2.7, 2, -1.3, 0, 1, 0);
        crearBoton(scene, 'btn_oficina_48', "#enter", 'sky_escena_48',-2.6, 1.6, -1.3, 0, 1, 0);
        crearBoton(scene, 'btn_retorno_escena_30', "#arrow", 'sky_escena_30',1.4, 0.4, -0.1, 20, 270, 0);

        previous_scene = 31;
    }
    else if (escena == 'sky_escena_32')
    { 
        titulo.innerHTML = "Pasillo 32";
        sky.setAttribute("src","#img_32"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro32");
        crearEtiqueta(scene, "tag_salon", "#salon", -1.7, 2.27, 0.15, 0, 90, -1);
        crearBoton(scene, 'btn_oficina_47', "#enter", 'sky_escena_47',-1.8, 1.6, 0.15, 30, 90, 0);
        crearEtiqueta(scene, "tag_cocina", "#cocina", -0.1, 2, -1.8, 0, 0, -2);
        crearBoton(scene, 'btn_oficina_48a', "#enter", 'sky_escena_48',-0.1, 1.6, -1.8, 0, 0, -2);
        crearBoton(scene, 'btn_retorno_escena_31', "#arrow", 'sky_escena_31',1.3, 0.4, -0.2, 20, 270, 0.1);
    }
    else if (escena == 'sky_escena_33')
    { 
        titulo.innerHTML = "Área común";
        sky.setAttribute("src","#img_33"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro33");
        crearBoton(scene, 'btn_retorno_33', "#arrow", 'sky_escena_15',-0.9, 0.27, 2, 0, 180, 0);
        crearBoton(scene, 'btn_retorno_33a', "#arrow", 'sky_escena_16',0.9, 0, 2.3, 0, 190, 25);
    }
    else if (escena == 'sky_escena_34')
    { 
        titulo.innerHTML = "Oficina";
        sky.setAttribute("src","#img_34"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro34");
        crearBoton(scene, 'btn_retorno_oficina_34', "#enter", 'sky_escena_4',2, 1.4, 0.15, 0, 270, 0);
    }
    else if (escena == 'sky_escena_35')
    { 
        titulo.innerHTML = "Oficina";
        sky.setAttribute("src","#img_35"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro35");
        crearBoton(scene, 'btn_retorno_oficina_35', "#enter", 'sky_escena_6',-2, 1.6, 0, 0, 70, 0);
    }
    else if (escena == 'sky_escena_36')
    { 
        titulo.innerHTML = "Oficina";
        sky.setAttribute("src","#img_36"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro36");
        crearBoton(scene, 'btn_retorno_oficina_36', "#enter", 'sky_escena_7',-2, 1.6, 0.1, 0, 75, 0);
    }
    else if (escena == 'sky_escena_37')
    { 
        titulo.innerHTML = "Oficina";
        sky.setAttribute("src","#img_37"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro37");
        crearBoton(scene, 'btn_retorno_oficina_37', "#enter", 'sky_escena_10',-2, 1.6, 0, 0, 70, 0);
    }
    else if (escena == 'sky_escena_38')
    { 
        titulo.innerHTML = "Oficina";
        sky.setAttribute("src","#img_38"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro38");
        crearBoton(scene, 'btn_retorno_oficina_38', "#enter", 'sky_escena_13',-1.6, 1.6, 0.1, 0, 75, 0);
    }
    else if (escena == 'sky_escena_39')
    { 
        titulo.innerHTML = "Oficina";
        sky.setAttribute("src","#img_39"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro39");
        crearBoton(scene, 'btn_retorno_oficina_39', "#enter", 'sky_escena_14',-2, 1.6, -0.05, 0, 75, 0);
    }
    else if (escena == 'sky_escena_40')
    { 
        titulo.innerHTML = "Oficina";
        ficha.style.display = "block";
        src_ficha.setAttribute("src",'images/astronomia/fichas/ficha-sala-estudiantes.jpg');        
        src_ficha.style.display = "block";
        sky.setAttribute("src","#img_40"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro40");
        crearBoton(scene, 'btn_retorno_oficina_40', "#enter", 'sky_escena_15',-2, 1.6, -0.55, 0, 75, 0);
    }
    else if (escena == 'sky_escena_41')
    { 
        titulo.innerHTML = "Oficina";
        sky.setAttribute("src","#img_41"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro41");
        crearBoton(scene, 'btn_retorno_oficina_41', "#enter", 'sky_escena_17',-2, 1.6, 0, 0, 75, 0);
    }
    else if (escena == 'sky_escena_42')
    { 
        titulo.innerHTML = "Oficina";
        ficha.style.display = "block";
        src_ficha.setAttribute("src",'images/astronomia/fichas/ficha-sala-estudiantes.jpg');        
        src_ficha.style.display = "block";
        sky.setAttribute("src","#img_42"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro42");
        crearBoton(scene, 'btn_retorno_oficina_42', "#enter", 'sky_escena_19',-1.7, 1.6, 0.5, 0, 75, 0);
    }
    else if (escena == 'sky_escena_43')
    { 
        titulo.innerHTML = "Oficina";
        sky.setAttribute("src","#img_43"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro43");
        crearBoton(scene, 'btn_retorno_oficina_43', "#enter", 'sky_escena_19',-2, 1.6, 0, 0, 70, 0);
    }
    else if (escena == 'sky_escena_44')
    { 
        titulo.innerHTML = "Oficina";
        sky.setAttribute("src","#img_44"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro44");
        crearBoton(scene, 'btn_retorno_oficina_44', "#enter", 'sky_escena_25',-2, 1.6, 0.2, 0, 70, 0);
    }
    else if (escena == 'sky_escena_45')
    { 
        titulo.innerHTML = "Oficina";
        sky.setAttribute("src","#img_45"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro45");
        crearBoton(scene, 'btn_retorno_oficina_45', "#enter", 'sky_escena_27',-2, 1.6, 0.4, 0, 70, 0);
    }
    else if (escena == 'sky_escena_46')
    { 
        titulo.innerHTML = "Oficina"; 
        sky.setAttribute("src","#img_46"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro46");
        crearBoton(scene, 'btn_retorno_oficina_46', "#enter", 'sky_escena_27',-2, 1.6, -0.1, 0, 70, 0);
    }
    else if (escena == 'sky_escena_47')
    { 
        titulo.innerHTML = "Salón Rodolfo Barbá";
        ficha.style.display = "block";
        src_ficha.setAttribute("src",'images/astronomia/fichas/ficha-auditorio.jpg');
        src_ficha.style.display = "block";

        sky.setAttribute("src","#img_47"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro47");
        crearBoton(scene, 'btn_retorno_oficina_47', "#enter", 'sky_escena_32',-2, 1.6, 0.15, 0, 70, 0);
    }
    else if (escena == 'sky_escena_48')
    { 
        titulo.innerHTML = "Cocina";
        sky.setAttribute("src","#img_48"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro48");
        crearBoton(scene, 'btn_retorno_oficina_48', "#enter", 'sky_escena_31',2, 1.6, 0.4, 0, 250, 0);
    }
    else if (escena == 'sky_escena_49')
    { 
        titulo.innerHTML = "Sala";
        ficha.style.display = "block";
        src_ficha.setAttribute("src",'images/astronomia/fichas/ficha-sala-reuniones.jpg');
        src_ficha.style.display = "block";
        sky.setAttribute("src","#img_49"); 
        sky.emit('fadein');
        habilitarmapa("mapa_depto_astro49");
        crearBoton(scene, 'btn_retorno_oficina_49', "#enter", 'sky_escena_29',2, 1.2, 2.3, 0, 180, 0);
    }
    else if (escena == 'sky_escena_pano1')
    { 
        titulo.innerHTML = "Exterior";
        sky.setAttribute("src","#img_pano1"); 
        sky.emit('fadein');
        crearBoton(scene, 'btn_escena_pano1N', "#arrow", 'sky_escena_pano2', -1.65, 0.3, -2, 300, 45, 0);
        crearBoton(scene, 'btn_escena_pano1S', "#arrow", 'sky_escena_pano3',  3, 0.1, 0.4, 280, 270, 0);
        crearBoton(scene, 'btn_retorno_pano1', "#arrow", 'sky_escena_1', -2.8, -0.9, 1.3, 0, 120, 280);
    }
    else if (escena == 'sky_escena_pano2')
    { 
        titulo.innerHTML = "Exterior";
        sky.setAttribute("src","#img_pano2"); 
        sky.emit('fadein');
        crearBoton(scene, 'btn_escena_pano2', "#arrow", 'sky_escena_pano3', -0.8, 1.2, 3, 320, 150, 5);
        crearBoton(scene, 'btn_retorno_pano2', "#arrow", 'sky_escena_pano1', -1.1, 0.9, 2.4, 310, 150, 0);
    }
    else if (escena == 'sky_escena_pano3')
    { 
        titulo.innerHTML = "Exterior";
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
    // etiqueta.setAttribute("width", "0.5");
    etiqueta.setAttribute("height", "0.4");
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

    // Se elimina todos los botones de la escena excepto boton placa
    for (var i = 0, len = botones.length; i < len; i++) {
        e = botones[i];
        if (e.id != "btn_placa"){
            e.remove();
        }
    }
}