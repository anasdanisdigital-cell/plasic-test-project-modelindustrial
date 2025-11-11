/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector46Icon(props) {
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
          "M.839.12c.453-.27.838-.068.838.472S1.314 1.784.839 2.054C.385 2.324 0 2.1 0 1.582.023 1.064.385.389.839.119z"
        }
      ></path>
    </svg>
  );
}

export default Vector46Icon;
/* prettier-ignore-end */
