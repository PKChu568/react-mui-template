import type { Components, Theme } from "@mui/material";
import * as ComponentOverrides from "./Overrides"

export const MUI_COMPONENT_OVERRIDES : Components<Theme> = {
    ...ComponentOverrides,
}