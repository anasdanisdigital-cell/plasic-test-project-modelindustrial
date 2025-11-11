/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector22Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 4 3"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M3.127.054.34 1.652c-.181.112-.34.36-.34.54 0 .203.159.27.34.158L3.127.752c.182-.113.34-.36.34-.54 0-.203-.159-.27-.34-.158"
        }
      ></path>
    </svg>
  );
}

export default Vector22Icon;
/* prettier-ignore-end */
