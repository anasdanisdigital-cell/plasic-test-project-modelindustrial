/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector44Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 14 20"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M13.12.227v11.072c0 .202-.158.472-.34.585L.34 19.018c-.023 0-.045.022-.068.022-.159.068-.272-.022-.272-.225V7.743a1 1 0 0 1 .09-.337c.069-.113.137-.203.227-.248L12.735.047c.16-.09.295-.045.318.09V.114c0 .023 0 .045.022.068.046.022.046.045.046.045z"
        }
      ></path>
    </svg>
  );
}

export default Vector44Icon;
/* prettier-ignore-end */
