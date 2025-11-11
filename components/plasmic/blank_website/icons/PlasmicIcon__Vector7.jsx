/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector7Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 66 41"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M65.966.502V2.64L22.117 27.8c-.385.224-19.76 11.319-20.146 11.544L0 40.47v-2.138c0-.45.317-.99.702-1.215L65.264.096c.385-.224.702-.044.702.406"
        }
      ></path>
    </svg>
  );
}

export default Vector7Icon;
/* prettier-ignore-end */
