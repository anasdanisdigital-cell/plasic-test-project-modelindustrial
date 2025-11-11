/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector20Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 5 4"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M4.6.05.34 2.503c-.181.112-.34.36-.34.54 0 .202.159.27.34.157L4.6.747c.181-.112.34-.36.34-.54S4.781-.063 4.6.05"
        }
      ></path>
    </svg>
  );
}

export default Vector20Icon;
/* prettier-ignore-end */
