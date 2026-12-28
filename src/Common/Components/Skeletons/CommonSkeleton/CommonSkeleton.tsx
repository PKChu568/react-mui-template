import { Skeleton } from "@mui/material";
import { type FunctionComponent } from "react";

interface ICommonSkeletonProps {
  height?: number;
  width?: number | string;
  margin?: string;
  animation?: "pulse" | "wave" | false;
  variant?: "text" | "rectangular" | "circular" | "rounded";
  sx?: object;
}
export const CommonSkeleton: FunctionComponent<ICommonSkeletonProps> = ({
  height  = 30,
  width,
  margin,
  variant,
  animation = "wave",
  sx,
}) => {
  return (
    <Skeleton
      variant={variant}
      height={height}
      width={width}
      sx={{
        my: margin,
        borderRadius: 1,
        ...sx,
      }}
      animation={animation}
    />
  );
};
