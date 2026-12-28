import { useTheme, type SxProps, type Theme } from "@mui/material";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import { useEffect, useRef, useState } from "react";

interface TruncatedTextProps {
  text: string;
  status?: boolean;
  fontSize?: number | string;
  marginleft?: number | string;
  variant?:
  | "body1"
  | "body2"
  | "caption"
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6"
  | "subtitle1"
  | "subtitle2";
  color?: string;
  component?: React.ElementType;
  sx?: SxProps<Theme>;
}

export const TruncatedText: React.FC<TruncatedTextProps> = ({
  text,
  fontSize,
  marginleft,
  variant,
  color,
  component = 'span',
  sx,
}) => {
  const textRef = useRef<HTMLDivElement>(null);
  const [isTruncated, setIsTruncated] = useState(false);
  const [tooltipOpen, setTooltipOpen] = useState(false);

  useEffect(() => {
    const checkOverflow = () => {
      if (textRef.current) {
        setIsTruncated(
          textRef.current.scrollWidth > textRef.current.clientWidth
        );
      }
    };
    checkOverflow();
    const observer = new ResizeObserver(checkOverflow);
    if (textRef.current) observer.observe(textRef.current);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setTooltipOpen(false);
    };

    window.addEventListener("scroll", handleScroll, true);

    return () => {
      window.removeEventListener("scroll", handleScroll, true);
    };
  }, []);

  const theme = useTheme();
  return (
    <Tooltip
      title={isTruncated ? text : ""}
      arrow
      open={tooltipOpen}
      onOpen={() => setTooltipOpen(true)}
      onClose={() => setTooltipOpen(false)}
    >
      <Typography
        component={component}
        variant={variant}
        color={color || theme.palette.grey[800]}
        ref={textRef}
        noWrap
        onMouseEnter={() => setTooltipOpen(true)}
        onMouseLeave={() => setTooltipOpen(false)}
        sx={{
          fontSize: fontSize,
          ml: marginleft,
          ...sx,
        }}
      >
        {text}
      </Typography>
    </Tooltip>
  );
};
