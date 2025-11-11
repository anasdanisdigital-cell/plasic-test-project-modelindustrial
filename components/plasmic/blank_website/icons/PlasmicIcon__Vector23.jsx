/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector23Icon(props) {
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
          "M4.6.053.34 2.506c-.181.113-.34.36-.34.54 0 .203.159.27.34.158L4.6.774c.182-.113.34-.36.34-.54 0-.226-.159-.293-.34-.18z"
        }
      ></path>
    </svg>
  );
}

export default Vector23Icon;
/* prettier-ignore-end */
