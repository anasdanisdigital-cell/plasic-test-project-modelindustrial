/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector50Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 2 37"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M0 35.444c0 .337.227.743.521.9l.43.248c.273.157.658.157.953.045-.25.09-.431-.045-.431-.338V1.373c0-.158.068-.36.159-.518L.159 0A1.1 1.1 0 0 0 0 .518z"
        }
      ></path>
    </svg>
  );
}

export default Vector50Icon;
/* prettier-ignore-end */
