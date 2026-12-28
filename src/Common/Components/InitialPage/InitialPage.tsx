import { Stack, Typography, useTheme, Box, alpha } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import React from "react";
import { Link } from "react-router-dom";
import Button from "../Button/Button";

export interface InitialPageProps {
  title?: string;
  subtitle?: React.ReactNode;
  icon: React.ElementType;
  onIconClick?: React.MouseEventHandler<HTMLDivElement>;
  isDisablePlusIcon?: boolean;
  linkTo?: string;
  buttonText?: string;
  onButtonClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  permissions?: string | string[];
  requireAll?: boolean;
}

export const InitialPage: React.FC<InitialPageProps> = ({
  title,
  subtitle,
  icon: Icon,
  onIconClick,
  isDisablePlusIcon,
  linkTo,
  buttonText,
  onButtonClick,
  permissions,
  requireAll,
}) => {
  const theme = useTheme();

  // Handler for click action
  const handleIconClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (onIconClick) {
      onIconClick(e);
    }
  };

  // Handler for button click
  const handleButtonClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (onButtonClick) {
      onButtonClick(event);
    }
  };

  // The main content of the component
  const contentBody = (
    <Stack justifyContent={"center"} alignItems={"center"} sx={{ height: "100%", width: "100%" }}>
      {!isDisablePlusIcon && (
        <Stack
          width={60}
          height={60}
          borderRadius={250}
          mb={1}
          sx={{
            backgroundColor: theme.palette.grey[200],
            position: "relative",
            cursor: onIconClick ? "pointer" : "default",
            ...(onIconClick && {
              "&:hover .overlay": { opacity: 1 },
              "&:hover .plus-icon": { opacity: 1 },
            }),
          }}
          justifyContent={"center"}
          alignItems={"center"}
          onClick={handleIconClick}
        >
          <Box
            component={Icon}
            sx={{ width: 30, height: 30, color: theme.palette.grey[600] }}
          />
          <Stack
            className="overlay"
            sx={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              borderRadius: "50%",
              backgroundColor: alpha(theme.palette.common.black, 0.5),
              opacity: 0,
              transition: "opacity 0.3s ease",
            }}
            justifyContent={"center"}
            alignItems={"center"}
          >
            {onIconClick && (
              <AddIcon
                className="plus-icon"
                sx={{ width: 20, height: 20, color: theme.palette.common.white }}
              />
            )}
          </Stack>
        </Stack>
      )}

      <Typography
        color={theme.palette.grey[700]}
        variant="h5"
        textAlign={"center"}
        sx={{ mb: 1 }}
      >
        {title}
      </Typography>

      <Typography
        variant="subtitle2"
        maxWidth={600}
        color="textSecondary"
        textAlign={"center"}
        sx={{ mb: buttonText ? 2 : 0 }}
      >
        {subtitle}
      </Typography>

      {buttonText && onButtonClick && (
        <Button
          variant="outlined"
          size="small"
          startIcon={<AddIcon />}
          onClick={handleButtonClick}
          permissions={permissions}
          requireAll={requireAll}
          sx={{
            mt: 1,
            textTransform: 'none',
            borderRadius: 1,
          }}
        >
          {buttonText}
        </Button>
      )}
    </Stack>
  );

  if (linkTo) {
    return (
      <Link
        to={linkTo}
        style={{
          textDecoration: "none",
          color: "inherit",
          display: "block",
          height: "100%",
        }}
      >
        {contentBody}
      </Link>
    );
  }

  return contentBody;
};