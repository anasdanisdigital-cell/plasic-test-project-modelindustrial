/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector3Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 66 87"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M65.649.495v47.619c0 .36-.272.81-.567.99L.544 86.101a.6.6 0 0 1-.181.067c-.091 0-.114-.135-.114-.225V37.987l1.813-1.035c.272-.158.43-.675.816-1.98.181-.608.43-1.508.566-1.666l17.064-9.79c.136.136.363.564.521.811.408.72.658 1.125.997 1.125a.7.7 0 0 0 .204-.045L65.65.495zM65.943 0 22.095 25.16c-.022 0-.045.022-.045.022-.385 0-1.11-1.98-1.518-1.98-.023 0-.045 0-.045.022L3.33 33.06c-.385.224-.974 3.42-1.36 3.645L0 37.83v48.114c0 .315.159.495.385.495.09 0 .204-.022.317-.09l64.54-37.019c.384-.225.701-.765.701-1.238z"
        }
      ></path>
    </svg>
  );
}

export default Vector3Icon;
/* prettier-ignore-end */
