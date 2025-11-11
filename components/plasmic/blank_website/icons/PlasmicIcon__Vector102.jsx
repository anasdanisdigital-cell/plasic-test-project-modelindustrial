/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector102Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 21 11"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M20.358 5.3c-.23 1.295-1.22 2.668-2.974 3.659-4.04 2.287-10.522 2.287-14.487 0C1.144 7.968.152 6.672 0 5.375c.229-1.296 1.22-2.668 2.974-3.66 4.04-2.287 10.521-2.287 14.486 0 1.754.992 2.745 2.288 2.898 3.584z"
        }
      ></path>
    </svg>
  );
}

export default Vector102Icon;
/* prettier-ignore-end */
