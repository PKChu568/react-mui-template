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

    interface ServicesPalette {
        light: {
            projects: string;
            settings: string;
        };
        searchResult: {
            project: string;
            task: string;
            default: string;
        };
    }

    interface ServicesPaletteOptions {
        light?: Partial<ServicesPalette['light']>;
        searchResult?: Partial<ServicesPalette['searchResult']>;
    }

    interface Palette {
        buttons: ButtonsPalette;
        services: ServicesPalette;
    }

    interface PaletteOptions {
        buttons?: ButtonsPaletteOptions;
        services?: ServicesPaletteOptions;
    }
}

declare module '@mui/material/Button' {
    interface ButtonPropsColorOverrides {
        contrasted: true;
    }
}
