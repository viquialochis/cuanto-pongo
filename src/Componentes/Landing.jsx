import React from 'react';
import { NavLink } from "react-router-dom";

const pasos = [
    { n: '1', titulo: 'Anotá quiénes son', texto: 'Sumá a cada persona que participó del gasto.' },
    { n: '2', titulo: 'Cargá cuánto puso cada uno', texto: 'Si alguien no puso nada, dejalo en blanco.' },
    { n: '3', titulo: 'Listo, a saldar', texto: 'Te decimos quién le paga a quién, con la menor cantidad de transferencias.' },
];

const ejemplo = [
    { nombre: 'Ana', monto: '$12.000', color: 'verde' },
    { nombre: 'Juan', monto: '$0', color: 'durazno' },
    { nombre: 'Sofi', monto: '$4.500', color: 'lila' },
    { nombre: 'Martu', monto: '$1.500', color: 'verde' },
];

function TarjetaEjemplo() {
    return (
        <div className="ejemplo" aria-hidden="true">
            <div className="ejemplo-ticket">
                <div className="ejemplo-cabecera">
                    <span>🔥 Asado del sábado</span>
                    <span className="ejemplo-total">$18.000</span>
                </div>
                <ul>
                    {ejemplo.map(p => (
                        <li key={p.nombre}>
                            <span className={`avatar avatar-chico avatar-${p.color}`}>{p.nombre[0]}</span>
                            <span className="ejemplo-nombre">{p.nombre}</span>
                            <span className="ejemplo-monto">{p.monto}</span>
                        </li>
                    ))}
                </ul>
                <div className="ejemplo-cada-uno">
                    <span>Cada uno</span>
                    <strong>$4.500</strong>
                </div>
            </div>
            <div className="ejemplo-burbuja ejemplo-burbuja-1">
                <strong>Juan</strong> → Ana <span>$4.500</span>
            </div>
            <div className="ejemplo-burbuja ejemplo-burbuja-2">
                <strong>Martu</strong> → Ana <span>$3.000</span>
            </div>
        </div>
    );
}

export default function Landing() {
    return (
        <div className="landing">
            <section className="hero">
                <div className="hero-texto">
                    <span className="etiqueta">Asados · viajes · regalos · cumpleaños</span>
                    <h1>Si dudás de las cuentas de tus amigos, <em>hacelas acá.</em></h1>
                    <p className="hero-bajada">
                        Cargá lo que puso cada uno y en segundos sabés cuánto le toca a cada persona y quién le debe a quién.
                    </p>
                    <div className="hero-acciones">
                        <NavLink className="boton boton-principal boton-grande" to="/cuanto-pongo/calcular">
                            Calcular ahora →
                        </NavLink>
                        <NavLink className="boton boton-fantasma boton-grande" to="/cuanto-pongo/ayuda">
                            ¿Cómo funciona?
                        </NavLink>
                    </div>
                </div>
                <TarjetaEjemplo />
            </section>

            <section className="pasos">
                {pasos.map(p => (
                    <div className="paso" key={p.n}>
                        <span className="paso-numero">{p.n}</span>
                        <h3>{p.titulo}</h3>
                        <p>{p.texto}</p>
                    </div>
                ))}
            </section>

            <section className="banda">
                <div className="banda-texto">
                    <h2>Nada de “después vemos”.</h2>
                    <p>Dividí en partes iguales sin calculadora, sin planillas y sin discusiones.</p>
                </div>
                <NavLink className="boton boton-claro boton-grande" to="/cuanto-pongo/calcular">Empezar →</NavLink>
            </section>
        </div>
    );
}
