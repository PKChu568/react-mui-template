import '@mui/material/styles';

declare module '@mui/material/styles' {
    interface TypeText {
        heading?: string;
    }

    interface PaletteColor {
        toastBg: string;
        toastIconBg: string;
    }

    interface SimplePaletteColorOptions {
        toastBg?: string;
        toastIconBg?: string;
    }

    interface ButtonColorStates {
        normal: string;
        hover: string;
        contrastText: string;
    }

    interface ButtonsPalette {
        contrasted: ButtonColorStates;
    }

    interface ButtonsPaletteOptions {
        contrasted?: ButtonColorStates;
    }

    interface Palette {
        buttons: ButtonsPalette;
    }

    interface PaletteOptions {
        buttons?: ButtonsPaletteOptions;
    }
}

declare module '@mui/material/Button' {
    interface ButtonPropsColorOverrides {
        contrasted: true;
    }
}
