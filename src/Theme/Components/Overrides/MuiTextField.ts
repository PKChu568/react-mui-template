import { type Components, type Theme } from "@mui/material";

export const MuiTextField: Components<Theme>["MuiTextField"] = {
	defaultProps: {
		size: "medium",
	},
	styleOverrides: {
		root: ({ theme, ownerState }: { theme: Theme; ownerState?: { size?: string } }) => ({
			// Keep input typography aligned with theme
			fontSize: theme.typography.body1.fontSize,

			'& .MuiOutlinedInput-root': {
				backgroundColor: theme.palette.background.paper,
				'& fieldset': {
					borderColor: theme.palette.grey[300],
				},
				'&:hover fieldset': {
					borderColor: theme.palette.grey[400],
					borderWidth: 1,
				},
				'&.Mui-focused fieldset': {
					borderColor: theme.palette.primary.main,
					borderWidth: 1,
				},
				'& input': {
					padding: '10px 12px',
					fontSize: '0.875rem',
					height: 'auto',
				},
			},


			// Small size adjustments
			...(ownerState?.size === "small" && {
				'& .MuiInputBase-root': {
					minHeight: 30,
					padding: 0,
					paddingLeft: 16,
					paddingRight: 16,
				},
				'& .MuiInputBase-input': {
					padding: '6px 8px',
					fontSize: '0.875rem', // 14px
				},
				'& .MuiOutlinedInput-notchedOutline': {
					borderRadius: theme.shape.borderRadius,
				},
			}),
			// Medium/default size adjustments
			...(ownerState?.size === "medium" && {
				'& .MuiInputBase-root': {
					minHeight: 40,
					padding: 0,
				},
				'& .MuiInputBase-input': {
					padding: '8px 12px',
					fontSize: '1rem', // 16px
				},
				'& .MuiOutlinedInput-notchedOutline': {
					borderRadius: theme.shape.borderRadius,
				},
			}),
		}),
	},
};

export default MuiTextField;
