/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector18Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 56 34"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M0 33.26v-.945c0-.293.204-.675.476-.81L55.225.067c.272-.158.476-.023.476.27v.945c0 .292-.204.675-.476.81L.475 33.53c-.248.135-.475.023-.475-.27"
        }
      ></path>
    </svg>
  );
}

export default Vector18Icon;
/* prettier-ignore-end */
