/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector40Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 3 3"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M1.156.158C1.79-.202 2.31.068 2.31.811c0 .72-.52 1.62-1.155 1.98S0 2.86 0 2.14C.023 1.419.521.54 1.156.159z"
        }
      ></path>
    </svg>
  );
}

export default Vector40Icon;
/* prettier-ignore-end */
