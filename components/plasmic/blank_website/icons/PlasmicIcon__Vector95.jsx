/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector95Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 2 3"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M1.83 1.83v.839C1.22 2.287.839 1.906.534 1.6.305 1.296.076 1.067 0 .84V0c.076.152.305.381.534.762.305.305.686.687 1.296 1.068"
        }
      ></path>
    </svg>
  );
}

export default Vector95Icon;
/* prettier-ignore-end */
