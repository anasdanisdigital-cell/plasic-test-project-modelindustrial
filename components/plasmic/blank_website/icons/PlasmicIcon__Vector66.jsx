/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector66Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 11 9"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M.906 5.052 9.518.124c.498-.293.906-.045.906.517V1.97c0 .563-.408 1.26-.906 1.553L.906 8.45C.408 8.743 0 8.495 0 7.933V6.605c0-.563.408-1.26.906-1.553"
        }
      ></path>
    </svg>
  );
}

export default Vector66Icon;
/* prettier-ignore-end */
