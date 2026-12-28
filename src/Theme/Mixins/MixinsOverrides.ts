import type { MixinsOptions } from "@mui/material";
export const MIXIN_OVERRIDES: MixinsOptions = {
    toolbar: {
        minHeight: 20,
        '@media (min-width:600px)': {
            minHeight: 20,
        },
    },
};