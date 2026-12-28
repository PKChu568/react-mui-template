import React from "react";
import { Grid, Stack, Typography, useTheme, alpha } from "@mui/material";
import ErrorRoundedIcon from "@mui/icons-material/ErrorRounded";
import PublishedWithChangesIcon from "@mui/icons-material/PublishedWithChanges";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";

interface StatusBadgeProps {
  status: string;
  customText?: string;
  fontsize?: number;
  borderColor?: boolean;
  width?: number;
}

const TruncatedText: React.FC<{ fontSize: number; text: string; color?: string }> = ({
  fontSize,
  text,
  color,
}) => {
  return (
    <Typography
      variant="body2"
      sx={{
        fontSize: fontSize,
        color: color,
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap",
        maxWidth: 120,
      }}
    >
      {text}
    </Typography>
  );
};

type ColorConfig = { color: string; bgColor: string; borderColor: string };

const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  customText,
  fontsize = 12,
  borderColor,
  width,
}) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const isCompensatory = status?.toLowerCase() === 'compensatory';
  const displayText = isCompensatory ? 'compensatory shift' : (customText ?? status);
  const configKey = (displayText?.toLowerCase() === 'important') ? 'important' : status?.toLowerCase();

  // Derive bg + border from a single identity color using alpha — works on both themes
  const makeConfig = (identityColor: string): ColorConfig => ({
    color: identityColor,
    bgColor: alpha(identityColor, isDark ? 0.12 : 0.1),
    borderColor: alpha(identityColor, isDark ? 0.4 : 0.3),
  });

  // Identity colors keyed by display text (used for tag-type badges and direct status values)
  const TEXT_IDENTITY_COLORS: Record<string, string> = {
    Active: theme.palette.success.main,
    Inactive: theme.palette.primary.main,
    Connected: theme.palette.success.main,
    Disconnected: theme.palette.error.main,
    Invited: theme.palette.info.main,
    Pending: theme.palette.warning.main,
    Disabled: theme.palette.text.secondary,
    Read: theme.palette.success.main,
    Unread: theme.palette.text.secondary,
  };

  // Fallback palette for hash-based tag color assignment
  const TAG_PALETTE: string[] = [
    theme.palette.info.main,
    theme.palette.success.main,
    theme.palette.warning.main,
    theme.palette.primary.main,
    theme.palette.error.main,
    theme.palette.secondary.main,
  ];

  const getTagIdentityColor = (text: string): string => {
    if (TEXT_IDENTITY_COLORS[text]) return TEXT_IDENTITY_COLORS[text];
    let hash = 0;
    for (let i = 0; i < text.length; i++) {
      hash = (text.codePointAt(i) || 0) + ((hash << 5) - hash);
    }
    return TAG_PALETTE[Math.abs(hash) % TAG_PALETTE.length];
  };

  const getColorConfig = (): ColorConfig => {
    // Tag type: resolve color from display text
    if (status?.toLowerCase() === 'tag') {
      return makeConfig(getTagIdentityColor(displayText || ''));
    }
    // Status type: one consistent colour
    if (status?.toLowerCase() === 'status') {
      return makeConfig(theme.palette.info.main);
    }
    // Direct status value (e.g. status='Active') — check known map first
    const identityByStatus = TEXT_IDENTITY_COLORS[displayText || ''] ?? TEXT_IDENTITY_COLORS[status] ?? null;
    if (identityByStatus) return makeConfig(identityByStatus);
    // Default fallback
    return makeConfig(theme.palette.warning.main);
  };

  const config = getColorConfig();

  const getStatusIcon = () => {
    switch (status?.toLowerCase()) {
      case "status":
        return <PublishedWithChangesIcon sx={{ color: config.color, fontSize: 18 }} />;
      case "tag":
        return <FiberManualRecordIcon sx={{ color: config.color, fontSize: 10 }} />;
      default:
        return <ErrorRoundedIcon sx={{ color: config.color, fontSize: 15 }} />;
    }
  };

  let badgeWidth: number | string = 120;
  if (width) {
    badgeWidth = width;
  } else if (status?.toLowerCase() === 'tag') {
    badgeWidth = 'fit-content';
  } else if (isCompensatory) {
    badgeWidth = 170;
  } else if (configKey === 'important') {
    badgeWidth = 140;
  }

  let borderValue = "";
  if (borderColor) {
    borderValue = `1px solid ${config.borderColor}`;
  } else if (status?.toLowerCase() === 'tag') {
    borderValue = 'none';
  }

  return (
    <Grid
      container
      display="flex"
      alignItems="center"
      gap={1}
      borderRadius={status?.toLowerCase() === 'tag' ? 4 : 1}
      justifyContent="flex-start"
      py={0.2}
      px={1.5}
      width={badgeWidth}
      border={borderValue}
      // The tint sits on an opaque surface, so row hover and selection can't lower the text contrast
      bgcolor="background.paper"
      sx={{ flexWrap: 'nowrap', width: badgeWidth, backgroundImage: `linear-gradient(${config.bgColor}, ${config.bgColor})` }}
    >
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="flex-start"
        gap={1}
        width="100%"
      >
        <Stack>{getStatusIcon()}</Stack>
        <TruncatedText fontSize={fontsize} text={displayText} color={config.color} />
      </Stack>
    </Grid>
  );
};

export default StatusBadge;
