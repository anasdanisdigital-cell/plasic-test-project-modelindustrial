/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector109Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 3 2"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M2.287 0v.763c-.457.228-.915.38-1.296.533s-.686.229-.991.305V.84C.229.762.61.686.991.534A9 9 0 0 0 2.287 0"
        }
      ></path>
    </svg>
  );
}

export default Vector109Icon;
/* prettier-ignore-end */
