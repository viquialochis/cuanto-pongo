const tecnologias = ['GitHub', 'GitHub Pages', 'VS Code', 'HTML', 'CSS', 'SASS', 'Bootstrap', 'React', 'html2pdf.js'];

export default function Ayuda() {
    return (
        <div className="ayuda">
            <header className="seccion-titulo">
                <span className="etiqueta">Ayuda</span>
                <h1>Cómo utilizar la página</h1>
            </header>

            <div className="acordeon">
                <details open>
                    <summary>Instrucciones</summary>
                    <div className="acordeon-cuerpo">
                        <p>¡Hola amigo! Para empezar a usar nuestra increíble aplicación de repartición de gastos, simplemente sigue estos sencillos pasos:</p>
                        <p>Desde la página de inicio, solo tienes que darle un toque al botón <kbd>CALCULAR</kbd> y así podrás empezar a repartir los gastos. Luego, solo necesitas ingresar el nombre y la cantidad de dinero que aportó cada participante (de ser necesario). Cuando hayas ingresado todos los datos, solo pulsa <kbd>CALCULAR</kbd> para ver los resultados finales y descubrir quién le debe a quién.</p>
                        <p>Si necesitas agregar más participantes, ¡no hay problema! Solo tienes que hacer clic en el botón <kbd>AGREGAR</kbd> y se añadirán más celdas para que todos puedan sumar al gasto total.</p>
                        <p>Pero espera, ¿qué pasa si te emocionas y agregas un registro de más? ¡No te preocupes! Puedes dejarlo vacío o eliminarlo con un simple toque en el botón <kbd>×</kbd>.</p>
                        <p>Y si en algún momento quieres empezar de cero y limpiar todos los registros, solo tienes que presionar el botón <kbd>LIMPIAR</kbd> y ¡tarannn! Todo estará como al principio.</p>
                    </div>
                </details>
                <details>
                    <summary>Datos en pantalla</summary>
                    <div className="acordeon-cuerpo">
                        <p>Debajo de los botones se encuenta <kbd>GASTO TOTAL</kbd> en donde vas a podes ver el total gastado y debajo, en <kbd>POR PERSONA</kbd>, lo que debe aportar cada uno de los participantes.</p>
                        <p>En <kbd>DETALLE DE PAGO</kbd> vas a visualizar quién debe saldar deudas con quién para simplificar los cálculos ;).</p>
                    </div>
                </details>
            </div>

            <h2 className="ayuda-subtitulo">Sobre la página</h2>
            <div className="acordeon">
                <details open>
                    <summary>Tecnologías empleadas</summary>
                    <div className="acordeon-cuerpo">
                        <p>Las tecnologías son las siguientes:</p>
                        <ul className="chips">
                            {tecnologias.map(t => <li key={t}>{t}</li>)}
                        </ul>
                    </div>
                </details>
            </div>
        </div>
    );
}
