/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector106Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 1 2"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M.762 0v.762c0 .153-.076.305-.152.458-.153.229-.305.457-.61.686v-.762C.305.914.457.686.61.457.762.305.762.152.762 0"
        }
      ></path>
    </svg>
  );
}

export default Vector106Icon;
/* prettier-ignore-end */
