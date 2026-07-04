<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Iglesia - Aplicación</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            padding: 20px;
        }

        .container {
            max-width: 1200px;
            margin: 0 auto;
        }

        header {
            text-align: center;
            color: white;
            margin-bottom: 30px;
        }

        header h1 {
            font-size: 2.5em;
            margin-bottom: 10px;
        }

        .tabs {
            display: flex;
            gap: 10px;
            margin-bottom: 20px;
            flex-wrap: wrap;
            justify-content: center;
        }

        .tab-btn {
            padding: 12px 25px;
            border: none;
            background: rgba(255, 255, 255, 0.2);
            color: white;
            border-radius: 25px;
            cursor: pointer;
            font-size: 1em;
            font-weight: 600;
            transition: all 0.3s ease;
        }

        .tab-btn:hover {
            background: rgba(255, 255, 255, 0.3);
            transform: translateY(-2px);
        }

        .tab-btn.active {
            background: white;
            color: #667eea;
        }

        .content {
            display: none;
            animation: fadeIn 0.3s ease;
        }

        .content.active {
            display: block;
        }

        @keyframes fadeIn {
            from {
                opacity: 0;
                transform: translateY(10px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        /* === TEMA DEL DÍA === */
        .tema-card {
            background: white;
            border-radius: 15px;
            padding: 30px;
            margin-bottom: 20px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        }

        .tema-card h2 {
            color: #667eea;
            margin-bottom: 15px;
            font-size: 1.8em;
        }

        .tema-card .libro {
            color: #764ba2;
            font-weight: 600;
            font-size: 1.1em;
            margin-bottom: 10px;
        }

        .tema-card .contenido {
            color: #333;
            line-height: 1.8;
            font-size: 1.05em;
        }

        /* === CALENDARIO === */
        .calendar-container {
            background: white;
            border-radius: 15px;
            padding: 20px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        }

        .calendar-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
        }

        .calendar-header button {
            background: #667eea;
            color: white;
            border: none;
            padding: 10px 15px;
            border-radius: 8px;
            cursor: pointer;
            font-size: 1em;
            transition: 0.3s;
        }

        .calendar-header button:hover {
            background: #764ba2;
        }

        .calendar-header h3 {
            color: #333;
            font-size: 1.5em;
        }

        .weekdays {
            display: grid;
            grid-template-columns: repeat(7, 1fr);
            gap: 10px;
            margin-bottom: 10px;
        }

        .weekday {
            text-align: center;
            font-weight: 600;
            color: #667eea;
            padding: 10px;
        }

        .days {
            display: grid;
            grid-template-columns: repeat(7, 1fr);
            gap: 10px;
        }

        .day {
            aspect-ratio: 1;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 8px;
            cursor: pointer;
            background: #f0f0f0;
            transition: all 0.3s;
            font-weight: 500;
        }

        .day:hover {
            background: #e0e0e0;
        }

        .day.today {
            background: #667eea;
            color: white;
            font-weight: bold;
        }

        .day.other-month {
            color: #ccc;
        }

        .day.event {
            border: 2px solid #ff6b6b;
        }

        /* === ANUNCIOS === */
        .anuncios-container {
            display: grid;
            gap: 20px;
        }

        .anuncio-card {
            background: white;
            border-radius: 15px;
            padding: 25px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
            border-left: 5px solid #667eea;
            transition: all 0.3s ease;
        }

        .anuncio-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
        }

        .anuncio-card.importante {
            border-left-color: #ff6b6b;
        }

        .anuncio-card.evento {
            border-left-color: #51cf66;
        }

        .anuncio-header {
            display: flex;
            justify-content: space-between;
            align-items: start;
            margin-bottom: 10px;
        }

        .anuncio-card h3 {
            color: #333;
            font-size: 1.3em;
            margin: 0;
        }

        .anuncio-badge {
            display: inline-block;
            padding: 5px 15px;
            border-radius: 20px;
            font-size: 0.8em;
            font-weight: 600;
        }

        .badge-importante {
            background: #ffe0e0;
            color: #ff6b6b;
        }

        .badge-evento {
            background: #e0ffe0;
            color: #51cf66;
        }

        .badge-general {
            background: #e0e7ff;
            color: #667eea;
        }

        .anuncio-fecha {
            color: #999;
            font-size: 0.9em;
            margin-bottom: 15px;
        }

        .anuncio-contenido {
            color: #555;
            line-height: 1.6;
        }

        /* === FORMULARIO === */
        .form-section {
            background: white;
            border-radius: 15px;
            padding: 30px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
            margin-bottom: 20px;
        }

        .form-group {
            margin-bottom: 20px;
        }

        .form-group label {
            display: block;
            color: #333;
            font-weight: 600;
            margin-bottom: 8px;
        }

        .form-group input,
        .form-group textarea,
        .form-group select {
            width: 100%;
            padding: 12px;
            border: 2px solid #e0e0e0;
            border-radius: 8px;
            font-size: 1em;
            font-family: inherit;
            transition: 0.3s;
        }

        .form-group textarea {
            resize: vertical;
            min-height: 120px;
        }

        .form-group input:focus,
        .form-group textarea:focus,
        .form-group select:focus {
            outline: none;
            border-color: #667eea;
            box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
        }

        .btn-submit {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border: none;
            padding: 12px 30px;
            border-radius: 8px;
            cursor: pointer;
            font-size: 1em;
            font-weight: 600;
            transition: all 0.3s;
        }

        .btn-submit:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 20px rgba(102, 126, 234, 0.3);
        }

        @media (max-width: 768px) {
            header h1 {
                font-size: 1.8em;
            }

            .tabs {
                gap: 5px;
            }

            .tab-btn {
                padding: 10px 15px;
                font-size: 0.9em;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <header>
            <h1>⛪ Mi Iglesia</h1>
            <p>Bienvenido a nuestra comunidad de fe</p>
        </header>

        <div class="tabs">
            <button class="tab-btn active" onclick="showTab('tema')">📖 Tema del Día</button>
            <button class="tab-btn" onclick="showTab('calendario')">📅 Calendario</button>
            <button class="tab-btn" onclick="showTab('anuncios')">📢 Anuncios</button>
            <button class="tab-btn" onclick="showTab('admin')">⚙️ Administrar</button>
        </div>

        <!-- TEMA DEL DÍA -->
        <div id="tema" class="content active">
            <div class="tema-card">
                <h2>Tema del Día</h2>
                <div class="libro" id="libro"></div>
                <div class="contenido" id="contenido"></div>
            </div>
        </div>

        <!-- CALENDARIO -->
        <div id="calendario" class="content">
            <div class="calendar-container">
                <div class="calendar-header">
                    <button onclick="previousMonth()">← Anterior</button>
                    <h3 id="monthYear"></h3>
                    <button onclick="nextMonth()">Siguiente →</button>
                </div>
                <div class="weekdays">
                    <div class="weekday">Dom</div>
                    <div class="weekday">Lun</div>
                    <div class="weekday">Mar</div>
                    <div class="weekday">Mié</div>
                    <div class="weekday">Jue</div>
                    <div class="weekday">Vie</div>
                    <div class="weekday">Sab</div>
                </div>
                <div class="days" id="calendarDays"></div>
            </div>
        </div>

        <!-- ANUNCIOS -->
        <div id="anuncios" class="content">
            <div class="anuncios-container" id="anunciosContainer"></div>
        </div>

        <!-- ADMINISTRAR -->
        <div id="admin" class="content">
            <!-- Agregar Tema -->
            <div class="form-section">
                <h3>Agregar Tema del Día</h3>
                <div class="form-group">
                    <label>Libro y Versículo</label>
                    <input type="text" id="libroInput" placeholder="Ej: Juan 3:16">
                </div>
                <div class="form-group">
                    <label>Contenido</label>
                    <textarea id="contenidoInput" placeholder="Escribe el tema del día..."></textarea>
                </div>
                <button class="btn-submit" onclick="guardarTema()">Guardar Tema</button>
            </div>

            <!-- Agregar Anuncio -->
            <div class="form-section">
                <h3>Agregar Anuncio</h3>
                <div class="form-group">
                    <label>Título</label>
                    <input type="text" id="tituloAnuncio" placeholder="Título del anuncio">
                </div>
                <div class="form-group">
                    <label>Contenido</label>
                    <textarea id="contenidoAnuncio" placeholder="Contenido del anuncio..."></textarea>
                </div>
                <div class="form-group">
                    <label>Tipo</label>
                    <select id="tipoAnuncio">
                        <option value="general">General</option>
                        <option value="importante">Importante</option>
                        <option value="evento">Evento</option>
                    </select>
                </div>
                <button class="btn-submit" onclick="guardarAnuncio()">Guardar Anuncio</button>
            </div>

            <!-- Agregar Evento al Calendario -->
            <div class="form-section">
                <h3>Agregar Evento al Calendario</h3>
                <div class="form-group">
                    <label>Fecha</label>
                    <input type="date" id="fechaEvento">
                </div>
                <div class="form-group">
                    <label>Título del Evento</label>
                    <input type="text" id="tituloEvento" placeholder="Ej: Misa de domingo">
                </div>
                <button class="btn-submit" onclick="guardarEvento()">Guardar Evento</button>
            </div>
        </div>
    </div>

    <script>
        // ===== VARIABLES GLOBALES =====
        let currentDate = new Date();
        let temas = [];
        let anuncios = [];
        let eventos = [];

        // ===== DATOS INICIALES =====
        function inicializar() {
            // Cargar del localStorage
            const temasGuardados = localStorage.getItem('temas');
            const anunciosGuardados = localStorage.getItem('anuncios');
            const eventosGuardados = localStorage.getItem('eventos');

            if (temasGuardados) {
                temas = JSON.parse(temasGuardados);
            } else {
                temas = [
                    {
                        libro: "Juan 3:16",
                        contenido: "Porque de tal manera amó Dios al mundo, que ha dado a su Hijo unigénito, para que todo aquel que en él cree, no se pierda, mas tenga vida eterna."
                    }
                ];
                guardarTemas();
            }

            if (anunciosGuardados) {
                anuncios = JSON.parse(anunciosGuardados);
            } else {
                anuncios = [
                    {
                        titulo: "Bienvenido a nuestra iglesia",
                        contenido: "Te damos la bienvenida a nuestra comunidad de fe. Esperamos verte en nuestros servicios.",
                        tipo: "general",
                        fecha: new Date().toLocaleDateString()
                    },
                    {
                        titulo: "Servicio de Domingo",
                        contenido: "Domingo a las 10:00 AM. Te esperamos para adorar juntos.",
                        tipo: "evento",
                        fecha: new Date().toLocaleDateString()
                    }
                ];
                guardarAnuncios();
            }

            if (eventosGuardados) {
                eventos = JSON.parse(eventosGuardados);
            }

            mostrarTema();
            mostrarAnuncios();
            renderizarCalendario();
        }

        // ===== PESTAÑA DE TEMAS =====
        function mostrarTema() {
            if (temas.length > 0) {
                const tema = temas[temas.length - 1];
                document.getElementById('libro').textContent = tema.libro;
                document.getElementById('contenido').textContent = tema.contenido;
            }
        }

        function guardarTema() {
            const libro = document.getElementById('libroInput').value.trim();
            const contenido = document.getElementById('contenidoInput').value.trim();

            if (!libro || !contenido) {
                alert('Por favor completa todos los campos');
                return;
            }

            temas.push({ libro, contenido });
            guardarTemas();
            document.getElementById('libroInput').value = '';
            document.getElementById('contenidoInput').value = '';
            mostrarTema();
            alert('Tema guardado exitosamente');
        }

        function guardarTemas() {
            localStorage.setItem('temas', JSON.stringify(temas));
        }

        // ===== PESTAÑA DE ANUNCIOS =====
        function mostrarAnuncios() {
            const container = document.getElementById('anunciosContainer');
            container.innerHTML = '';

            if (anuncios.length === 0) {
                container.innerHTML = '<p style="color: white; text-align: center;">No hay anuncios disponibles</p>';
                return;
            }

            anuncios.forEach((anuncio, index) => {
                const card = document.createElement('div');
                card.className = `anuncio-card ${anuncio.tipo}`;
                card.innerHTML = `
                    <div class="anuncio-header">
                        <h3>${anuncio.titulo}</h3>
                        <span class="anuncio-badge badge-${anuncio.tipo}">${anuncio.tipo}</span>
                    </div>
                    <div class="anuncio-fecha">${anuncio.fecha}</div>
                    <div class="anuncio-contenido">${anuncio.contenido}</div>
                    <button class="btn-submit" style="margin-top: 15px; background: #ff6b6b;" onclick="eliminarAnuncio(${index})">Eliminar</button>
                `;
                container.appendChild(card);
            });
        }

        function guardarAnuncio() {
            const titulo = document.getElementById('tituloAnuncio').value.trim();
            const contenido = document.getElementById('contenidoAnuncio').value.trim();
            const tipo = document.getElementById('tipoAnuncio').value;

            if (!titulo || !contenido) {
                alert('Por favor completa todos los campos');
                return;
            }

            const fecha = new Date().toLocaleDateString('es-ES', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });

            anuncios.unshift({ titulo, contenido, tipo, fecha });
            guardarAnuncios();
            document.getElementById('tituloAnuncio').value = '';
            document.getElementById('contenidoAnuncio').value = '';
            mostrarAnuncios();
            alert('Anuncio guardado exitosamente');
        }

        function guardarAnuncios() {
            localStorage.setItem('anuncios', JSON.stringify(anuncios));
        }

        function eliminarAnuncio(index) {
            if (confirm('¿Deseas eliminar este anuncio?')) {
                anuncios.splice(index, 1);
                guardarAnuncios();
                mostrarAnuncios();
            }
        }

        // ===== CALENDARIO =====
        function renderizarCalendario() {
            const year = currentDate.getFullYear();
            const month = currentDate.getMonth();

            // Actualizar encabezado
            const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
                          'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
            document.getElementById('monthYear').textContent = `${meses[month]} ${year}`;

            // Obtener primer día del mes y cantidad de días
            const primerDia = new Date(year, month, 1).getDay();
            const diasEnMes = new Date(year, month + 1, 0).getDate();
            const diasEnMesAnterior = new Date(year, month, 0).getDate();

            const container = document.getElementById('calendarDays');
            container.innerHTML = '';

            // Días del mes anterior
            for (let i = primerDia - 1; i >= 0; i--) {
                const day = document.createElement('div');
                day.className = 'day other-month';
                day.textContent = diasEnMesAnterior - i;
                container.appendChild(day);
            }

            // Días del mes actual
            const hoy = new Date();
            for (let i = 1; i <= diasEnMes; i++) {
                const day = document.createElement('div');
                day.className = 'day';
                day.textContent = i;

                // Marcar día de hoy
                if (i === hoy.getDate() && month === hoy.getMonth() && year === hoy.getFullYear()) {
                    day.classList.add('today');
                }

                // Marcar días con eventos
                const fecha = `${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
                if (eventos.some(e => e.fecha === fecha)) {
                    day.classList.add('event');
                }

                container.appendChild(day);
            }

            // Días del mes siguiente
            const totalCeldas = container.children.length;
            const celdasFaltantes = 42 - totalCeldas;
            for (let i = 1; i <= celdasFaltantes; i++) {
                const day = document.createElement('div');
                day.className = 'day other-month';
                day.textContent = i;
                container.appendChild(day);
            }
        }

        function previousMonth() {
            currentDate.setMonth(currentDate.getMonth() - 1);
            renderizarCalendario();
        }

        function nextMonth() {
            currentDate.setMonth(currentDate.getMonth() + 1);
            renderizarCalendario();
        }

        function guardarEvento() {
            const fecha = document.getElementById('fechaEvento').value;
            const titulo = document.getElementById('tituloEvento').value.trim();

            if (!fecha || !titulo) {
                alert('Por favor completa todos los campos');
                return;
            }

            // Verificar si el evento ya existe
            if (!eventos.some(e => e.fecha === fecha && e.titulo === titulo)) {
                eventos.push({ fecha, titulo });
                localStorage.setItem('eventos', JSON.stringify(eventos));
            }

            document.getElementById('fechaEvento').value = '';
            document.getElementById('tituloEvento').value = '';
            renderizarCalendario();
            alert('Evento guardado exitosamente');
        }

        // ===== NAVEGACIÓN DE PESTAÑAS =====
        function showTab(tabName) {
            // Ocultar todos los contenidos
            const contents = document.querySelectorAll('.content');
            contents.forEach(content => content.classList.remove('active'));

            // Desactivar todos los botones
            const buttons = document.querySelectorAll('.tab-btn');
            buttons.forEach(btn => btn.classList.remove('active'));

            // Mostrar contenido seleccionado
            document.getElementById(tabName).classList.add('active');

            // Activar botón seleccionado
            event.target.classList.add('active');

            // Renderizar calendario si se abre esa pestaña
            if (tabName === 'calendario') {
                renderizarCalendario();
            }
        }

        // ===== INICIALIZAR =====
        window.addEventListener('load', inicializar);
    </script>
</body>
</html>
