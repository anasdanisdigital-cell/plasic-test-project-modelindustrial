/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector21Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 5 3"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M3.694.04.34 1.952c-.181.113-.34.36-.34.54 0 .203.159.27.34.158L3.694.737c.181-.112.34-.36.34-.54S3.898-.05 3.694.04"
        }
      ></path>
    </svg>
  );
}

export default Vector21Icon;
/* prettier-ignore-end */
