$(document).ready(function() {
    // Establecer el año actual
    const currentYear = new Date().getFullYear();
    $('#current-year').text(currentYear);
    $('#footer-year').text(currentYear);
    
    // URL de la API
    const apiUrl = 'https://api.boostr.cl/feriados/en.json';
    
    // Referencias a elementos del DOM
    const $loader = $('#loader');
    const $resultsCard = $('#results-card');
    const $tableBody = $('#holidays-table-body');
    const $errorAlert = $('#error-alert');
    const $errorMessage = $('#error-message');
    const $irrenunciableFilter = $('#irrenunciable-filter');
    
    // Referencias a botones
    const $jqueryBtn = $('#jquery-btn');
    const $fetchBtn = $('#fetch-btn');
    const $axiosBtn = $('#axios-btn');
    
    // Variables para estadísticas
    const $totalHolidays = $('#total-holidays');
    const $irrenunciables = $('#irrenunciables');
    const $civilHolidays = $('#civil-holidays');
    
    // Datos de feriados
    let holidaysData = [];
    
    // Mostrar loader
    function showLoader() {
        $loader.show();
        $resultsCard.addClass('d-none');
        $errorAlert.addClass('d-none');
    }
    
    // Ocultar loader
    function hideLoader() {
        $loader.hide();
    }
    
    // Mostrar error
    function showError(message) {
        $errorMessage.text(message);
        $errorAlert.removeClass('d-none');
    }
    
    // Formatear fecha
    function formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('es-CL', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    }
    
    // Obtener día de la semana
    function getWeekday(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('es-CL', { weekday: 'long' });
    }
    
    // Renderizar tabla de feriados
    function renderHolidaysTable(holidays) {
        $tableBody.empty();
        
        if (holidays.length === 0) {
            $tableBody.append(`
                <tr>
                    <td colspan="5" class="text-center py-4">No se encontraron feriados</td>
                </tr>
            `);
            return;
        }
        
        holidays.forEach(holiday => {
            const date = formatDate(holiday.date);
            const weekday = getWeekday(holiday.date);
            const isIrrenunciable = holiday.unavoidable ? 'Sí' : 'No';
            
            $tableBody.append(`
                <tr>
                    <td class="holiday-date">${date}</td>
                    <td>${weekday.charAt(0).toUpperCase() + weekday.slice(1)}</td>
                    <td class="holiday-title">${holiday.title}</td>
                    <td><span class="holiday-type">${holiday.type || 'N/A'}</span></td>
                    <td>${isIrrenunciable}</td>
                </tr>
            `);
        });
    }
    
    // Actualizar estadísticas
    function updateStats(holidays) {
        $totalHolidays.text(holidays.length);
        
        const irrenunciablesCount = holidays.filter(h => h.unavoidable).length;
        $irrenunciables.text(irrenunciablesCount);
        
        const civilHolidaysCount = holidays.filter(h => h.type && h.type.includes('Civil')).length;
        $civilHolidays.text(civilHolidaysCount);
    }
    
    // Procesar datos de la API
    function processApiData(data) {
        if (!data || !data.data || !Array.isArray(data.data)) {
            throw new Error('Formato de datos inesperado de la API');
        }
        
        holidaysData = data.data;
        
        // Aplicar filtro si está activo
        let filteredData = holidaysData;
        if ($irrenunciableFilter.is(':checked')) {
            filteredData = holidaysData.filter(holiday => holiday.unavoidable);
        }
        
        // Ordenar por fecha
        filteredData.sort((a, b) => new Date(a.date) - new Date(b.date));
        
        // Actualizar UI
        renderHolidaysTable(filteredData);
        updateStats(filteredData);
        
        $resultsCard.removeClass('d-none');
    }
    
    // Obtener feriados con jQuery
    function getHolidaysWithjQuery() {
        showLoader();
        
        $.ajax({
            url: apiUrl,
            method: 'GET',
            dataType: 'json',
            success: function(data) {
                hideLoader();
                processApiData(data);
                console.log("Datos obtenidos con jQuery");
            },
            error: function(xhr, status, error) {
                hideLoader();
                showError(`Error al obtener datos con jQuery: ${error}`);
            }
        });
    }
    
    // Obtener feriados con Fetch API
    function getHolidaysWithFetch() {
        showLoader();
        
        fetch(apiUrl)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`Error HTTP: ${response.status}`);
                }
                return response.json();
            })
            .then(data => {
                hideLoader();
                processApiData(data);
                console.log("Datos obtenidos con Fetch");
            })
            .catch(error => {
                hideLoader();
                showError(`Error al obtener datos con Fetch: ${error.message}`);
            });
    }
    
    // Obtener feriados con Axios
    function getHolidaysWithAxios() {
        showLoader();
        
        axios.get(apiUrl)
            .then(response => {
                hideLoader();
                processApiData(response.data);
                console.log("Datos obtenidos con Axios");
            })
            .catch(error => {
                hideLoader();
                showError(`Error al obtener datos con Axios: ${error.message}`);
            });
    }
    
    // Event Listeners
    $jqueryBtn.on('click', getHolidaysWithjQuery);
    $fetchBtn.on('click', getHolidaysWithFetch);
    $axiosBtn.on('click', getHolidaysWithAxios);
    
    // Filtro de irrenunciables
    $irrenunciableFilter.on('change', function() {
        if (holidaysData.length > 0) {
            let filteredData = holidaysData;
            if ($(this).is(':checked')) {
                filteredData = holidaysData.filter(holiday => holiday.unavoidable);
            }
            renderHolidaysTable(filteredData);
            updateStats(filteredData);
        }
    });
});