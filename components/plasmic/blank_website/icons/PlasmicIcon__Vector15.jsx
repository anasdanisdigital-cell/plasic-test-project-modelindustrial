/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector15Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 2 2"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M.068.929.884.456.567.21C.544.186.544.119.567.074c.022-.045.068-.09.09-.068l.453.338.023.022v.09s0 .023-.023.023l-.453.855c-.022.022-.022.045-.045.045H.567c-.023-.023-.023-.09 0-.158L.884.614l-.816.472Q0 1.12 0 1.02S.023.952.068.93z"
        }
        opacity={".3"}
      ></path>
    </svg>
  );
}

export default Vector15Icon;
/* prettier-ignore-end */
