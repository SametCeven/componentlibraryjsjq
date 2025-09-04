

(($) => {
    $.fn.carousel = function (settings) {
        const classes = {
            style: "custom-style",
            commonStyle: "common-style",
            container: "container",
        }

        const selectors = Object.keys(classes).reduce(
            (acc, key) => {
                acc[key] = `.${classes[key]}`;
                return acc;
            }, {
            appendLocation: `#appendLocation`,
            body: `body`,
        }

        );

        const self = {
        }

        self.init = () => {
            self.reset();
            self.buildHTML();
            self.buildCSS();
            self.setEvents();
        }

        self.reset = () => {
            $(selectors.style).remove();
            $(document).off(".eventListener");
            $(selectors.container).remove();
        }

        self.buildHTML = () => {
            const html =
                `
            <div class="${classes.container}">
                
            </div>
        `
            $(selectors.appendLocation).append(html);
        }

        self.buildCSS = () => {
            const customStlye = `
        <style class=${classes.style}>

        ${selectors.container} * {
            font-family: arial !important;
            font-size: 16px !important;
        }

        </style>`;

            $(selectors.appendLocation).append(customStlye);
        }

        self.setEvents = () => {

        }


    }


})(jQuery);

