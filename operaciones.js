const fs = require('fs')

function escribirCitas (nombreArchivo, citas) {
  fs.writeFileSync(nombreArchivo, JSON.stringify(citas), 'utf8')
}

function leerCitas (nombreArchivo) {
  if (fs.existsSync(nombreArchivo)) {
    const contenido = fs.readFileSync(nombreArchivo, 'utf8')
    return JSON.parse(contenido)
  }
  return []
}

function registrar (nombreArchivo, nombre, edad, tipoAnimal, colorAnimal, enfermedad) {
  const citas = leerCitas(nombreArchivo)
  citas.push({ nombre, edad, tipoAnimal, colorAnimal, enfermedad })
  escribirCitas(nombreArchivo, citas)
}

function leer (nombreArchivo) {
  const citas = leerCitas(nombreArchivo)
  console.log(citas)
}

module.exports = { registrar, leer }
