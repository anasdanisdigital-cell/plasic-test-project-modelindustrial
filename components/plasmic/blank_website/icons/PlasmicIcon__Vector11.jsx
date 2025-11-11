/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector11Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 66 42"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M1.473 36.997c.25-.135.317-.36.43-.765l.272-.9c.091-.36.204-.608.431-.766l10.56-6.053c.25-.135.43-.158.612.157l.317.585c.136.225.204.383.453.225l8.204-4.703L65.966 0v4.006L0 41.836v-4.007z"
        }
      ></path>
    </svg>
  );
}

export default Vector11Icon;
/* prettier-ignore-end */
