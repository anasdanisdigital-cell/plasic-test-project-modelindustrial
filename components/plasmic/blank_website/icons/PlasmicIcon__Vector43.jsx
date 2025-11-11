/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector43Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 2 3"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M.838.12c.454-.27.839-.068.839.472S1.314 1.784.838 2.054C.385 2.324 0 2.1 0 1.582 0 1.042.363.389.838.119z"
        }
      ></path>
    </svg>
  );
}

export default Vector43Icon;
/* prettier-ignore-end */
