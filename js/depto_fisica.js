function goEscena(escena){
    var scene = document.querySelector("a-scene");
    var sky = document.getElementById('sky_escena');
    var cameraWra = document.querySelector('#cameraWrapper');

    
    {/* <img id="sky_oficina_coordinacion" src="images/fisica/fichas/1er-anfiteatro-2-sp.jpg">
    <img id="sky_oficina_coordinacion" src="images/fisica/fichas/1er-sala-de-seminarios.jpg">
    
    <img id="sky_oficina_coordinacion" src="images/fisica/fichas/2do-oficina-1.jpg">
    <img id="sky_oficina_coordinacion" src="images/fisica/fichas/2do-oficina-2.jpg">
    <img id="sky_oficina_coordinacion" src="images/fisica/fichas/2do-sala-postgrados-1-np.jpg">
    <img id="sky_oficina_coordinacion" src="images/fisica/fichas/2do-sala-postgrados-2-sp.jpg">
    <img id="sky_oficina_coordinacion" src="images/fisica/fichas/3er-sala-de-reuniones-decanatura-np.jpg">
    <img id="sky_oficina_coordinacion" src="images/fisica/fichas/3er-sala-de-reuniones-sp.jpg"> */}
    var ficha = document.getElementById('ficha');
    ficha.style.display = "none";
    eliminarBotones();

    if (escena == 'volver_hall'){
        document.getElementById('titulo').innerHTML = "Departamento Física";
        sky.setAttribute("src",'#sky_hall_central');
        sky.emit('fadein');
        crearBoton(scene, 'punto_hall_sur', "#arrow", 'sky_escalera_pasillo_sur', -0.3, 0.8, -3, 45, 0, 0);
        crearBoton(scene, 'punto_hall_norte', "#arrow", 'sky_primer_hall_norte', 0.1, 0.8, 2.5, 45, 180, 0);
        crearBoton(scene, 'punto_hall_up', "#arrow", 'sky_primer_hall_up', -2, 1.2, 0, 0, 90, 0);
        crearBoton(scene, 'punto_hall_exit', "#exit", 'hall_exit', 3, 1.2, -0.3, 0, -90, 0);
    }
    else if (escena == 'sky_escalera_pasillo_sur'){                     //OK
        document.getElementById('titulo').innerHTML = "Primer Piso Pasillo Sur";
        sky.setAttribute("src",'#sky_primer_pasillo_sur');
        sky.emit('fadein');
        crearBoton(scene, 'pasillo_sur_ofic_1', "#enter", 'pasillo_sur_oficina1', 1, 1.3, 1.8, 0, 225, 0);
        crearBoton(scene, 'pasillo_sur_ofic_2', "#enter", 'pasillo_sur_oficina2', 0.8, 1.3, 4, 0, 225, 0);
        crearBoton(scene, 'arrow_escalera_sur', "#arrow", 'hall_sur', 0, 0.6, -3, 45, 0, 0);
        crearBoton(scene, 'escalera_sur_up', "#ladder_izq", 'sky_segundo_pasillo_sur', -2, 1.6, 0.05, 0, 90, 0);
        crearBoton(scene, 'arrow_retorno_escalera_hall', "#arrow", 'volver_hall', 0, 0.8, 3,45, 180, 0);
    }
    else if (escena == 'pasillo_sur_oficina1'){                        //OK
        document.getElementById('titulo').innerHTML = "Sala Doctorado 1";
        sky.setAttribute("src",'#sky_sala_doctorado1');
        sky.emit('fadein');
        crearBoton(scene, 'retorno_sur_ofic_1', "#enter", 'sky_escalera_pasillo_sur', 0.7,1.4,-1.9,0,0,0);
        document.getElementById('modal_ficha').setAttribute("src",'images/fisica/fichas/1er-sala-doctorado.jpg');
        ficha.style.display = "block";
        // console.log("sala seminario");
    }
    else if (escena == 'pasillo_sur_oficina2'){                            //OK
        document.getElementById('titulo').innerHTML = "Sala Doctorado 2";
        sky.setAttribute("src",'#sky_sala_doctorado2');
        sky.emit('fadein');
        crearBoton(scene, 'retorno_sur_ofic_2', "#enter", 'sky_escalera_pasillo_sur', -0.5, 1.3, -2, 0, 0, 0);
    }
    // <!-- 1º piso: pasillo-ala-sur -->
    else if (escena == 'hall_sur'){                     // OK
        document.getElementById('titulo').innerHTML = "sky_primer_hall_sur";
        sky.setAttribute("src",'#sky_primer_hall_sur');
        sky.emit('fadein');
        crearBoton(scene, 'pasillo_sur_flecha_norte', "#arrow", 'sky_escalera_pasillo_sur',0.3, 1, 3, 45, 180, 0);
        crearBoton(scene, 'pasillo_sur_salon_anfiteatro', "#enter", 'salon_anfiteatro',-1.5, 1.5, -1, 0, 90, 0);
        crearBoton(scene, 'pasillo_sur_anfiteatro', "#enter", 'anfiteatro_sur',2.2, 1.2, 0.5, 0, 270, 0);
    }
    else if (escena == 'salon_anfiteatro'){             // OK
        document.getElementById('titulo').innerHTML = "Salón Anfiteatro";
        sky.setAttribute("src",'#sky_sur_salon_anfiteatro');
        sky.emit('fadein');
        crearBoton(scene, 'retorno_salon_anfiteatro', "#enter", 'hall_sur',3, 1.2, -0.3,0, -90, 0);

        // document.getElementById('modal_ficha').setAttribute("src",'images/fisica/fichas/1er-anfiteatro-1-so.jpg');
        document.getElementById('modal_ficha').setAttribute("src",'images/fisica/fichas/1er-anfiteatro-2-sp.jpg');
        ficha.style.display = "block";
    }
    else if (escena == 'anfiteatro_sur'){               // OK
        document.getElementById('titulo').innerHTML = "Anfiteatro Sur";
        sky.setAttribute("src",'#sky_sur_anfiteatro');
        sky.emit('fadein');
        crearBoton(scene, 'retorno_sur_anfiteatro', "#enter", 'hall_sur',1.7, 1.4, 1.7,0, 225, 0);


        document.getElementById('modal_ficha').setAttribute("src",'images/fisica/fichas/1er-anfiteatro-1-so.jpg');
        ficha.style.display = "block";
    }
    // 1º piso: Oficinas Pasillo Ala Norte
    else if (escena == 'sky_primer_hall_norte'){
        document.getElementById('titulo').innerHTML = "sky_primer_hall_norte";
        sky.setAttribute("src",'#sky_primer_hall_norte');
        sky.emit('fadein');
        crearBoton(scene, 'pasillo_norte_ofic_3', "#enter", 'sky_pasillo_norte_ofic_3', -2, 1.3, -0.35, 0, 90, 0);
        crearBoton(scene, 'pasillo_norte_ofic_4', "#enter", 'sky_pasillo_norte_ofic_4', -1.5, 1.3, 1.8,0, 135, 0);
        crearBoton(scene, 'pasillo_norte_flecha_norte', "#arrow", 'sky_pasillo_norte_flecha_norte', 0.4, 0.9, 3, 45, 180, 0);
        crearBoton(scene, 'pasillo_norte_flecha_sur', "#arrow", 'volver_hall', -0.4, 1.2, -3, 0, 0, 0);

        // crearBoton(scene, 'escalera_pasillo_norte', "#ladder_izq", 'segundo_pasillo_norte', -0.6, 1.6, -2, 45, 0, 0);
        // crearBoton(scene, 'flecha_sala_seminario', "#arrow", 'sala_seminario', 3, 1.2, 0.2, 0, -90, 270);

    }
    else if (escena == 'sky_pasillo_norte_ofic_3'){
        document.getElementById('titulo').innerHTML = "sky_pasillo_norte_ofic_3";
        sky.setAttribute("src",'#sky_pasillo_norte_ofic_3');
        sky.emit('fadein');
        crearBoton(scene, 'retorno_norte_ofic_3', "#enter", 'sky_primer_hall_norte',2, 1.3, 3, 0, 180, 0);
    }
    else if (escena == 'sky_pasillo_norte_ofic_4'){
        document.getElementById('titulo').innerHTML = "sky_pasillo_norte_ofic_4";
        sky.setAttribute("src",'#sky_pasillo_norte_ofic_4');
        sky.emit('fadein');
        crearBoton(scene, 'retorno_norte_ofic_4', "#enter", 'sky_primer_hall_norte',-1, 1.2, 2, 0, 180, 0);
    }
    else if (escena == 'sky_pasillo_norte_flecha_norte'){
        document.getElementById('titulo').innerHTML = "sky_pasillo_norte_flecha_norte";
        sky.setAttribute("src",'#sky_pasillo_norte_flecha_norte');
        sky.emit('fadein');

        crearBoton(scene, 'norte_sala_computacion', "#enter", 'sky_sala_computacion',-2.4, 1.2, 0,0, 90, 0);
        crearBoton(scene, 'flecha_sala_seminario', "#arrow", 'sky_sala_seminario',3, 1.2, 0.2,0, -90, 270);
        crearBoton(scene, 'retorno_pasillo_norte_flecha_norte', "#arrow", 'sky_primer_hall_norte',0, 0.8, -3,45, 0, 0);
        crearBoton(scene, 'escalera_pasillo_norte', "#ladder_izq", 'sky_segundo_pasillo_norte',-0.6, 1.6, -2,45, 0, 0);
    }
    // <!-- 1º piso: Fin Ala Norte -->
    else if (escena == 'sky_sala_computacion'){
        document.getElementById('titulo').innerHTML = "sky_sala_computacion";
        sky.setAttribute("src",'#sky_sala_computacion');
        sky.emit('fadein');
        crearBoton(scene, 'retorno_sala_computacion', "#enter", 'sky_pasillo_norte_flecha_norte', -2.5, 1.3, -1.7,0, 90, 0);
    }
    else if (escena == 'sky_sala_seminario'){
        document.getElementById('titulo').innerHTML = "sky_sala_seminario";
        sky.setAttribute("src",'#sky_sala_seminario');
        sky.emit('fadein');
        crearBoton(scene, 'retorno_sala_seminario', "#enter", 'sky_pasillo_norte_flecha_norte', 1.8, 1.5, 1.3, 0, 225, 0);

        document.getElementById('modal_ficha').setAttribute("src",'images/fisica/fichas/1er-sala-de-seminarios.jpg');
        ficha.style.display = "block";
        // console.log("sala seminario");
    }
    //  1º piso: Fin Ala Norte
    // 2º piso
    else if (escena == 'sky_primer_hall_up'){
        document.getElementById('titulo').innerHTML = "sky_primer_hall_up";
        sky.setAttribute("src",'#sky_primer_hall_up');
        sky.emit('fadein');
        crearBoton(scene, 'segundo_pasillo_ascensor_up', "#arrow", 'sky_tercer_piso_ascensor', -0.25, 1.2, 2, 0, 180, 0);
        crearBoton(scene, 'segundo_pasillo_ascensor_down', "#arrow", 'volver_hall', 0.1, 1.2, 2, 0, 180, 180);
        crearBoton(scene, 'segundo_pasillo_sur', "#arrow", 'sky_segundo_pasillo_sur',-3, 0.8, 0,-45, 90, 0);
        crearBoton(scene, 'segundo_pasillo_norte', "#arrow", 'sky_segundo_pasillo_norte',3, 1.2, 0, 0, -90, 0);
        crearBoton(scene, 'oficina_facundo', "#enter", 'sky_oficina_facundo',3.5, 1.2,0.6, 0, -90, 0);
        crearBoton(scene, 'oficina_douglas', "#enter", 'sky_oficina_douglas',3.8, 1.25, 0.3,0, -90, 0);
    }
    else if (escena == 'sky_tercer_piso_ascensor'){
        document.getElementById('titulo').innerHTML = "sky_tercer_piso_ascensor";
        sky.setAttribute("src",'#sky_tercer_piso_ascensor');
        sky.emit('fadein');
        crearBoton(scene, 'tercer_pasillo_ascensor_down', "#arrow", 'sky_primer_hall_up',-0.1, 1.3, -2, 0, 0, 180);
        crearBoton(scene, 'tercer_pasillo_sur', "#arrow", 'sky_tercer_pasillo_sur',3, 1.2, -0.1,45, -90, 0);
        crearBoton(scene, 'tercer_pasillo_norte', "#arrow", 'sky_tercer_pasillo_norte',-3.8, 1.3, 0.2,-45, 90, 0);
        crearBoton(scene, 'tercer_pasillo_salon_facultad', "#enter", 'sky_tercer_pasillo_salon_facultad', 0.6, 0.8, 3, 0, 180, 0);
    }
    else if (escena == 'sky_segundo_pasillo_sur'){
        document.getElementById('titulo').innerHTML = "sky_segundo_pasillo_sur";
        sky.setAttribute("src",'#sky_segundo_pasillo_sur');
        sky.emit('fadein');
        crearBoton(scene, 'segundo_pasillo_sur_der', "#arrow", 'sky_segundo_pasillo_sur_der', -2, 1.2, 0.1, 0, 90, 0);
        crearBoton(scene, 'retorno_segundo_pasillo_sur', "#arrow", 'sky_primer_hall_up', 0, 1.2, -2.5,60, 0, 0);
        crearBoton(scene, 'escalera_segundo_pasillo_sur_down', "#ladder", 'sky_escalera_pasillo_sur', 0.7, 1.15, -2.3, 0, 0, 285);
        crearBoton(scene, 'escalera_segundo_pasillo_sur_up', "#ladder", 'sky_tercer_pasillo_sur', 1.2, 0.8, -1.5, 0, 0, -13);


        document.getElementById('modal_ficha').setAttribute("src",'images/fisica/fichas/2do-sala-postgrados-2-sp.jpg');
        ficha.style.display = "block";
        // console.log("sala seminario");
    }
    else if (escena == 'sky_segundo_pasillo_sur_der'){
        document.getElementById('titulo').innerHTML = "sky_segundo_pasillo_sur_der";
        sky.setAttribute("src",'#sky_segundo_pasillo_sur_der');
        sky.emit('fadein');
        crearBoton(scene, 'retorno_segundo_pasillo_sur_der', "#enter", 'sky_segundo_pasillo_sur', -1.2,1.3,-1.5, 0, 0, 0);
    }
    else if (escena == 'sky_segundo_pasillo_norte'){
        document.getElementById('titulo').innerHTML = "sky_segundo_pasillo_norte";
        sky.setAttribute("src",'#sky_segundo_pasillo_norte');
        sky.emit('fadein');
        crearBoton(scene, 'retorno_segundo_pasillo_norte', "#arrow", 'sky_primer_hall_up', 0.1, 0.8, 2.5, 45, 180, 0);
        crearBoton(scene, 'escalera_segundo_pasillo_norte_up', "#ladder_izq", 'sky_tercer_pasillo_norte', 0.7, 1.2 ,1.8 ,0, 225, 0);
        crearBoton(scene, 'escalera_segundo_pasillo_norte_down', "#ladder_izq", 'sky_pasillo_norte_flecha_norte', 0.7, 1.1, 1,0,180, 90);
        crearBoton(scene, 'segundo_pasillo_norte_izq', "#enter", 'sky_segundo_pasillo_norte_izq', -2.7, 1.5, 0.1,0, 90, 0);
    }
    else if (escena == 'sky_segundo_pasillo_norte_izq'){
        document.getElementById('titulo').innerHTML = "sala 2do pasillo norte izq";
        sky.setAttribute("src",'#sky_segundo_pasillo_norte_izq');
        sky.emit('fadein');
        crearBoton(scene, 'retorno_segundo_pasillo_norte_izq', "#enter", 'sky_segundo_pasillo_norte', 1.3,1.4, -1.3,0, -45, 0);

        document.getElementById('modal_ficha').setAttribute("src",'images/fisica/fichas/2do-sala-postgrados-1-np.jpg');
        ficha.style.display = "block";
    }
    else if (escena == 'sky_oficina_facundo'){
        document.getElementById('titulo').innerHTML = "sky_oficina_facundo";
        sky.setAttribute("src",'#sky_oficina_facundo');
        sky.emit('fadein');
        crearBoton(scene, 'retorno_oficina_facundo', "#enter", 'sky_primer_hall_up', -0.4, 1.5, 1.4, 0, 180, 0);

        document.getElementById('modal_ficha').setAttribute("src",'images/fisica/fichas/2do-oficina-2.jpg');
        ficha.style.display = "block";
        // console.log("sala seminario");
    }
    else if (escena == 'sky_oficina_douglas'){
        document.getElementById('titulo').innerHTML = "sky_oficina_douglas";
        sky.setAttribute("src",'#sky_oficina_douglas');
        sky.emit('fadein');
        crearBoton(scene, 'retorno_oficina_douglas', "#enter", 'sky_primer_hall_up', 0.7, 1.3, 2, 0, 180, 0);

        
        document.getElementById('modal_ficha').setAttribute("src",'images/fisica/fichas/2do-oficina-1.jpg');
        ficha.style.display = "block";
        // console.log("sala seminario");
    }
    // 3º piso
    else if (escena == 'sky_tercer_pasillo_salon_facultad'){
        document.getElementById('titulo').innerHTML = "tercer salon_facultad";
        sky.setAttribute("src",'#sky_tercer_pasillo_salon_facultad');
        sky.emit('fadein');
        crearBoton(scene, 'retorno_tercer_pasillo_salon_facultad', "#enter", 'sky_tercer_piso_ascensor', 3, 0.8, -3, 0, -45, 0);

        document.getElementById('modal_ficha').setAttribute("src",'images/fisica/fichas/3er-sala-de-reuniones-decanatura-np.jpg');
        ficha.style.display = "block";
    }
    else if (escena == 'sky_tercer_pasillo_sur'){
        document.getElementById('titulo').innerHTML = "sky_tercer_pasillo_sur";
        sky.setAttribute("src",'#sky_tercer_pasillo_sur');
        sky.emit('fadein');
        
        crearBoton(scene, 'retorno_tercer_pasillo_sur', "#arrow", 'sky_tercer_piso_ascensor', 0.3, 1.2, 3.2, 60, 180, 0);
        crearBoton(scene, 'escalera_tercer_pasillo_sur', "#ladder", 'sky_segundo_pasillo_sur', -0.4, 1.1, 2.8, 0, 180, 270);
        crearBoton(scene, 'sala_sesiones', "#enter", 'sky_sala_sesiones', 1.3, 1.5, 1.7,0, 180, 0);
    }
    else if (escena == 'sky_sala_sesiones'){
        document.getElementById('titulo').innerHTML = "sky_sala_sesiones";
        sky.setAttribute("src",'#sky_sala_sesiones');
        sky.emit('fadein'); 
        crearBoton(scene, 'retorno_sala_sesiones', "#enter", 'sky_tercer_pasillo_sur', 0.8, 1.4, 1.5, 0, 180, 0);

        document.getElementById('modal_ficha').setAttribute("src",'images/fisica/fichas/3er-sala-de-reuniones-sp.jpg');
        ficha.style.display = "block";
    }
    // Tercer Pasillo Norte
    else if (escena == 'sky_tercer_pasillo_norte'){
        document.getElementById('titulo').innerHTML = "sky_tercer_pasillo_norte";
        sky.setAttribute("src",'#sky_tercer_pasillo_norte');
        sky.emit('fadein');
        crearBoton(scene, 'retorno_tercer_pasillo_norte', "#arrow", 'sky_tercer_piso_ascensor', 3, 1, -0.25, 45, -90, 0);
        crearBoton(scene, 'sala_antonela_monachesi', "#enter", 'sky_sala_antonela_monachesi', -1.6, 1.8, 0.4,0,90,0);
        crearBoton(scene, 'sala_ricardo_amorin', "#enter", 'sky_sala_ricardo_amorin', -0.8, 1.5, -3, 0, 45, 0);
        crearBoton(scene, 'oficina_astrolab', "#enter", 'sky_oficina_astrolab', 2, 1.2, -1, 0 ,-45, 0);
        crearBoton(scene, 'oficina_coordinacion', "#enter", 'sky_oficina_coordinacion', 0.35, 1.4, 3,0, 180, 0);
        crearBoton(scene, 'escalera_tercer_pasillo_norte', "#ladder_izq", 'sky_segundo_pasillo_norte', 2.7, 0.8, -0.8, 0, -90, 90);
    }
    else if (escena == 'sky_oficina_astrolab'){
        document.getElementById('titulo').innerHTML = "sky_oficina_astrolab";
        sky.setAttribute("src",'#sky_oficina_astrolab');
        sky.emit('fadein');
        crearBoton(scene, 'retorno_oficina_astrolab', "#enter", 'sky_tercer_pasillo_norte', -1.6, 1.6, 0.8, 0, 90, 0);
    }
    else if (escena == 'sky_sala_ricardo_amorin'){
        document.getElementById('titulo').innerHTML = "sky_sala_ricardo_amorin";
        sky.setAttribute("src",'#sky_sala_ricardo_amorin');
        sky.emit('fadein');
        crearBoton(scene, 'retorno_sala_ricardo_amorin', "#enter", 'sky_tercer_pasillo_norte',-1, 1.4, -1.3, 0, 45, 0);
    }
    else if (escena == 'sky_sala_antonela_monachesi'){
        document.getElementById('titulo').innerHTML = "sky_sala_antonela_monachesi";
        sky.setAttribute("src",'#sky_sala_antonela_monachesi');
        sky.emit('fadein');
        crearBoton(scene, 'retorno_sala_antonela_monachesi', "#enter", 'sky_tercer_pasillo_norte', 3, 1.2, 1, 0, -90, 0);
    }
    else if (escena == 'sky_oficina_coordinacion'){
        document.getElementById('titulo').innerHTML = "sky_oficina_coordinacion";
        sky.setAttribute("src",'#sky_oficina_coordinacion');
        sky.emit('fadein');
        crearBoton(scene, 'retorno_oficina_coordinacion', "#enter", 'sky_tercer_pasillo_norte', 1.5, 1.6, -1.7, 0, -45, 0);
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

// function ocultarMapas(){
//     var imgs = document.querySelectorAll('img');
//     for (let img of imgs) {
//         img.style.display = "none";
//     }
// }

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