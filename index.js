const hora = new Date().getHours();

if (hora >= 6 && hora < 18) {
  console.log("Bom dia!");
} else {
  console.log("Boa noite!");
}
