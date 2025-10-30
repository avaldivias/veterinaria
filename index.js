const { registrar, leer } = require('./operaciones.js')

const nombreArchivo = 'citas.json'

const parametros = process.argv

const operacion = parametros[2]

if (operacion === 'REGISTRAR') {
  registrar(
    nombreArchivo,
    parametros[3],
    parametros[4],
    parametros[5],
    parametros[6],
    parametros[7]
  )
}

if (operacion === 'LEER') {
  leer(nombreArchivo)
}
