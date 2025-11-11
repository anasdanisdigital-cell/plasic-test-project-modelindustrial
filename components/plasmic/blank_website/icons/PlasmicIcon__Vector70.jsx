/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector70Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 18 32"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M2.516 1.452 0 0c1.839 18.58 8.903 26.71 15.097 30.29l2.516 1.452c-6.194-3.58-13.355-11.71-15.097-30.29"
        }
      ></path>
    </svg>
  );
}

export default Vector70Icon;
/* prettier-ignore-end */
