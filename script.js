function somar(event) {

   event.preventDefault()

   const numero1Input = document.querySelector("#numero-1")
   const numero2Input = document.querySelector("#numero-2")


   const numero1 = parseFloat(numero1Input.value.replace(",", "."));
   const numero2 = parseFloat(numero2Input.value.replace(",", "."));

  console.log("Número 1:", numero1);
  console.log("Número 2:", numero2);


   if (isNaN(numero1) || isNaN(numero2)) {
    document.querySelector("#resultado").textContent = "Preencha os dois números corretamente.";
    return;
  }



   const resultado = numero1 + numero2

   const paragrafoResultado = document.querySelector("#resultado")
   paragrafoResultado.textContent = `Resultado: ${resultado}`
}
