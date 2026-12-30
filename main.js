{
    const mod = {};

    mod.init = () => {
        /* This is your mod's entry point! */

        /* If you want to add UI elements in your mod, the below lines register stylesheets you
           can use for CSS styling. */
        Executive.styles.registerStyle("styles/general.css");
        Executive.styles.registerThemeAwareStyle("styles/light.css", "styles/dark.css");
        Executive.functions.registerPostHook("chooseCaucus", chooseCaucusHook);

        /* To show that your mod is working, the below line will use the game's alert dialog
           function to display a message when the game launches. */
        alertFunc("Hello, Executive world!");
    };

    module.exports = mod;
};