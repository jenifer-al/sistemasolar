

        // 1. La base del programa: El Array de tareas (FUERA de las funciones)
        let solar = [
          "Mercurio",
          "Venus",
          "Tierra",
           "Marte",
           "Jupiter",
          "Saturno",
          "Nectuno",
           "pluton",

        ];



        function sistema(){ 
    // El bucle ocurre al pulsar el botón
    for (let planeta of solar) 
        console.log(planeta);

        // Mensaje en la pantalla para que el usuario sepa que ha pasado algo
    document.getElementById("resultado").innerHTML = "Planetas mostrados en la consola (Pulsa F12)";
};


    