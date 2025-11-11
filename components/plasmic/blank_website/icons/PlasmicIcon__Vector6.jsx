/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector6Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 2 8"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M1.541.765a1.37 1.37 0 0 0-.204.698v6.143L0 6.841V.608C0 .54.023.495.023.428.068.27.113.135.203 0z"
        }
        opacity={".15"}
      ></path>
    </svg>
  );
}

export default Vector6Icon;
/* prettier-ignore-end */
