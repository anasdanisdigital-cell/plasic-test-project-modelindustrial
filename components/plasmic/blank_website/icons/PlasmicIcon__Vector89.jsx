/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector89Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 21 12"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M20.412 6.443c-.23 1.296-1.22 2.668-2.974 3.66-4.041 2.287-10.522 2.287-14.487 0C1.198 9.11.206 7.815.054 6.519-.251 4.765.74 3.012 2.95 1.715c4.041-2.287 10.522-2.287 14.487 0 2.287 1.297 3.279 3.05 2.974 4.728z"
        }
      ></path>
    </svg>
  );
}

export default Vector89Icon;
/* prettier-ignore-end */
