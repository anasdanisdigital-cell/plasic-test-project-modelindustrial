/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export function Vector38Icon(props) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 24 30"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={
          "M23.907.308v14.74c0 .293-.204.653-.476.788L.453 29.068c-.022.023-.045.023-.068.045-.226.09-.385-.045-.385-.292V14.08c0-.136.045-.316.136-.45.09-.136.204-.27.317-.338L23.432.06c.203-.112.385-.067.453.135V.15c0 .023.022.068.022.09z"
        }
      ></path>
    </svg>
  );
}

export default Vector38Icon;
/* prettier-ignore-end */
