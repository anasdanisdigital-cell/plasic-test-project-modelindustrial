/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector88Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 25 11"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M24.399 3.279c0 2.21-1.678 3.964-3.584 5.032-4.803 2.745-12.504 2.745-17.308 0C2.06 7.472 1.067 6.48.534 5.49A4.4 4.4 0 0 1 0 3.888V.077c0 1.83 1.22 3.584 3.584 4.956 4.727 2.745 12.504 2.745 17.307 0C23.331 3.66 24.475 0 24.475 0s-.076 3.355-.076 3.279"
        }
      ></path>
    </svg>
  );
}

export default Vector88Icon;
/* prettier-ignore-end */
