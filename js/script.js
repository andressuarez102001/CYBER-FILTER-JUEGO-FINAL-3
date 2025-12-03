document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Referencias a los Contenedores (Las pantallas de Login) ---

    
    const pantallaInicio = document.getElementById('pantalla-inicio');
    const btnIniciar = document.getElementById('btn-iniciar');
    const loginStep1 = document.getElementById('login-step-1');
    const loginStep2 = document.getElementById('login-step-2');
    const menu = document.getElementById('menu');
    const aboutScreen = document.getElementById('about-screen');
    const levelsScreen = document.getElementById('levels');
    const configurationScreen = document.getElementById('configuration');
    const lobbyScreen = document.getElementById('lobby');
    const imagenNivel1 = document.getElementById('imagen-nivel-1');
    const nivel1Screen = document.getElementById('nivel-1');
    const imagenNivel2 = document.getElementById('imagen-nivel-2');
    const nivel2Screen = document.getElementById('nivel-2');
    const imagenNivel3 = document.getElementById('imagen-nivel-3');
    const nivel3Screen = document.getElementById('nivel-3');
    const imagenNivel4 = document.getElementById('imagen-nivel-4');
    const nivel4Screen = document.getElementById('nivel-4');
    const imagenNivel5 = document.getElementById('imagen-nivel-5');
    const nivel5Screen = document.getElementById('nivel-5');
    const rankingcreen1 = document.getElementById('ranking1');
    
    const ranking2Screen = document.getElementById('ranking2');
    const ranking3Screen = document.getElementById('ranking3');
    const ranking4Screen = document.getElementById('ranking4');
    const ranking5Screen = document.getElementById('ranking5');   
    const agentesScreen = document.getElementById('agentes-screen'); // <-- ¡NUEVO!
   
    
    






    // --- 2. Referencias a los Botones ---
    const nextStepBtn = document.getElementById('next-step-btn'); // Botón 'CONTINUAR' del Login 1
    const loginBtn = document.getElementById('login-btn'); 
    const menuBackBtn = document.getElementById('menu-back-btn'); // Botón 'VOLVER AL INICIO' del Menú
    const aboutBtn = document.getElementById('about-btn'); // Botón 'DONACIONES/SOBRE NOSOTROS' del Menú
    const aboutBackBtn2 = document.getElementById('about-continue-btn'); // Botón 'VOLVER AL MENÚ' de la pantalla 'Sobre Nosotros' 
    const levelsBtn = document.getElementById('levels-btn'); //boton 'NIVELES' del menu
    const levelsBackBtn = document.getElementById('menu-back'); //boton volver al menu desde niveles
    const confiBtn = document.getElementById('conf-btn'); //boton 'CONFIGURACION' del menu
    const confiBackBtn = document.getElementById('configuration-back-btn'); //boton volver al menu desde configuracion
    const levelOneBtn = document.getElementById('level-one'); //boton nivel 1
    const lobbyBtn = document.getElementById('lobby-btn'); // boton de menu en el lobby
    const rankingBtn = document.getElementById('ranking-btn'); //boton de ranking en el menu
    const botonatras = document.getElementById('boton-atras'); //boton volver al menu desde ranking
    const continuarNivel1Btn = document.getElementById('continuar-al-nivel'); //boton continuar nivel 1 imagen
    const iniciarnivel1btn = document.getElementById('continuar-nivel-1'); //boton iniciar nivel 1
    const continuarNivel2Btn = document.getElementById('continuarbtn2'); //boton continuar nivel 2 imagen
    const iniciarnivel2btn = document.getElementById('continuar-nivel-2'); //boton iniciar nivel 2
    const continuarNivel3Btn = document.getElementById('continuarbtn3'); //boton continuar nivel 3 imagen
    const iniciarnivel3btn = document.getElementById('continuar-nivel-3'); //boton iniciar nivel 3
    const continuarNivel4Btn = document.getElementById('continuarbtn4'); //boton continuar nivel 4 imagen
    const iniciarnivel4btn = document.getElementById('continuar-nivel-4'); //boton iniciar nivel 4
    const continuarNivel5Btn = document.getElementById('continuarbtn5'); //boton continuar nivel 5 imagen
    const iniciarnivel5btn = document.getElementById('continuar-nivel-5'); //boton iniciar nivel 5
    const rankingBackBtn = document.getElementById('continuarbtnRanking'); //boton volver al menu desde ranking
    const rankBtn1 = document.getElementById('rank-btn'); // boton pagina 1 ranking
    const rankiBtn1 = document.getElementById('ranki-btn1'); // boton pagina 2 ranking
    const rankBtn2 = document.getElementById('rank-btn2'); // boton pagina 2 ranking
    const rankiBtn2 = document.getElementById('ranki-btn2'); // boton pagina 3 ranking
    const rankBtn3 = document.getElementById('rank-btn3'); // boton pagina 3 ranking
    const rankiBtn3 = document.getElementById('ranki-btn3'); // boton pagina 4 ranking
    const rankBtn4 = document.getElementById('rank-btn4');
    const rankiBtn4 = document.getElementById('ranki-btn4'); // boton pagina 4 ranking
    const rankBtn5 = document.getElementById('rank-btn5'); // boton pagina 5 ranking
    const agentesBtn = document.getElementById('agentes-btn'); // <-- ¡NUEVO!
    const agentesBackBtn = document.getElementById('agentes-back-btn'); // <-- ¡NUEVO!






    // --- 3. Referencias a los Inputs ---
    const usernameInput = document.getElementById('username-input');


 

    //Boton iniciar en pantalla de inicio
     if (btnIniciar) {
        btnIniciar.addEventListener('click', () => {
            pantallaInicio.classList.add('hidden');
            loginStep1.classList.remove('hidden');
        });
    }

    // logica del login 1 a login 2

    if (nextStepBtn) {
        nextStepBtn.addEventListener('click', () => {
            const username = usernameInput.value.trim();
            
            if (username.length > 3) {
               
                localStorage.setItem('agentName', username); 
               
                loginStep1.classList.add('hidden');
                loginStep2.classList.remove('hidden');
            } else {
                alert("ERROR DE ACCESO: El nombre de agente debe tener al menos 4 caracteres.");
            }
        });
    }

    


    // logica del LOGIN 2 al MENU
    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            loginStep2.classList.add('hidden');
            menu.classList.remove('hidden');
            
        });
    }


    // regresar al login 1

    if (menuBackBtn) {
        menuBackBtn.addEventListener('click', () => {
            menu.classList.add('hidden');
            loginStep1.classList.remove('hidden');
        });
    }


 // donaciones o sobre nosotros

 if (aboutBtn) {
    aboutBtn.addEventListener('click', () => {
        menu.classList.add('hidden');
        aboutScreen.classList.remove('hidden');
    });

 }


    // regresar al menu desde sobre nosotros
    if (aboutBackBtn2) {
        aboutBackBtn2.addEventListener('click', () => {
            aboutScreen.classList.add('hidden');
            menu.classList.remove('hidden');
        });
    }



    if (levelsBtn) {
        levelsBtn.addEventListener('click', () => {
            menu.classList.add('hidden');
            levelsScreen.classList.remove('hidden');
        });
    }



    if (levelsBackBtn) {
        levelsBackBtn.addEventListener('click', () => {
            levelsScreen.classList.add('hidden');
            menu.classList.remove('hidden');
        });
    }

        if (confiBtn) {
        confiBtn.addEventListener('click', () => {
            menu.classList.add('hidden');
            configurationScreen.classList.remove('hidden');
        });
    }

    if (confiBackBtn) {
        confiBackBtn.addEventListener('click', () => {
            configurationScreen.classList.add('hidden');
            menu.classList.remove('hidden');
        });
    }



    if (levelOneBtn) {
        levelOneBtn.addEventListener('click', () => {
            levelsScreen.classList.add('hidden');
            lobbyScreen.classList.remove('hidden');
        });
    }

    if (lobbyBtn) {
        lobbyBtn.addEventListener('click', () => {
            lobbyScreen.classList.add('hidden');
            menu.classList.remove('hidden');
        });
    }



   if (continuarNivel1Btn) {
        continuarNivel1Btn.addEventListener('click', () => {
            lobbyScreen.classList.add('hidden');
            imagenNivel1.classList.remove('hidden');
        });

    }


    if (iniciarnivel1btn) {
        iniciarnivel1btn.addEventListener('click', () => {
            imagenNivel1.classList.add('hidden');
            nivel1Screen.classList.remove('hidden');
           
        });
    }

  
    if (continuarNivel2Btn) {
        continuarNivel2Btn.addEventListener('click', () => {
            nivel1Screen.classList.add('hidden');
            imagenNivel2.classList.remove('hidden');
        });
    }


    if (iniciarnivel2btn) {
        iniciarnivel2btn.addEventListener('click', () => {
            imagenNivel2.classList.add('hidden');
            nivel2Screen.classList.remove('hidden');
        });
    }


    if (continuarNivel3Btn) {
        continuarNivel3Btn.addEventListener('click', () => {
            nivel2Screen.classList.add('hidden');
            imagenNivel3.classList.remove('hidden');
        });
    }



    if (iniciarnivel3btn) {
        iniciarnivel3btn.addEventListener('click', () => {
            imagenNivel3.classList.add('hidden');
            nivel3Screen.classList.remove('hidden');
        });
    }




    if (continuarNivel4Btn) {
        continuarNivel4Btn.addEventListener('click', () => {
            nivel3Screen.classList.add('hidden');
            imagenNivel4.classList.remove('hidden');
        });
    }




    if (iniciarnivel4btn) {
        iniciarnivel4btn.addEventListener('click', () => {
            imagenNivel4.classList.add('hidden');
            nivel4Screen.classList.remove('hidden');
        });
    }





    if (continuarNivel5Btn) {
        continuarNivel5Btn.addEventListener('click', () => {
            nivel4Screen.classList.add('hidden');
            imagenNivel5.classList.remove('hidden');
        });
    }




    if (iniciarnivel5btn) {
        iniciarnivel5btn.addEventListener('click', () => {
            imagenNivel5.classList.add('hidden');
            nivel5Screen.classList.remove('hidden');
        });
    }

    if (rankingBackBtn) {
        rankingBackBtn.addEventListener('click', () => {
            nivel5Screen.classList.add('hidden');
            rankingcreen1.classList.remove('hidden');
        });
    }

    if (rankingBtn) {
        rankingBtn.addEventListener('click', () => {
            menu.classList.add('hidden');
            agentesScreen.classList.add('hidden');
            rankingcreen1.classList.remove('hidden');
            
        });
    }
    
    // ranking navigation buttons

    if (rankBtn1) {
        rankBtn1.addEventListener('click', () => {
            rankingcreen1.classList.add('hidden');
            ranking2Screen.classList.remove('hidden');
        });
    }

    if (rankiBtn1) {
        rankiBtn1.addEventListener('click', () => {
            ranking2Screen.classList.add('hidden');
            rankingcreen1.classList.remove('hidden');
        });
    }
    if (rankBtn2) {
        rankBtn2.addEventListener('click', () => {
            ranking2Screen.classList.add('hidden');
            ranking3Screen.classList.remove('hidden');
        });
    }

    if (rankiBtn2) {
        rankiBtn2.addEventListener('click', () => {
            ranking3Screen.classList.add('hidden');
            ranking2Screen.classList.remove('hidden');
        });
    }
    if (rankBtn3) {
        rankBtn3.addEventListener('click', () => {
            ranking3Screen.classList.add('hidden');
            ranking4Screen.classList.remove('hidden');
        });
    }

    if (rankiBtn3) {
        rankiBtn3.addEventListener('click', () => {
            ranking4Screen.classList.add('hidden');
            ranking3Screen.classList.remove('hidden');
        });
    }

    if (rankBtn4) {
        rankBtn4.addEventListener('click', () => {
            ranking4Screen.classList.add('hidden');
            ranking5Screen.classList.remove('hidden');
        });
    }

    if (rankiBtn4) {
        rankiBtn4.addEventListener('click', () => {
            ranking5Screen.classList.add('hidden');
            ranking4Screen.classList.remove('hidden');
        });
    }

    if (rankBtn5) {
        rankBtn5.addEventListener('click', () => {
            ranking5Screen.classList.add('hidden');
            lobbyScreen.classList.remove('hidden');
        });
    }


    if (agentesBtn) {
        agentesBtn.addEventListener('click', () => {
            lobbyScreen.classList.add('hidden');
            agentesScreen.classList.remove('hidden');
        });
    }



    if (agentesBackBtn) {
        agentesBackBtn.addEventListener('click', () => {
            agentesScreen.classList.add('hidden');
            lobbyScreen.classList.remove('hidden');
        });
    }   


















//Logica para iniciar la musica

    const audio = document.getElementById('musicaFondo');
    
    function activarMusica() {
        audio.muted = false; 

        audio.play().catch(error => {
            console.error("La reproducción de audio fue bloqueada:", error);
        });
        document.removeEventListener('click', activarMusica);
    }
    document.addEventListener('click', activarMusica, { once: true });














































});


// LOGICA DEL CHAT INTERNO DEL JUEGO

function sendMessage() {
  const input = document.getElementById("chat-input");
  const messages = document.getElementById("chat-messages");

  if (input.value.trim() !== "") {
    const msg = document.createElement("div");
    msg.textContent = input.value;
    messages.appendChild(msg);
    input.value = "";
  }
}











// LOGICA DE LA MUSICA DE FONDO


const musica = document.getElementById('musicaFondo');
const VOLUMEN = 0.5;

function iniciarMusica() {
    musica.volume = VOLUMEN; 
    musica.play()
        .catch(error => {
            console.error("Error al iniciar la música:", error);
        });
}















// FUNCIÓN LOGIN UNIFICADA




function login() {
   
    iniciarMusica(); 

    // 2. OBTENER Y VALIDAR EL USERNAME
    const usernameInput = document.getElementById('username-input').value.trim();
    const loginStep1 = document.getElementById('login-step-1');
    const loginStep2 = document.getElementById('login-step-2');
    
    if (usernameInput.length > 3) {
        
       
        sessionStorage.setItem('usuario', usernameInput); 
        
      
        mostrarUser(); 

        
        loginStep1.classList.add('hidden');
        loginStep2.classList.remove('hidden');

    } else {
        alert("ERROR DE ACCESO: El nombre de agente debe tener al menos 4 caracteres.");
    }
}



function mostrarUser() {
    const nombre = sessionStorage.getItem("usuario");
    
    if (nombre) {
       
        if (document.getElementById("nombre-usuario")) {
             document.getElementById("nombre-usuario").textContent = nombre;
        }
       
       
        for (let i = 2; i <= 6; i++) {
            const id = "nombre-usuario" + i;
            if (document.getElementById(id)) {
                document.getElementById(id).textContent = nombre;
            }
        }
    }
}


window.onload = function() {
    mostrarUser(); 
};

















// LOGICA DE TODOS LOS NIVELES

// NIVEL 1











