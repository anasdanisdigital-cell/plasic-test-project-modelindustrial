/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector73Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 44 54"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M20.806 54c-1.838-.194-5.613-.871-9.387-3.871C5.323 45.387 1.355 36.774 0 24.968L43.355 0c-3.871 29.613-18.58 49.258-22.549 54"
        }
      ></path>
    </svg>
  );
}

export default Vector73Icon;
/* prettier-ignore-end */
