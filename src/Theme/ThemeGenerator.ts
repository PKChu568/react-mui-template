import { createTheme, type Theme, type PaletteOptions } from "@mui/material";
import { MIXIN_OVERRIDES } from "./Mixins/MixinsOverrides";
import { MUI_COMPONENT_OVERRIDES } from "./Components/ComponentOverride";
import { LightMuiPalette } from "./Palette";
import { SHADOWS } from "./Shadows";

// Create a theme using MUI defaults, applying the selected color palette and overrides.
export const ThemeGenerator = (palette: PaletteOptions = LightMuiPalette): Theme => {

    const theme = createTheme({
        palette,
        spacing: 8,
        shape: { borderRadius: 8 },
        shadows: SHADOWS,
        mixins: { ...MIXIN_OVERRIDES },
        components: { ...MUI_COMPONENT_OVERRIDES },
        typography: {
            fontFamily: "'Inter', sans-serif",
            fontWeightRegular: 400,
            fontWeightMedium: 500,
            fontWeightBold: 700,
        },
    });
    return theme;
};