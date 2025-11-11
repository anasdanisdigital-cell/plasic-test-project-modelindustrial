/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector96Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 6 3"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M5.871 0v.839a.87.87 0 0 1-.229.61c-.152.228-.457.457-.839.686a2.5 2.5 0 0 1-.914.381 4.6 4.6 0 0 1-1.144.153c-.381 0-.839 0-1.296-.077C.99 2.516.534 2.364 0 2.135v-.839c.534.229.991.381 1.449.458.457.076.915.076 1.296.076s.762-.076 1.144-.153c.305-.076.61-.228.914-.38.382-.23.687-.458.84-.687A.87.87 0 0 0 5.87 0z"
        }
      ></path>
    </svg>
  );
}

export default Vector96Icon;
/* prettier-ignore-end */
