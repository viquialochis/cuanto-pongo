/* eslint-disable no-eval */
import React, { useState } from 'react';

// Ventana de aviso (reemplaza al Modal de react-bootstrap, mismo comportamiento)
function Aviso({ show, titulo, onClose, children }) {
  if (!show) return null;
  return (
    <div className="aviso-fondo" onClick={onClose}>
      <div className="aviso" role="alertdialog" aria-modal="true" aria-label={titulo} onClick={(e) => e.stopPropagation()}>
        <span className="aviso-icono" aria-hidden="true">!</span>
        <h3>{titulo}</h3>
        <p>{children}</p>
        <button className="boton boton-principal" onClick={onClose} autoFocus>Cerrar</button>
      </div>
    </div>
  );
}

function CalculadorGastos() {
  const [participantes, setParticipantes] = useState([{ nombre: '', monto: '' }]);
  const [promedio, setPromedio] = useState(0);
  const [totalMonto, setTotalMonto] = useState(0);
  const [resultado, setResultado] = useState([]);
  const [showAlert, setShowAlert] = useState(false);
  const [mostrarResultados, setMostrarResultados] = useState(false);
  const [errorNombreRepetido, setErrorNombreRepetido] = useState(false);
  const [errorMontoNegativo, setErrorMontoNegativo] = useState(false);
 

  // Agregar un nuevo participante
  const handleAddParticipante = () => {
    // Verificar si el último participante tiene un nombre vacío
    const ultimoParticipante = participantes[participantes.length - 1];
    if (ultimoParticipante.nombre.trim() === '') {
      setShowAlert(true); // Mostrar error si el último participante tiene un nombre vacío
      return; // No agregar un nuevo participante
    }
  
    // Agregar un nuevo participante si el último tiene un nombre válido
    setParticipantes([...participantes, { nombre: '', monto: '' }]);
  };

  // Cambiar el nombre de un participante
  const handleCambiarNombre = (index, newNombre) => {
    // Actualizar el nombre en tiempo real
    const actualizacionParticipantes = [...participantes];
    actualizacionParticipantes[index].nombre = newNombre;
    setParticipantes(actualizacionParticipantes);
  };

  const handleValidarNombre = (index, newNombre) => {
    // Validar si el nombre está vacío
    if (newNombre.trim() === '') {
      setShowAlert(true); 
      return false; 
    }
  
    // Validar si el nombre ya existe
    const nombreRepetido = participantes.some(
      (participante, i) =>
        i !== index && participante.nombre.toLowerCase() === newNombre.toLowerCase()
    );
  
    if (nombreRepetido) {
      setErrorNombreRepetido(true); 
      return false; 
    }
    setShowAlert(false);
    setErrorNombreRepetido(false);
    return true; 
  };

  const handleEliminarParticipante = (index) => {
    if (participantes.length > 1) {
      const actualizacionParticipantes = [...participantes];
      actualizacionParticipantes.splice(index, 1);
      setParticipantes(actualizacionParticipantes);
    }
    if (participantes.length === 1) {
      setParticipantes([{ nombre: '', monto: '' }]);
    }
  };

  const handleCambiarMonto = (index, newMonto) => {
    const actualizacionParticipantes = [...participantes];
    actualizacionParticipantes[index].monto = newMonto;
    setParticipantes(actualizacionParticipantes);
  };

  const handleCambiarMontoValidado = (index, value) => {
    // Permitir expresiones matemáticas
    const regex = /^[0-9+\-*/.()\s]*$/; // Expresión regular para números, operadores y paréntesis
    if (regex.test(value)) {
      // Validar si el valor es un número negativo
      if (value.startsWith('-')) {
        setErrorMontoNegativo(true); // Mostrar error si el número es negativo
        return;
      }
      handleCambiarMonto(index, value);
    }
  };

  const calcularResultadoExpresion = (expresion) => {
    try {
      // Calcular el resultado de la expresión
      const resultado = eval(expresion);
      if (isNaN(resultado) || resultado < 0) {
        return ''; // Devolver vacío si no es un número válido o es menor a 0
      }
      return resultado;
    } catch (error) {
      return ''; // Devolver vacío si hay un error en la expresión
    }
  };

  const handleBlurMonto = (index) => {
    const participante = participantes[index];
    if (participante.monto) {
      const resultadoCalculado = calcularResultadoExpresion(participante.monto);
      if (resultadoCalculado !== '' && !isNaN(resultadoCalculado)) { // Verificar que sea un número válido
        if (resultadoCalculado < 0) {
          setErrorMontoNegativo(true); // Mostrar error si el resultado es menor a 0
        } else {
          setErrorMontoNegativo(false); // Limpiar el error si el resultado es válido
          handleCambiarMonto(index, resultadoCalculado.toString()); // Convertir a string solo si es válido
        }
      } else {
        setErrorMontoNegativo(true); // Mostrar error si la expresión no es válida
      }
    }
  };

  const handleCalculate = () => {
    // Evaluar los montos antes de calcular
    const participantesActualizados = participantes.map((participante) => {
      const montoCalculado = calcularResultadoExpresion(participante.monto);
      return {
        ...participante,
        monto: montoCalculado !== '' ? montoCalculado.toString() : participante.monto, // Actualizar el monto si es válido
      };
    });

    const nombresValidos = participantesActualizados.every(
      (participante, index) => handleValidarNombre(index, participante.nombre)
    );
  
    if (!nombresValidos) {
      return; // Detener el cálculo si hay nombres vacíos o repetidos
    }

    // Filtrar participantes con nombre o monto válido
    const participantesFiltrados = participantesActualizados.filter(
      (participante) => participante.nombre !== '' || participante.monto !== ''
    );

    // // Verificar si hay participantes sin nombre pero con monto
    // const participanteSinNombre = participantesFiltrados.find(
    //   (participante) => participante.nombre === '' && participante.monto !== ''
    // );
    // if (participanteSinNombre) {
    //   setShowAlert(true);
    //   return;
    // }

    // Calcular el total
    const total = participantesFiltrados.reduce(
      (acum, participante) => acum + parseFloat(participante.monto || 0),
      0
    );
    setTotalMonto(total);

    // Calcular el promedio
    const montoPromedio =
      participantesFiltrados.length > 0 ? total / participantesFiltrados.length : 0;
    setPromedio(montoPromedio);

    // Calcular quién debe pagar a quién
    const pagos = participantesFiltrados.map((participante) => ({
      nombre: participante.nombre,
      debe: parseFloat(participante.monto || 0) - montoPromedio,
    }));

    const deudores = pagos.filter((amigo) => amigo.debe <= 0);
    const recibenDinero = pagos.filter((amigo) => amigo.debe > 0);

    deudores.sort((a, b) => a.debe - b.debe);
    recibenDinero.sort((a, b) => b.debe - a.debe);

    const transacciones = [];

    deudores.forEach((deudor) => {
      recibenDinero.forEach((acreedor) => {
        const montoTransferir = Math.min(Math.abs(deudor.debe), acreedor.debe);
        if (montoTransferir > 0) {
          transacciones.push({
            deudor: deudor.nombre,
            acreedor: acreedor.nombre,
            cantidad: montoTransferir,
          });
          deudor.debe += montoTransferir;
          acreedor.debe -= montoTransferir;
        }
      });
    });

    setResultado(transacciones);
    setMostrarResultados(true);
  };

  const handleLimpiar = () => {
    setParticipantes([{ nombre: '', monto: '' }]);
    setPromedio(0);
    setTotalMonto(0);
    setResultado([]);
    setMostrarResultados(false);
  };

  const conMayuscula = (s) => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
  const inicial = (s) => (s.trim().charAt(0) || '?').toUpperCase();

  return (
    <div className="calculadora">
      <Aviso show={errorNombreRepetido} titulo="Nombre repetido" onClose={() => setErrorNombreRepetido(false)}>
        ¡El nombre ya existe! Ponele un apodito ;)
      </Aviso>
      <Aviso show={showAlert} titulo="Falta un nombre" onClose={() => setShowAlert(false)}>
        Por favor, ingrese un nombre para todos los participantes.
      </Aviso>
      <Aviso show={errorMontoNegativo} titulo="Monto inválido" onClose={() => setErrorMontoNegativo(false)}>
        El monto no puede ser menor a 0. Por favor, ingrese un valor válido.
      </Aviso>

      <header className="seccion-titulo">
        <span className="etiqueta">Calculadora</span>
        <h1>¿Cuánto pone cada uno?</h1>
        <p>Cargá quién participó y cuánto gastó. Del resto nos ocupamos nosotros.</p>
      </header>

      <div className="calc-grilla">
        <section className="tarjeta">
          <div className="tarjeta-cabecera">
            <h2>Participantes</h2>
            <span className="contador">{participantes.length}</span>
          </div>

          <div className="fila fila-titulos" aria-hidden="true">
            <span />
            <span>Nombre</span>
            <span>Monto</span>
            <span />
          </div>

          <ul className="lista-participantes">
            {participantes.map((participante, index) => (
              <li key={index} className="fila">
                <span className="avatar" aria-hidden="true">{inicial(participante.nombre)}</span>
                <input
                  type="text"
                  className="campo"
                  placeholder="Nombre"
                  aria-label={`Nombre de la persona ${index + 1}`}
                  value={participante.nombre}
                  onChange={(e) => handleCambiarNombre(index, e.target.value)}
                  onBlur={(e) => handleValidarNombre(index, e.target.value)}
                />
                <div className="campo-monto">
                  <span>$</span>
                  <input
                    type="text"
                    className="campo"
                    placeholder="Acá podés sumar"
                    aria-label={`Monto de la persona ${index + 1}`}
                    value={participante.monto}
                    onChange={(e) => handleCambiarMontoValidado(index, e.target.value)}
                    onBlur={() => handleBlurMonto(index)} // Calcular al salir del campo
                  />
                </div>
                <button className="boton-icono" onClick={() => handleEliminarParticipante(index)} aria-label="Eliminar persona" title="Eliminar">
                  ×
                </button>
              </li>
            ))}
          </ul>

          <p className="nota">💡 En el monto podés sumar varios gastos, por ejemplo <code>1500+300+250</code>. Se calcula solo al salir del cuadro.</p>

          <div className="acciones">
            <button className="boton boton-suave" onClick={handleAddParticipante}>+ Agregar</button>
            <button className="boton boton-fantasma" onClick={handleLimpiar}>Limpiar</button>
            <button className="boton boton-principal boton-calcular" onClick={handleCalculate}>Calcular</button>
          </div>
        </section>

        <section className="tarjeta tarjeta-resultado">
          <div className="totales">
            <div className="total">
              <span className="total-etiqueta">Gasto total</span>
              <span className="total-valor">{mostrarResultados ? `$${totalMonto.toFixed(2)}` : '—'}</span>
            </div>
            <div className="total total-destacado">
              <span className="total-etiqueta">Cada uno</span>
              <span className="total-valor">{mostrarResultados ? `$${promedio.toFixed(2)}` : '—'}</span>
            </div>
          </div>

          <h2 className="detalle-titulo">Detalle de pago</h2>
          {resultado.length > 0 ? (
            <ul className="lista-pagos">
              {resultado.map((transaccion, index) => (
                <li key={index} className="pago" style={{ animationDelay: `${index * 60}ms` }}>
                  <div className="pago-personas">
                    <span className="avatar avatar-chico avatar-debe">{inicial(transaccion.deudor)}</span>
                    <span className="pago-texto">
                      <strong>{conMayuscula(transaccion.deudor)}</strong> debe pagar a <strong>{conMayuscula(transaccion.acreedor)}</strong>
                    </span>
                  </div>
                  <span className="pago-monto">${Math.abs(transaccion.cantidad).toFixed(2)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="vacio">
              {mostrarResultados
                ? '🎉 ¡Están todos a mano! Nadie le debe nada a nadie.'
                : 'Acá vas a ver quién le paga a quién cuando toques Calcular.'}
            </p>
          )}
        </section>
      </div>
    </div>
  );
}

export default CalculadorGastos;
