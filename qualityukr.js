(function () {
    var original_function = Lampa.Template.get;

    Lampa.Template.get = function (name, data = {}) {
        var html = original_function.call(this, name, data);

        if (name === 'card') {
            try {
                let quality = data.quality || '';
                let hasUkr = false;

                // шукаємо укр доріжку
                if (data.voice) {
                    if (typeof data.voice === 'string') {
                        hasUkr = data.voice.toLowerCase().includes('ukr');
                    } else if (Array.isArray(data.voice)) {
                        hasUkr = data.voice.some(v => (v + '').toLowerCase().includes('ukr'));
                    }
                }

                // якщо є укр → додаємо UKR і жовтий бейдж
                if (hasUkr) {
                    quality = (quality ? quality + ' ' : '') + 'UKR';
                }

                if (quality) {
                    let color = hasUkr ? 'background-color: #FFD700; color: #000;' : 'background-color: #21d07a; color: #fff;';

                    html = html.replace(
                        '</div></div>',
                        '<div class="card-quality" style="position: absolute; bottom: 40px; left: 5px; padding: 2px 6px; border-radius: 5px; font-size: 12px; font-weight: 600; ' + color + '">' + quality + '</div></div>'
                    );
                }
            } catch (e) {
                console.error('Quality patch error:', e);
            }
        }

        return html;
    };
})();(function () {
    var original_function = Lampa.Template.get;

    Lampa.Template.get = function (name, data = {}) {
        var html = original_function.call(this, name, data);

        if (name === 'card') {
            try {
                let quality = data.quality || '';
                let hasUkr = false;

                // шукаємо укр доріжку
                if (data.voice) {
                    if (typeof data.voice === 'string') {
                        hasUkr = data.voice.toLowerCase().includes('ukr');
                    } else if (Array.isArray(data.voice)) {
                        hasUkr = data.voice.some(v => (v + '').toLowerCase().includes('ukr'));
                    }
                }

                // якщо є укр → додаємо UKR і жовтий бейдж
                if (hasUkr) {
                    quality = (quality ? quality + ' ' : '') + 'UKR';
                }

                if (quality) {
                    let color = hasUkr ? 'background-color: #FFD700; color: #000;' : 'background-color: #21d07a; color: #fff;';

                    html = html.replace(
                        '</div></div>',
                        '<div class="card-quality" style="position: absolute; bottom: 40px; left: 5px; padding: 2px 6px; border-radius: 5px; font-size: 12px; font-weight: 600; ' + color + '">' + quality + '</div></div>'
                    );
                }
            } catch (e) {
                console.error('Quality patch error:', e);
            }
        }

        return html;
    };
})();