/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector101Icon(props) {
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
          "M20.411 6.443c-.228 1.296-1.22 2.668-2.973 3.66-4.041 2.287-10.522 2.287-14.487 0C1.198 9.11.206 7.815.054 6.519-.251 4.765.74 3.012 3.027 1.716c4.041-2.288 10.522-2.288 14.487 0 2.211 1.296 3.202 3.05 2.897 4.727"
        }
      ></path>
    </svg>
  );
}

export default Vector101Icon;
/* prettier-ignore-end */
