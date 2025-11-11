/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector5Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 68 39"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M67.077 1.238c-.046-.36-.34-.495-.703-.292L1.836 37.965c-.204.112-.363.315-.499.54L0 37.74c.136-.225.317-.405.499-.518L65.037.18c.385-.225 1.02-.247 1.382-.022.318.18.612.653.658 1.08"
        }
        opacity={".2"}
      ></path>
    </svg>
  );
}

export default Vector5Icon;
/* prettier-ignore-end */
