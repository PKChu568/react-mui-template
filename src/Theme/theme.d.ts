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
        selected: string;
        contrastText: string;
    }

    interface ButtonColorStatesOptions {
        normal?: string;
        hover?: string;
        selected?: string;
        contrastText?: string;
    }

    interface ButtonsPalette {
        contrasted: ButtonColorStates;
        main: ButtonColorStates;
        secondary: ButtonColorStates;
    }

    interface ButtonsPaletteOptions {
        contrasted?: ButtonColorStatesOptions;
        main?: ButtonColorStatesOptions;
        secondary?: ButtonColorStatesOptions;
    }

    interface TypeBackground {
        subtle?: string;    // #F8F9FB – subtle surface
        chip?: string;      // #f4f5f7 – chip bg
        codeBlock?: string; // #f8fafc – code block bg
        codeBorder?: string;// #e2e8f0 – code block border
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
