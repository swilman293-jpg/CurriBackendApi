// Firebase Hosting consume la API en Render. En local o en el propio Render se usa el mismo origen.
(function () {
    const host = location.hostname;
    const sameOrigin = host === 'localhost'
        || host === '127.0.0.1'
        || host === 'curribackendapi-1.onrender.com';
    window.API_BASE = sameOrigin ? '' : 'https://curribackendapi-1.onrender.com';
})();

window.apiUrl = function (ruta) {
    const base = (window.API_BASE || '').replace(/\/+$/, '');
    return base + ruta;
};

window.archivoUrl = function (ruta) {
    if (!ruta) return '';
    if (/^https?:\/\//i.test(ruta)) return ruta;
    const base = (window.API_BASE || '').replace(/\/+$/, '');
    return base + ruta;
};

window.cdnUrl = function (ruta, ancho) {
    if (!ruta) return '';
    ancho = ancho || 900;
    if (/res\.cloudinary\.com\/.+\/image\/upload\//.test(ruta)) {
        return ruta.replace(
            '/image/upload/',
            '/image/upload/w_' + ancho + ',q_auto,f_auto,c_limit/'
        );
    }
    return window.archivoUrl(ruta);
};
